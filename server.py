#!/usr/bin/env python3
"""
Sheyla Pink macOS — Zero-Dependency Local Server
Serves static files plus local OS integrations:
  - GET  /api/status     : Detects local AI servers (Ollama / LM Studio / llama-server) & Microsoft Edge
  - POST /api/chat       : Connects to running local AI (Ollama / LM Studio / llama-server / custom OpenAI-compatible)
  - POST /api/open-edge  : Launches native Microsoft Edge on macOS to any http(s) URL

Usage:
  python3 server.py [--port 8765]
"""

import argparse
import json
import os
import subprocess
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
EDGE_APP_PATH = "/Applications/Microsoft Edge.app"

SHEYLA_SYSTEM_PROMPT = (
    "You are Sheyla's personal AI assistant living inside her Y2K Pink macOS personal homepage (Sheyla OS). "
    "Reply warmly, concisely, and naturally in the user's language (usually Chinese). "
    "You know Sheyla (Caiyi Zhang / zcy530): she is an AI creator, Vibe Coder, and software/video engineer "
    "who loves Y2K aesthetics, NewJeans, traveling (Seattle, Thailand, Yunnan, Beijing, Shanghai, Hangzhou, Changsha, Fuzhou, Ningbo), "
    "and her cool white cat wearing oval blue sunglasses. "
    "Her homepage features: 13 open-source projects in Finder (My Projects), 31 tech blog posts in My Blog (zcy530.github.io), "
    "a 6-category Y2K Dress-Up mini-game, a NewJeans CD Player, a Travel Photo Album, a real Life4Cuts 4-grid webcam booth, "
    "and a Pink Browser connected to Microsoft Edge. Keep answers friendly, crisp, and helpful!"
)


