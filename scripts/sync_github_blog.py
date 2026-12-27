#!/usr/bin/env python3
"""
Sync blog posts from https://github.com/zcy530/Hugo-Personal-Blog-docura
into sheyla-pink-macos/blog/ (manifest + lazy-loaded per-article JS modules
+ copied local static images).

Usage:
  python3 scripts/sync_github_blog.py [--source /tmp/zcy530-blog]
"""

import argparse
import datetime
import glob
import html
import json
import os
import re
import shutil
import subprocess
import tempfile

REPO_URL = "https://github.com/zcy530/Hugo-Personal-Blog-docura.git"
SITE_URL = "https://zcy530.github.io"

SKIP_FILES = {"AboutMe.md", "b1.page-01.md", "c1.page-02.md"}

CATEGORY_META = {
    "Overview": {"zh": "关于与总览", "emoji": "🌸"},
    "Languages": {"zh": "编程语言", "emoji": "💎"},
    "Computer Science": {"zh": "计算机基础", "emoji": "🖥️"},
    "Video Develop": {"zh": "音视频与移动端", "emoji": "🎬"},
    "Backend Develop": {"zh": "后端开发", "emoji": "⚙️"},
    "Frontend Develop": {"zh": "前端开发", "emoji": "🎀"},
}


def norm_key(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", text.lower())


def parse_sidebar(sidebar_path: str):
    categories = []
    cur = None
    with open(sidebar_path, encoding="utf-8") as f:
        for raw in f:
            line = raw.rstrip("\n")
            m_cat = re.match(r"^\s*-\s*title:\s*(.+?)\s*$", line)
            if not line.startswith("    ") and m_cat:
                cur = {"name": m_cat.group(1).strip().strip("'\""), "pages": []}
                categories.append(cur)
                continue
            m_page = re.match(r"^\s{4,}-\s*title:\s*(.+?)\s*$", line)
            if m_page and cur is not None:
                cur["pages"].append(m_page.group(1).strip().strip("'\""))
    return categories


def parse_frontmatter(raw: str):
    m = re.match(r"^\s*---\s*\n(.*?)\n---\s*\n?", raw, flags=re.S)
    meta = {}
    body = raw
    if m:
        body = raw[m.end():]
        for line in m.group(1).splitlines():
            kv = re.match(r"^\s*([A-Za-z0-9_-]+)\s*:\s*(.*)$", line)
            if kv:
                k, v = kv.group(1).strip(), kv.group(2).strip().strip("'\"")
                meta[k] = v
    return meta, body


def rewrite_img_src(src: str, static_dir: str, blog_img_out: str):
    s = src.strip().split()[0]
    if s.startswith(("http://", "https://", "data:")):
        return s
    rel = s.lstrip("/")
    candidate = os.path.join(static_dir, rel)
    if os.path.isfile(candidate):
        sub = rel[4:] if rel.startswith("img/") else rel
        dest = os.path.join(blog_img_out, sub)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        shutil.copy2(candidate, dest)
        return f"assets/blog-img/{sub}"
    return None


def _stash(tokens, value):
    idx = len(tokens)
    tokens.append(value)
    return f"\x00HTML{idx}\x00"


def render_inline(text: str, static_dir: str, blog_img_out: str) -> str:
    code_tokens = []

    def stash_code(m):
        idx = len(code_tokens)
        code_tokens.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"\x00CODE{idx}\x00"

    text = re.sub(r"`([^`\n]+)`", stash_code, text)

    html_tokens = []

    def stash_img(m):
        tag = m.group(0)
        ms = re.search(r'src=["\']([^"\']+)["\']', tag, flags=re.I)
        if not ms:
            return ""
        rewritten = rewrite_img_src(ms.group(1), static_dir, blog_img_out)
        if not rewritten:
            return ""
        ma = re.search(r'alt=["\']([^"\']*)["\']', tag, flags=re.I)
        alt = html.escape(ma.group(1) if ma else "")
        return _stash(
            html_tokens,
            f'<img class="md-img" src="{html.escape(rewritten, quote=True)}" '
            f'alt="{alt}" loading="lazy" referrerpolicy="no-referrer" '
            f'onerror="this.style.display=\'none\'" />',
        )

    text = re.sub(r"<img\b[^>]*>", stash_img, text, flags=re.I)
    text = re.sub(r"<br\s*/?>", lambda _: _stash(html_tokens, "<br/>"), text, flags=re.I)
    text = re.sub(r"</?div\b[^>]*>", "", text, flags=re.I)

    def stash_md_img(m):
        alt = html.escape(m.group(1))
        rewritten = rewrite_img_src(m.group(2), static_dir, blog_img_out)
        if not rewritten:
            return ""
        return _stash(
            html_tokens,
            f'<img class="md-img" src="{html.escape(rewritten, quote=True)}" '
            f'alt="{alt}" loading="lazy" referrerpolicy="no-referrer" '
            f'onerror="this.style.display=\'none\'" />',
        )

    text = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", stash_md_img, text)

    def stash_link(m):
        label = html.escape(m.group(1))
        url = m.group(2).strip().split()[0]
        if not re.match(r"^(https?://|mailto:|#|/)", url, flags=re.I):
            return label
        return _stash(
            html_tokens,
            f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener noreferrer">{label}</a>',
        )

    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", stash_link, text)

    text = html.escape(text)

    text = re.sub(
        r"(?<![\"'=])(https?://[^\s<]+)",
        r'<a href="\1" target="_blank" rel="noopener noreferrer">\1</a>',
        text,
    )

    text = re.sub(r"\*\*\*([^\n*]+?)\*\*\*", r"<strong><em>\1</em></strong>", text)
    text = re.sub(r"\*\*([^\n*]+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"~~([^\n~]+?)~~", r"<del>\1</del>", text)
    text = re.sub(r"(?<!\w)_([^_\n]+?)_(?!\w)", r"<em>\1</em>", text)
    text = re.sub(r"(?<!\*)\*([^\n*]+?)\*(?!\*)", r"<em>\1</em>", text)

    for idx, tok in enumerate(html_tokens):
        text = text.replace(f"\x00HTML{idx}\x00", tok)
    for idx, tok in enumerate(code_tokens):
        text = text.replace(f"\x00CODE{idx}\x00", tok)

    return text


def is_table_sep(line: str) -> bool:
    s = line.strip()
    if "|" not in s:
        return False
    parts = [p.strip() for p in s.strip("|").split("|")]
    return len(parts) >= 2 and all(re.match(r"^:?-{2,}:?$", p) for p in parts)


def split_table_row(line: str):
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    return [c.strip() for c in s.split("|")]


def markdown_to_html(md_text: str, static_dir: str, blog_img_out: str):
    lines = md_text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out = []
    toc = []
    h_idx = 0
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped or re.match(r"^</?div\b[^>]*>$", stripped, flags=re.I):
            i += 1
            continue

        m_fence = re.match(r"^```([^\n]*)$", stripped)
        if m_fence:
            lang = (m_fence.group(1).strip().split() or ["text"])[0]
            code_lines = []
            i += 1
            while i < n and not re.match(r"^```\s*$", lines[i].strip()):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            escaped_code = html.escape("\n".join(code_lines))
            out.append(
                f'<div class="md-code-block">'
                f'<div class="md-code-head">'
                f'<span class="md-code-lang">{html.escape(lang)}</span>'
                f'<button type="button" class="md-copy-code">Copy</button>'
                f'</div>'
                f'<pre><code>{escaped_code}</code></pre>'
                f'</div>'
            )
            continue

        m_head = re.match(r"^(#{1,6})\s+(.+?)\s*#*\s*$", stripped)
        if m_head:
            level = min(4, len(m_head.group(1)))
            raw_title = m_head.group(2).strip()
            clean_label = re.sub(r"[`*_~]", "", re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", raw_title)).strip()
            anchor = f"sec-{h_idx}"
            h_idx += 1
            if level in (2, 3) and clean_label:
                toc.append({"id": anchor, "level": level, "text": clean_label})
            out.append(f'<h{level} id="{anchor}">{render_inline(raw_title, static_dir, blog_img_out)}</h{level}>')
            i += 1
            continue

        if re.match(r"^(\*\s*\*\s*\*|-\s*-\s*-|_\s*_\s*_)\s*$", stripped):
            out.append("<hr/>")
            i += 1
            continue

        if stripped.startswith(">"):
            bq_lines = []
            while i < n and lines[i].strip().startswith(">"):
                bq_lines.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            inner = "<br/>".join(render_inline(l, static_dir, blog_img_out) for l in bq_lines if l.strip())
            if inner:
                out.append(f"<blockquote>{inner}</blockquote>")
            continue

        if "|" in stripped and i + 1 < n and is_table_sep(lines[i + 1]):
            headers = split_table_row(stripped)
            i += 2
            rows = []
            while i < n and "|" in lines[i] and lines[i].strip():
                rows.append(split_table_row(lines[i]))
                i += 1
            thead = "".join(f"<th>{render_inline(h, static_dir, blog_img_out)}</th>" for h in headers)
            tbody_rows = []
            for r in rows:
                cells = (r + [""] * len(headers))[: len(headers)]
                tbody_rows.append(
                    "<tr>" + "".join(f"<td>{render_inline(c, static_dir, blog_img_out)}</td>" for c in cells) + "</tr>"
                )
            out.append(
                f'<div class="md-table-wrap"><table><thead><tr>{thead}</tr></thead>'
                f'<tbody>{"".join(tbody_rows)}</tbody></table></div>'
            )
            continue

        m_ul = re.match(r"^(\s*)[-*+]\s+(.+)$", line)
        m_ol = re.match(r"^(\s*)\d+\.\s+(.+)$", line)
        if m_ul or m_ol:
            tag = "ul" if m_ul else "ol"
            items = []
            while i < n:
                cur = lines[i]
                if not cur.strip():
                    break
                mu = re.match(r"^(\s*)[-*+]\s+(.+)$", cur)
                mo = re.match(r"^(\s*)\d+\.\s+(.+)$", cur)
                if tag == "ul" and mu:
                    indent = len(mu.group(1))
                    cls = ' class="md-sub-li"' if indent >= 2 else ""
                    items.append(f"<li{cls}>{render_inline(mu.group(2), static_dir, blog_img_out)}</li>")
                    i += 1
                elif tag == "ol" and mo:
                    indent = len(mo.group(1))
                    cls = ' class="md-sub-li"' if indent >= 2 else ""
                    items.append(f"<li{cls}>{render_inline(mo.group(2), static_dir, blog_img_out)}</li>")
                    i += 1
                elif cur.startswith("  ") and items:
                    cont = render_inline(cur.strip(), static_dir, blog_img_out)
                    if cont:
                        items[-1] = items[-1][:-5] + "<br/>" + cont + "</li>"
                    i += 1
                else:
                    break
            out.append(f"<{tag}>{''.join(items)}</{tag}>")
            continue

        if re.match(r"^<img\b[^>]*>$", stripped, flags=re.I):
            rendered = render_inline(stripped, static_dir, blog_img_out)
            if rendered:
                out.append(f'<p class="md-img-p">{rendered}</p>')
            i += 1
            continue

        p_lines = []
        while i < n:
            cur = lines[i]
            cs = cur.strip()
            if p_lines and (
                not cs
                or cs.startswith(("```", ">"))
                or re.match(r"^#{1,6}\s+", cs)
                or re.match(r"^</?div\b[^>]*>$", cs, flags=re.I)
                or re.match(r"^(\s*)[-*+]\s+", cur)
                or re.match(r"^(\s*)\d+\.\s+", cur)
                or ("|" in cs and i + 1 < n and is_table_sep(lines[i + 1]))
            ):
                break
            p_lines.append(cs)
            i += 1
        rendered_lines = [render_inline(pl, static_dir, blog_img_out) for pl in p_lines]
        rendered_lines = [rl for rl in rendered_lines if rl.strip()]
        if rendered_lines:
            out.append(f"<p>{'<br/>'.join(rendered_lines)}</p>")

    return "\n".join(out), toc


def extract_excerpt(body: str, max_len: int = 120) -> str:
    s = re.sub(r"```.*?```", " ", body, flags=re.S)
    s = re.sub(r"!\[[^\]]*\]\([^)]+\)", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"^#+\s+.*$", " ", s, flags=re.M)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = re.sub(r"[`*_~>|#]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    if len(s) > max_len:
        return s[:max_len].rstrip() + "…"
    return s


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default="", help="Local clone of Hugo-Personal-Blog-docura")
    args = parser.parse_args()

    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    blog_dir = os.path.join(project_root, "blog")
    raw_dir = os.path.join(blog_dir, "raw")
    articles_dir = os.path.join(blog_dir, "articles")
    blog_img_dir = os.path.join(project_root, "assets", "blog-img")

    os.makedirs(raw_dir, exist_ok=True)
    os.makedirs(articles_dir, exist_ok=True)
    os.makedirs(blog_img_dir, exist_ok=True)

    tmp_dir = None
    src_root = args.source
    if not src_root or not os.path.isdir(src_root):
        tmp_dir = tempfile.mkdtemp(prefix="zcy530-blog-")
        subprocess.run(["git", "clone", "--depth", "1", REPO_URL, tmp_dir], check=True)
        src_root = tmp_dir

    try:
        docs_dir = os.path.join(src_root, "content", "en", "docs")
        static_dir = os.path.join(src_root, "static")
        sidebar_path = os.path.join(src_root, "data", "en", "docs", "sidebar.yml")

        sidebar_cats = parse_sidebar(sidebar_path)

        md_docs = {}
        for path in sorted(glob.glob(os.path.join(docs_dir, "*.md"))):
            fname = os.path.basename(path)
            if fname in SKIP_FILES:
                continue
            raw = open(path, encoding="utf-8", errors="replace").read()
            meta, body = parse_frontmatter(raw)
            title = meta.get("title") or os.path.splitext(fname)[0]
            slug = (meta.get("slug") or os.path.splitext(fname)[0]).lower()
            slug = re.sub(r"[^a-z0-9-]+", "-", slug).strip("-")
            url_path = meta.get("url") or f"docs/{slug}"
            lastmod = (meta.get("lastmod") or "2025-07-01")[:10]
            md_docs[norm_key(title)] = {
                "fname": fname,
                "path": path,
                "title": title,
                "slug": slug,
                "url": f"{SITE_URL}/{url_path.lstrip('/')}/",
                "lastmod": lastmod,
                "raw": raw,
                "body": body,
            }

        alias_map = {
            "compilerprinciples": "compilersprinciples",
        }

        ordered_posts = []
        used_keys = set()
        categories_out = []

        for cat in sidebar_cats:
            cname = cat["name"]
            cmeta = CATEGORY_META.get(cname, {"zh": cname, "emoji": "📄"})
            cat_slugs = []
            for page_title in cat["pages"]:
                key = alias_map.get(norm_key(page_title), norm_key(page_title))
                doc = md_docs.get(key)
                if not doc:
                    print(f"[warn] sidebar page not matched: {page_title}")
                    continue
                used_keys.add(key)
                cat_slugs.append(doc["slug"])
                ordered_posts.append((cname, doc))
            if cat_slugs:
                categories_out.append({
                    "name": cname,
                    "zh": cmeta["zh"],
                    "emoji": cmeta["emoji"],
                    "count": len(cat_slugs),
                })

        for key, doc in md_docs.items():
            if key not in used_keys:
                ordered_posts.append(("Other", doc))

        manifest_posts = []
        for cat_name, doc in ordered_posts:
            shutil.copy2(doc["path"], os.path.join(raw_dir, doc["fname"]))

            rendered_html, toc = markdown_to_html(doc["body"], static_dir, blog_img_dir)
            plain = re.sub(r"```.*?```", " ", doc["body"], flags=re.S)
            cjk_count = len(re.findall(r"[\u4e00-\u9fff]", plain))
            latin_count = len(re.findall(r"[A-Za-z0-9_]+", plain))
            total_units = cjk_count + latin_count
            read_min = max(1, round(total_units / 360))
            excerpt = extract_excerpt(doc["body"], 115)

            article_payload = {
                "slug": doc["slug"],
                "title": doc["title"],
                "category": cat_name,
                "lastmod": doc["lastmod"],
                "url": doc["url"],
                "readMin": read_min,
                "wordCount": total_units,
                "toc": toc,
                "html": rendered_html,
            }
            article_js = (
                "window.__registerSheylaBlogPost && "
                f"window.__registerSheylaBlogPost({json.dumps(doc['slug'])}, "
                f"{json.dumps(article_payload, ensure_ascii=False)});\n"
            )
            with open(os.path.join(articles_dir, f"{doc['slug']}.js"), "w", encoding="utf-8") as af:
                af.write(article_js)

            manifest_posts.append({
                "slug": doc["slug"],
                "title": doc["title"],
                "category": cat_name,
                "lastmod": doc["lastmod"],
                "url": doc["url"],
                "readMin": read_min,
                "wordCount": total_units,
                "excerpt": excerpt,
                "tocCount": len(toc),
            })

        manifest = {
            "sourceRepo": "https://github.com/zcy530/Hugo-Personal-Blog-docura",
            "siteUrl": SITE_URL,
            "syncedAt": datetime.date.today().isoformat(),
            "totalPosts": len(manifest_posts),
            "categories": categories_out,
            "posts": manifest_posts,
        }
        manifest_js = f"window.SHEYLA_BLOG_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=2)};\n"
        with open(os.path.join(blog_dir, "manifest.js"), "w", encoding="utf-8") as mf:
            mf.write(manifest_js)

        print(f"Synced {len(manifest_posts)} blog posts across {len(categories_out)} categories!")
        for c in categories_out:
            print(f"  {c['emoji']} {c['name']} ({c['zh']}): {c['count']} posts")
    finally:
        if tmp_dir and os.path.isdir(tmp_dir):
            shutil.rmtree(tmp_dir, ignore_errors=True)


if __name__ == "__main__":
    main()