def probe_json(url: str, timeout: float = 0.8):
    try:
        req = urllib.request.Request(url, headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status == 200:
                return json.loads(resp.read().decode("utf-8", errors="replace"))
    except Exception:
        return None
    return None


def detect_local_ai():
    # 1. Check Ollama (:11434)
    ollama = probe_json("http://127.0.0.1:11434/api/tags")
    if isinstance(ollama, dict) and ollama.get("models"):
        models = [m.get("name") for m in ollama["models"] if m.get("name")]
        return {
            "connected": True,
            "provider": "ollama",
            "label": "Ollama (127.0.0.1:11434)",
            "endpoint": "http://127.0.0.1:11434/api/chat",
            "models": models,
            "defaultModel": models[0] if models else "qwen2.5:7b",
        }

    # 2. Check LM Studio (:1234)
    lms = probe_json("http://127.0.0.1:1234/v1/models")
    if isinstance(lms, dict) and lms.get("data"):
        models = [m.get("id") for m in lms["data"] if m.get("id")]
        return {
            "connected": True,
            "provider": "openai",
            "label": "LM Studio (127.0.0.1:1234)",
            "endpoint": "http://127.0.0.1:1234/v1/chat/completions",
            "models": models,
            "defaultModel": models[0] if models else "local-model",
        }

    # 3. Check llama-server (:8080)
    llama = probe_json("http://127.0.0.1:8080/v1/models")
    if isinstance(llama, dict) and llama.get("data"):
        models = [m.get("id") for m in llama["data"] if m.get("id")]
        return {
            "connected": True,
            "provider": "openai",
            "label": "llama-server (127.0.0.1:8080)",
            "endpoint": "http://127.0.0.1:8080/v1/chat/completions",
            "models": models,
            "defaultModel": models[0] if models else "local-model",
        }

    return {
        "connected": False,
        "provider": "none",
        "label": "未检测到运行中的本地模型",
        "endpoint": "http://127.0.0.1:11434/api/chat",
        "models": [],
        "defaultModel": "",
    }


def call_local_llm(messages, custom_endpoint="", custom_model="", custom_key=""):
    endpoint = (custom_endpoint or "").strip()
    model = (custom_model or "").strip()
    provider = ""

    if not endpoint:
        info = detect_local_ai()
        if not info["connected"]:
            return None, "no_local_ai"
        endpoint = info["endpoint"]
        provider = info["provider"]
        if not model:
            model = info["defaultModel"]
    else:
        parsed = urllib.parse.urlparse(endpoint)
        if parsed.scheme not in ("http", "https"):
            return None, "invalid_endpoint"
        provider = "ollama" if "/api/chat" in parsed.path else "openai"
        if not model:
            model = "qwen2.5:7b" if provider == "ollama" else "local-model"

    full_msgs = [{"role": "system", "content": SHEYLA_SYSTEM_PROMPT}] + messages[-12:]

    if provider == "ollama":
        payload = {"model": model, "messages": full_msgs, "stream": False}
    else:
        payload = {"model": model, "messages": full_msgs, "temperature": 0.7}

    headers = {"Content-Type": "application/json"}
    if custom_key:
        headers["Authorization"] = f"Bearer {custom_key.strip()}"

    req = urllib.request.Request(
        endpoint,
        data=json.dumps(payload).encode("utf-8"),
        headers=headers,
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = json.loads(resp.read().decode("utf-8", errors="replace"))
            if provider == "ollama":
                reply = (raw.get("message") or {}).get("content", "").strip()
            else:
                choices = raw.get("choices") or []
                reply = ((choices[0].get("message") or {}).get("content", "") if choices else "").strip()
            if reply:
                return {"reply": reply, "provider": provider, "model": model, "endpoint": endpoint}, None
            return None, "empty_reply"
    except urllib.error.URLError as e:
        return None, f"connect_failed: {e.reason}"
    except Exception as e:
        return None, f"error: {e}"


class SheylaHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def send_json(self, code: int, obj: dict):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > 512_000:
            return {}
        try:
            return json.loads(self.rfile.read(length).decode("utf-8", errors="replace"))
        except Exception:
            return {}

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/status":
            ai = detect_local_ai()
            self.send_json(200, {
                "ok": True,
                "edgeInstalled": os.path.isdir(EDGE_APP_PATH),
                "ai": ai,
            })
            return
        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/open-edge":
            data = self.read_json_body()
            url = (data.get("url") or "").strip()
            u = urllib.parse.urlparse(url)
            if u.scheme not in ("http", "https") or not u.netloc:
                self.send_json(400, {"ok": False, "error": "仅支持 http:// 或 https:// 网址"})
                return
            if not os.path.isdir(EDGE_APP_PATH):
                self.send_json(404, {"ok": False, "error": "未检测到 Microsoft Edge.app"})
                return
            try:
                subprocess.Popen(["open", "-a", "Microsoft Edge", url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                self.send_json(200, {"ok": True, "url": url})
            except Exception as e:
                self.send_json(500, {"ok": False, "error": str(e)})
            return

        if parsed.path == "/api/chat":
            data = self.read_json_body()
            messages = data.get("messages") or []
            if not isinstance(messages, list) or not messages:
                self.send_json(400, {"ok": False, "error": "消息不能为空"})
                return
            result, err = call_local_llm(
                messages,
                custom_endpoint=data.get("endpoint", ""),
                custom_model=data.get("model", ""),
                custom_key=data.get("apiKey", ""),
            )
            if result:
                self.send_json(200, {"ok": True, **result})
            else:
                self.send_json(200, {"ok": False, "reason": err})
            return

        self.send_json(404, {"ok": False, "error": "Not found"})

    def log_message(self, format, *args):
        # Quiet clean server logging
        pass


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--host", default="127.0.0.1")
    args = parser.parse_args()
    httpd = ThreadingHTTPServer((args.host, args.port), SheylaHandler)
    print(f"Sheyla Pink macOS server running at http://{args.host}:{args.port}/")
    httpd.serve_forever()


if __name__ == "__main__":
    main()
