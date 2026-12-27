(() => {
  "use strict";

  /* ========================================================================
     1. DATA — Real Projects, Synth Tracks & Polaroids
     ======================================================================== */
  const PROJECTS = [
    {
      id: "pink-macos",
      cat: "tool",
      emoji: "🎀",
      title: "Sheyla Pink macOS 个人主页",
      subtitle: "千禧粉红 Aqua 桌面风格个人网站（本站）",
      tags: ["Y2K", "Aqua UI", "Homepage"],
      desc: "就是你正在逛的这个粉红苹果桌面！支持可拖拽缩放多窗口、极简换装小游戏、NewJeans CD Player、30 篇 GitHub 技术博客阅读器、日历待办与四宫格相机。",
      stack: "HTML · CSS · Vanilla JS · Web Audio API",
      year: "2026",
      github: "https://github.com/zcy530/sheyla-pink-macos"
    },
    {
      id: "english",
      cat: "game",
      emoji: "⌨️",
      title: "sheyla.english 打字学英语",
      subtitle: "沉浸式整句敲字练习网站",
      tags: ["Vibe Coding", "Web App", "Audio"],
      desc: "看中文把整句英文敲出来，支持旅游/工作/生活 90 关 1800 句闯关、5 种真实机械键盘录音、两级提示与本地进度保存，敲起来超解压！",
      stack: "React · TypeScript · Vite · Web Speech API",
      year: "2026",
      github: "https://github.com/zcy530/sheyla-english"
    },
    {
      id: "newjeans",
      cat: "game",
      emoji: "💿",
      title: "NewJeans 音乐节奏游戏",
      subtitle: "手机竖屏四轨复古音游",
      tags: ["Mini Game", "Y2K", "Audio"],
      desc: "NewJeans 主题的手机竖屏四轨音乐游戏：内置 5 首可玩歌曲、点击与长按音符、专辑点亮收集和本地存档，打开浏览器就能玩。",
      stack: "Canvas · Web Audio · Vibe Coding",
      year: "2026",
      github: "https://github.com/zcy530/New-Jeans-Music-Game"
    },
    {
      id: "mole-manor",
      cat: "3d",
      emoji: "🏡",
      title: "摩尔庄园 3D 世界",
      subtitle: "Three.js 15 场景童年全岛漫游",
      tags: ["Three.js", "3D", "Nostalgia"],
      desc: "用 Three.js 重建童年回忆《摩尔庄园》3D 世界：包含 15 个经典场景、全岛总览切换、独立网页漫游体验与离线小红书小工具版本。",
      stack: "Three.js · WebGL · Vite",
      year: "2026",
      github: "https://github.com/zcy530/mole-manor-3d"
    },
    {
      id: "friends-3d",
      cat: "3d",
      emoji: "🛋️",
      title: "老友记 3D 公寓 & Central Perk",
      subtitle: "莫妮卡 / 乔伊公寓与咖啡馆 3D 漫游",
      tags: ["Three.js", "PBR", "3D"],
      desc: "用 Three.js + PBR 真实木纹/布料/砖墙贴图与室内 HDRI 搭建《老友记》三大经典布景：莫妮卡紫门公寓、乔伊与钱德勒公寓、Central Perk，支持切昼夜灯与 WASD 第一人称走进去！",
      stack: "Three.js · PBR Textures · HDRI · Vite",
      year: "2026",
      github: "https://github.com/zcy530/friends-spaces"
    },
    {
      id: "nails",
      cat: "game",
      emoji: "💅",
      title: "小红书美甲 DIY 小游戏",
      subtitle: "阿 Sue 风高自由度穿戴甲工作台",
      tags: ["Mini Game", "Interactive", "Cute"],
      desc: "离线 H5 少女风美甲 DIY 小游戏：8 种甲型、24 款甲油胶 × 8 种工艺、自由画笔与 3D 立体钻饰「指哪贴哪」，还带 6 关客妹接单挑战与 3:4 杂志海报生成。",
      stack: "HTML5 Canvas · Web Audio · Touch UI",
      year: "2026",
      github: "https://github.com/zcy530/xhs-nail-studio"
    },
    {
      id: "font-studio",
      cat: "tool",
      emoji: "✍️",
      title: "Handwriting Font Studio",
      subtitle: "iPad 书写 + AI 生成专属手写字体",
      tags: ["AI Tool", "Typography", "iPad"],
      desc: "笔迹工坊：在 iPad 上手写字迹并局域网自动保存，电脑端一键矢量化打包生成属于自己的中英文 `.ttf` 手写字体，可直接用在笔记与视频里。",
      stack: "Python · SVG Vectorize · FontTools",
      year: "2026",
      github: "https://github.com/zcy530/handwriting-font-studio"
    },
    {
      id: "obsidian-plugin",
      cat: "tool",
      emoji: "🧊",
      title: "Obsidian 冰蓝工作台插件",
      subtitle: "NewJeans 冰蓝手帐风格知识库首页",
      tags: ["Obsidian", "Plugin", "UI"],
      desc: "雾霾冰蓝 × 复古像素风 Obsidian 首页插件：集成全库检索、GitHub 风格笔记修改热力图、本地音乐播放器、互动月历、To-Do 与周习惯打卡。",
      stack: "JavaScript · Obsidian Plugin API · CSS",
      year: "2026",
      github: "https://github.com/zcy530/obsidian-sheyla-blue-home"
    },
    {
      id: "retro-mac",
      cat: "tool",
      emoji: "🖥️",
      title: "RetroMac OS · 复古黑白桌面",
      subtitle: "致敬 1984 经典 Macintosh 浏览器桌面",
      tags: ["Retro OS", "React", "UI"],
      desc: "在浏览器里复刻 1984 年经典黑白点阵 Macintosh 操作系统：带条纹标题栏、可拖拽缩放窗口、Finder、记事本、MacPaint 像素画板与计算器！",
      stack: "React · TypeScript · Vite",
      year: "2026",
      github: "https://github.com/zcy530/Mac-OS-Repro"
    },
    {
      id: "texas-holdem",
      cat: "game",
      emoji: "🍪",
      title: "小饼干德州扑克 PWA",
      subtitle: "熟人聚会私密房 · 虚拟小饼干筹码",
      tags: ["Party Game", "PWA", "Voice"],
      desc: "手机优先的德州扑克联机 PWA：支持创建密码私密房、用虚拟「小饼干」记分、牌桌实时语音开麦、AI 语音播报与战绩结算，朋友聚会超好玩！",
      stack: "Node.js · Cloudflare Workers · WebRTC · PWA",
      year: "2026",
      github: "https://github.com/zcy530/texas-holdem-online"
    },
    {
      id: "focus-cat",
      cat: "game",
      emoji: "🐱",
      title: "FocusCat · 电子猫猫专注屋",
      subtitle: "边番茄专注边养猫买家具的小游戏",
      tags: ["Focus", "Virtual Pet", "AI"],
      desc: "把专注计时变成治愈系电子宠物屋：完成专注赚金币、逛商店给小猫买零食与房间装饰，还能用 AI 生成小猫此刻的脑洞内心 OS。",
      stack: "React · TypeScript · Gemini API",
      year: "2025",
      github: "https://github.com/zcy530/FocusCat"
    },
    {
      id: "mouse-circle",
      cat: "tool",
      emoji: "🖱️",
      title: "Mac Mouse Circle",
      subtitle: "原生 Swift 菜单栏鼠标画圈小工具",
      tags: ["macOS", "Swift", "Utility"],
      desc: "零第三方依赖、不联网的原生 macOS 菜单栏小工具：默认每 2 分钟让鼠标指针优雅画一个小圆再回原点，检测到手动移动会立刻礼让停止。",
      stack: "Swift · AppKit · CoreGraphics",
      year: "2026",
      github: "https://github.com/zcy530/Mac-mouse-circle"
    },
    {
      id: "edge-mbti",
      cat: "tool",
      emoji: "🧩",
      title: "MBTI 浏览器扩展插件",
      subtitle: "React 打造的趣味 MBTI 小插件",
      tags: ["Extension", "React", "Fun"],
      desc: "基于 Manifest V3 与 React 编写的 Edge 浏览器趣味小插件，点开浏览器工具栏就能查看与互动 MBTI 性格主题卡片。",
      stack: "React · JavaScript · Chrome/Edge MV3",
      year: "2022",
      github: "https://github.com/zcy530/Edge-Extension-MBTI"
    }
  ];

  const TRACKS = [
    {
      title: "Hype Boy",
      artist: "NewJeans · 1st EP",
      coverImg: "assets/music/cover-new-jeans.jpg",
      audioSrc: "assets/music/hype-boy.m4a",
      cover: "Hype<br/>Boy",
      bpm: 100,
      duration: 87,
      chords: [
        [349.23, 440.00, 523.25, 659.25],
        [329.63, 392.00, 493.88, 587.33],
        [293.66, 349.23, 440.00, 523.25],
        [261.63, 329.63, 392.00, 493.88]
      ],
      melody: [659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 587.33]
    },
    {
      title: "Ditto",
      artist: "NewJeans · OMG",
      coverImg: "assets/music/cover-ditto.jpg",
      audioSrc: "assets/music/ditto.m4a",
      cover: "Ditto",
      bpm: 96,
      duration: 94,
      chords: [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [349.23, 440.00, 523.25, 659.25],
        [392.00, 493.88, 587.33, 698.46]
      ],
      melody: [523.25, 659.25, 783.99, 987.77, 880.00, 783.99, 659.25, 523.25]
    },
    {
      title: "How Sweet",
      artist: "NewJeans · Single",
      coverImg: "assets/music/cover-how-sweet.jpg",
      audioSrc: "assets/music/how-sweet.m4a",
      cover: "How<br/>Sweet",
      bpm: 108,
      duration: 100,
      chords: [
        [293.66, 349.23, 440.00, 523.25],
        [392.00, 493.88, 587.33, 659.25],
        [329.63, 392.00, 493.88, 587.33],
        [220.00, 261.63, 329.63, 440.00]
      ],
      melody: [587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.00, 523.25]
    },
    {
      title: "Attention",
      artist: "NewJeans · 1st EP",
      coverImg: "assets/music/cover-new-jeans.jpg",
      audioSrc: "assets/music/attention.m4a",
      cover: "Attn",
      bpm: 104,
      duration: 78,
      chords: [
        [311.13, 392.00, 466.16, 587.33],
        [261.63, 311.13, 392.00, 466.16],
        [349.23, 415.30, 523.25, 622.25],
        [349.23, 466.16, 587.33, 698.46]
      ],
      melody: [622.25, 698.46, 783.99, 698.46, 622.25, 587.33, 466.16, 587.33]
    },
    {
      title: "Bubble Gum",
      artist: "NewJeans · Single",
      coverImg: "assets/music/cover-how-sweet.jpg",
      audioSrc: "assets/music/bubble-gum.m4a",
      cover: "Bubble<br/>Gum",
      bpm: 94,
      duration: 55,
      chords: [
        [349.23, 440.00, 523.25, 659.25],
        [392.00, 493.88, 587.33, 698.46],
        [329.63, 392.00, 493.88, 587.33],
        [220.00, 261.63, 329.63, 440.00]
      ],
      melody: [659.25, 783.99, 880.00, 698.46, 659.25, 587.33, 523.25, 659.25]
    }
  ];

  const TRAVEL_PHOTOS = [
    { src: "assets/travel/seattle.jpg", caption: "🇺🇸 Seattle · 西雅图", date: "America" },
    { src: "assets/travel/tailand.jpg", caption: "🇹🇭 Thailand · 泰国度假", date: "Thailand" },
    { src: "assets/travel/yunnan.jpg", caption: "🏔️ Yunnan · 云南风光", date: "Yunnan" },
    { src: "assets/travel/beijing2024.jpg", caption: "🏮 Beijing · 北京 2024", date: "2024" },
    { src: "assets/travel/beijing2022.jpg", caption: "❄️ Beijing · 北京 2022", date: "2022" },
    { src: "assets/travel/shanghai.jpg", caption: "🌃 Shanghai · 上海漫步", date: "Shanghai" },
    { src: "assets/travel/shanghai2021.jpg", caption: "✨ Shanghai · 上海 2021", date: "2021" },
    { src: "assets/travel/hangzhou.jpg", caption: "🌿 Hangzhou · 杭州西湖", date: "Hangzhou" },
    { src: "assets/travel/changsha2023.jpg", caption: "🎆 Changsha · 长沙 2023", date: "2023" },
    { src: "assets/travel/changsha.jpg", caption: "🌶️ Changsha · 长沙美食", date: "Changsha" },
    { src: "assets/travel/fuzhou.jpg", caption: "🌊 Fuzhou · 福州海风", date: "Fuzhou" },
    { src: "assets/travel/ningbo.jpg", caption: "⛵ Ningbo · 宁波记忆", date: "Ningbo" },
    { src: "assets/travel/chongming.jpg", caption: "🌾 Chongming · 崇明岛", date: "Chongming" }
  ];

  const POLAROIDS = [
    { src: "assets/profile.jpg", caption: "me & my white cat ♡", date: "2026.12.19" },
    { src: "assets/phone-pink.png", caption: "my pink y2k flip phone 🎀", date: "2026.11.28" },
    { src: "assets/character-sheet.jpg", caption: "sheyla ip character sheet ✦", date: "2026.12.19" },
    { src: "assets/stickers-pack.png", caption: "handmade charms & floppy disk", date: "2026.12.15" },
    { src: "assets/cat-glider.png", caption: "cto sunglasses cat says hi 🕶️", date: "2026.12.19" }
  ];

  /* ========================================================================
     2. STATE & HELPERS
     ======================================================================== */
  let currentLang = "en";
  let soundEnabled = true;
  let sparklesEnabled = true;
  let wish1111Mode = true; // Starts at iconic "Mon 11:11 AM" like reference; click clock for live time!
  let spriteFrame = 1;
  let dressUpCtrl = null;
  let topZ = 100;
  let activeWinId = "character";
  let openCascade = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Lightweight Web Audio UI Sound Synthesizer
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playUiTone(kind = "click") {
    if (!soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(1120, now + 0.045);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (kind === "open") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.09);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (kind === "sparkle") {
      [659.25, 880, 1174.66, 1318.5].forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(freq, now + i * 0.05);
        g.gain.setValueAtTime(0.045, now + i * 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.18);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + i * 0.05);
        o.stop(now + i * 0.05 + 0.19);
      });
    } else if (kind === "oops") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + 0.16);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    }
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#aquaToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Sparkle Burst Effect
  function spawnSparkles(x, y, count = 8) {
    if (!sparklesEnabled) return;
    const glyphs = ["♡", "✦", "✧", "⋆", "🌸"];
    const colors = ["#ff5cab", "#ff8ac6", "#ffffff", "#7ae5b8", "#f7a4d0"];
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "click-sparkle";
      s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 26 + Math.random() * 42;
      s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(angle) * dist - 12}px`);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 750);
    }
  }

  /* ========================================================================
     3. WINDOW MANAGER (Drag, Focus, Open, Close, Minimize, Zoom, Reset)
     ======================================================================== */
  function syncDockDots() {
    $$(".dock-item[data-dock]").forEach((btn) => {
      const id = btn.dataset.dock;
      const win = $(`#win-${id}`);
      const isOpen = win && !win.classList.contains("hidden") && !win.classList.contains("minimized");
      btn.classList.toggle("active", Boolean(isOpen));
    });
  }

  function focusWindow(winId) {
    const win = $(`#win-${winId}`);
    if (!win) return;
    $$(".aqua-window").forEach((w) => w.classList.remove("active"));
    topZ += 1;
    win.style.zIndex = String(topZ);
    win.classList.add("active");
    activeWinId = winId;
    const appLabel = $("#activeAppLabel");
    if (appLabel && win.dataset.app) {
      appLabel.textContent = win.dataset.app;
    }
  }

  function openWindow(winId) {
    const win = $(`#win-${winId}`);
    if (!win) return;
    const wasHidden = win.classList.contains("hidden");
    const wasMin = win.classList.contains("minimized");
    win.classList.remove("hidden", "minimized");

    if (wasHidden && win.classList.contains("window-app") && window.innerWidth > 960) {
      // Gentle cascade so multiple opened windows stay readable
      const offset = (openCascade % 5) * 26;
      openCascade += 1;
      const baseLeft = Math.max(120, Math.round((window.innerWidth - win.offsetWidth) / 2) - 36 + offset);
      const baseTop = Math.max(24, 38 + offset);
      win.style.left = `${Math.min(baseLeft, window.innerWidth - win.offsetWidth - 110)}px`;
      win.style.top = `${Math.min(baseTop, window.innerHeight - 240)}px`;
    }

    if (wasHidden || wasMin) {
      win.classList.remove("pop-in");
      void win.offsetWidth;
      win.classList.add("pop-in");
      playUiTone("open");
    } else {
      playUiTone("click");
    }

    focusWindow(winId);
    syncDockDots();
    if (winId === "blog" && typeof window.__ensureBlogLoaded === "function") {
      window.__ensureBlogLoaded();
    }
  }

  function closeWindow(winId) {
    const win = $(`#win-${winId}`);
    if (!win) return;
    if (winId === "camera" && typeof window.__stopLife4CutsCamera === "function") {
      window.__stopLife4CutsCamera();
    }
    win.classList.add("hidden");
    win.classList.remove("active", "zoomed");
    playUiTone("click");
    syncDockDots();
    // Focus next highest visible window
    const visible = $$(".aqua-window:not(.hidden):not(.minimized)");
    if (visible.length) {
      visible.sort((a, b) => Number(b.style.zIndex || 0) - Number(a.style.zIndex || 0));
      focusWindow(visible[0].dataset.win);
    } else {
      $("#activeAppLabel").textContent = "Finder";
      activeWinId = null;
    }
  }

  function minimizeWindow(winId) {
    const win = $(`#win-${winId}`);
    if (!win) return;
    if (winId === "camera" && typeof window.__stopLife4CutsCamera === "function") {
      window.__stopLife4CutsCamera();
    }
    win.classList.add("minimized");
    win.classList.remove("active");
    playUiTone("click");
    syncDockDots();
  }

  function toggleZoomWindow(winId) {
    const win = $(`#win-${winId}`);
    if (!win) return;
    win.classList.toggle("zoomed");
    focusWindow(winId);
    playUiTone("click");
  }

  function resetDesktopLayout() {
    $$(".aqua-window.window-app").forEach((w) => {
      w.classList.add("hidden");
      w.classList.remove("zoomed", "minimized");
    });
    ["character", "cdplayer", "notepad"].forEach((id) => {
      const w = $(`#win-${id}`);
      if (!w) return;
      w.classList.remove("hidden", "minimized", "zoomed");
      w.style.left = "";
      w.style.top = "";
      w.style.width = "";
      w.style.height = "";
    });
    $("#win-character").style.zIndex = "60";
    $("#win-notepad").style.zIndex = "72";
    $("#win-cdplayer").style.zIndex = "75";
    topZ = 80;
    focusWindow("character");
    syncDockDots();
    showToast("Classic Pink Desktop restored ♡");
  }

  // Smooth Pointer Dragging for all Aqua Windows
  function initWindowDragging() {
    $$(".window-titlebar[data-drag]").forEach((bar) => {
      bar.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".traffic-lights")) return;
        if (window.innerWidth <= 960) return;

        const winId = bar.dataset.drag;
        const win = $(`#win-${winId}`);
        if (!win) return;

        focusWindow(winId);
        if (win.classList.contains("zoomed")) return;
        win.classList.remove("pop-in");

        const rect = win.getBoundingClientRect();
        const desktopRect = $("#desktop").getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const origLeft = rect.left - desktopRect.left;
        const origTop = rect.top - desktopRect.top;

        win.style.left = `${origLeft}px`;
        win.style.top = `${origTop}px`;
        win.style.transition = "none";

        bar.setPointerCapture(e.pointerId);

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          const maxL = Math.max(0, desktopRect.width - 120);
          const maxT = Math.max(0, desktopRect.height - 90);
          const nextL = Math.max(-rect.width + 120, Math.min(maxL, origLeft + dx));
          const nextT = Math.max(4, Math.min(maxT, origTop + dy));
          win.style.left = `${nextL}px`;
          win.style.top = `${nextT}px`;
        };

        const onUp = () => {
          win.style.transition = "";
          bar.removeEventListener("pointermove", onMove);
          bar.removeEventListener("pointerup", onUp);
          bar.removeEventListener("pointercancel", onUp);
        };

        bar.addEventListener("pointermove", onMove);
        bar.addEventListener("pointerup", onUp);
        bar.addEventListener("pointercancel", onUp);
      });
    });

    // Bring window to front on any click inside
    $$(".aqua-window").forEach((win) => {
      win.addEventListener("pointerdown", () => {
        focusWindow(win.dataset.win);
      });
    });

    // Traffic light handlers
    $$("[data-win-close]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeWindow(btn.dataset.winClose);
      })
    );
    $$("[data-win-min]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        minimizeWindow(btn.dataset.winMin);
      })
    );
    $$("[data-win-zoom]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleZoomWindow(btn.dataset.winZoom);
      })
    );
  }

  // 8-Direction Window Resizing (Top / Bottom / Left / Right & All 4 Corners)
  function initWindowResizing() {
    const MIN_SIZES = {
      cdplayer: { w: 230, h: 124 },
      notepad: { w: 160, h: 150 },
      character: { w: 460, h: 390 },
      blog: { w: 520, h: 340 },
      projects: { w: 460, h: 320 },
      inspo: { w: 440, h: 320 },
      camera: { w: 560, h: 420 },
      photos: { w: 480, h: 340 },
      calendar: { w: 520, h: 380 },
    };
    const DIRS = ["n", "s", "e", "w", "nw", "ne", "sw", "se"];

    $$(".aqua-window").forEach((win) => {
      const winId = win.dataset.win;
      DIRS.forEach((dir) => {
        const handle = document.createElement("div");
        handle.className = `resize-handle resize-${dir}`;
        handle.dataset.resizeDir = dir;
        handle.setAttribute("aria-hidden", "true");

        handle.addEventListener("pointerdown", (e) => {
          if (window.innerWidth <= 960) return;
          e.preventDefault();
          e.stopPropagation();

          focusWindow(winId);
          win.classList.remove("pop-in");

          const desktopRect = $("#desktop").getBoundingClientRect();
          const rect = win.getBoundingClientRect();
          const origLeft = rect.left - desktopRect.left;
          const origTop = rect.top - desktopRect.top;
          const origW = rect.width;
          const origH = rect.height;
          const origRight = origLeft + origW;
          const origBottom = origTop + origH;

          // If currently zoomed, materialize current box as inline geometry before resizing
          if (win.classList.contains("zoomed")) {
            win.classList.remove("zoomed");
          }
          win.style.left = `${origLeft}px`;
          win.style.top = `${origTop}px`;
          win.style.width = `${origW}px`;
          win.style.height = `${origH}px`;
          win.classList.add("resizing");

          const min = MIN_SIZES[winId] || { w: 320, h: 240 };
          const startX = e.clientX;
          const startY = e.clientY;
          const maxBottom = desktopRect.height - 6;
          const maxRight = desktopRect.width - 4;

          handle.setPointerCapture(e.pointerId);

          const onMove = (ev) => {
            const dx = ev.clientX - startX;
            const dy = ev.clientY - startY;

            let nextLeft = origLeft;
            let nextTop = origTop;
            let nextW = origW;
            let nextH = origH;

            if (dir.includes("e")) {
              nextW = Math.max(min.w, Math.min(maxRight - origLeft, origW + dx));
            }
            if (dir.includes("w")) {
              const clampedLeft = Math.max(4, Math.min(origRight - min.w, origLeft + dx));
              nextLeft = clampedLeft;
              nextW = origRight - clampedLeft;
            }
            if (dir.includes("s")) {
              nextH = Math.max(min.h, Math.min(maxBottom - origTop, origH + dy));
            }
            if (dir.includes("n")) {
              const clampedTop = Math.max(4, Math.min(origBottom - min.h, origTop + dy));
              nextTop = clampedTop;
              nextH = origBottom - clampedTop;
            }

            win.style.left = `${Math.round(nextLeft)}px`;
            win.style.top = `${Math.round(nextTop)}px`;
            win.style.width = `${Math.round(nextW)}px`;
            win.style.height = `${Math.round(nextH)}px`;
          };

          const onUp = () => {
            win.classList.remove("resizing");
            handle.removeEventListener("pointermove", onMove);
            handle.removeEventListener("pointerup", onUp);
            handle.removeEventListener("pointercancel", onUp);
          };

          handle.addEventListener("pointermove", onMove);
          handle.addEventListener("pointerup", onUp);
          handle.addEventListener("pointercancel", onUp);
        });

        win.appendChild(handle);
      });
    });
  }

  /* ========================================================================
     4. HERO WINDOW — Dress up Sheyla! (Y2K Closet Mini-Game)
     ======================================================================== */
  function initCharacterPicker() {
    if (typeof window.initSheylaDressUp === "function") {
      dressUpCtrl = window.initSheylaDressUp({
        playTone: playUiTone,
        spawnSparkles,
        showToast,
        getLang: () => currentLang,
        onSavePolaroid: (dataUrl, caption) => {
          const today = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
          POLAROIDS.unshift({ src: dataUrl, caption, date: today, downloadable: true });
          if (typeof window.__showPolaroidIndex === "function") {
            window.__showPolaroidIndex(0, true);
          }
          openWindow("photos");
        }
      });
    }

    // Keep Trash oops_glitch green-hair 2-frame animation alive
    setInterval(() => {
      spriteFrame = spriteFrame === 1 ? 2 : 1;
      const trashSprite = $("#trashSprite");
      if (trashSprite) {
        trashSprite.src = spriteFrame === 1 ? "assets/char-oops-1.png" : "assets/char-oops-2.png";
      }
    }, 540);
  }

  /* ========================================================================
     5. NEWJEANS REAL AUDIO CD PLAYER (+ Album Covers & Web Audio Fallback)
     ======================================================================== */
  let currentTrackIdx = 0;
  let isPlaying = false;
  let trackElapsed = 0;
  let synthTimer = null;
  let progressTimer = null;
  let stepIndex = 0;
  let masterVol = 0.7;
  let usingSynthFallback = false;
  const cdAudio = new Audio();
  cdAudio.preload = "metadata";
  cdAudio.volume = masterVol;

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderTracklist() {
    const list = $("#cdTracklist");
    if (!list) return;
    list.innerHTML = "";
    TRACKS.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cd-track-row${idx === currentTrackIdx ? " active" : ""}`;
      btn.innerHTML = `<img src="${t.coverImg}" alt="" onerror="this.style.display='none'" /><span class="tr-name">${idx + 1}. ${t.title}</span><span class="tr-dur">${formatTime(t.duration)}</span>`;
      btn.addEventListener("click", () => {
        currentTrackIdx = idx;
        trackElapsed = 0;
        stepIndex = 0;
        startMusic();
      });
      list.appendChild(btn);
    });
  }

  function renderTrackUI() {
    const t = TRACKS[currentTrackIdx];
    const dur = (!usingSynthFallback && Number.isFinite(cdAudio.duration) && cdAudio.duration > 0) ? cdAudio.duration : t.duration;
    const cur = (!usingSynthFallback && !cdAudio.paused) ? cdAudio.currentTime : trackElapsed;
    $("#cdTrackTitle").textContent = t.title;
    $("#cdTrackArtist").textContent = t.artist;
    $("#cdArtLabel").innerHTML = t.cover;
    const coverEl = $("#cdArtImg");
    const artBox = $("#cdArt");
    if (coverEl && t.coverImg) {
      if (coverEl.getAttribute("src") !== t.coverImg) {
        coverEl.src = t.coverImg;
        coverEl.style.display = "";
        artBox.classList.add("has-cover");
      }
      coverEl.onerror = () => {
        coverEl.style.display = "none";
        artBox.classList.remove("has-cover");
      };
    }
    $("#cdProgress").value = String(Math.min(100, Math.round((cur / Math.max(1, dur)) * 100)));
    $("#cdTime").textContent = formatTime(cur);
    $("#cdPlay").textContent = isPlaying ? "⏸" : "▶";
    artBox.classList.toggle("playing", isPlaying);
    renderTracklist();
  }

  function playSynthStep() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = TRACKS[currentTrackIdx];
    const now = ctx.currentTime;
    const vol = Math.max(0.01, masterVol * 0.14);
    if (stepIndex % 4 === 0) {
      const notes = t.chords[Math.floor(stepIndex / 4) % t.chords.length];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol * 0.42, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      });
    }
    const melFreq = t.melody[stepIndex % t.melody.length];
    if (stepIndex % 2 === 0 || stepIndex % 8 === 5) {
      const bell = ctx.createOscillator();
      const bg = ctx.createGain();
      bell.type = "sine";
      bell.frequency.setValueAtTime(melFreq, now);
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.linearRampToValueAtTime(vol * 0.55, now + 0.015);
      bg.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
      bell.connect(bg);
      bg.connect(ctx.destination);
      bell.start(now);
      bell.stop(now + 0.45);
    }
    stepIndex += 1;
  }

  function startSynthFallback() {
    usingSynthFallback = true;
    const t = TRACKS[currentTrackIdx];
    const stepMs = Math.round((60 / t.bpm / 2) * 1000);
    playSynthStep();
    synthTimer = setInterval(playSynthStep, stepMs);
    progressTimer = setInterval(() => {
      trackElapsed += 1;
      if (trackElapsed >= t.duration) {
        switchTrack(1, true);
        return;
      }
      renderTrackUI();
    }, 1000);
  }

  function startMusic() {
    stopMusic(false);
    isPlaying = true;
    const t = TRACKS[currentTrackIdx];
    usingSynthFallback = false;

    if (t.audioSrc) {
      const resolvedSrc = new URL(t.audioSrc, window.location.href).href;
      if (cdAudio.src !== resolvedSrc) {
        cdAudio.src = t.audioSrc;
      }
      cdAudio.volume = masterVol;
      if (trackElapsed > 0 && Number.isFinite(cdAudio.duration) && trackElapsed < cdAudio.duration) {
        cdAudio.currentTime = trackElapsed;
      }
      const p = cdAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (isPlaying) startSynthFallback();
        });
      }
    } else {
      startSynthFallback();
    }
    renderTrackUI();
  }

  function stopMusic(updateUI = true) {
    isPlaying = false;
    cdAudio.pause();
    clearInterval(synthTimer);
    clearInterval(progressTimer);
    synthTimer = null;
    progressTimer = null;
    if (updateUI) renderTrackUI();
  }

  function switchTrack(delta, keepPlaying = isPlaying) {
    currentTrackIdx = (currentTrackIdx + delta + TRACKS.length) % TRACKS.length;
    trackElapsed = 0;
    stepIndex = 0;
    cdAudio.pause();
    cdAudio.src = TRACKS[currentTrackIdx].audioSrc || "";
    if (keepPlaying) {
      startMusic();
    } else {
      renderTrackUI();
    }
    showToast(`♪ NewJeans — ${TRACKS[currentTrackIdx].title}`);
  }

  function initCDPlayer() {
    cdAudio.src = TRACKS[0].audioSrc;
    cdAudio.addEventListener("timeupdate", () => {
      if (!usingSynthFallback && isPlaying) {
        trackElapsed = cdAudio.currentTime;
        const dur = Number.isFinite(cdAudio.duration) && cdAudio.duration > 0 ? cdAudio.duration : TRACKS[currentTrackIdx].duration;
        $("#cdProgress").value = String(Math.min(100, Math.round((trackElapsed / dur) * 100)));
        $("#cdTime").textContent = formatTime(trackElapsed);
      }
    });
    cdAudio.addEventListener("ended", () => {
      if (isPlaying) switchTrack(1, true);
    });
    cdAudio.addEventListener("error", () => {
      if (isPlaying && !usingSynthFallback) startSynthFallback();
    });

    $("#cdArt").classList.add("has-cover");
    renderTrackUI();

    $("#cdPlay").addEventListener("click", () => {
      if (isPlaying) {
        stopMusic(true);
      } else {
        startMusic();
        showToast(`♪ 正在播放 NewJeans — ${TRACKS[currentTrackIdx].title}`);
      }
    });
    $("#cdPrev").addEventListener("click", () => switchTrack(-1));
    $("#cdNext").addEventListener("click", () => switchTrack(1));
    $("#cdArt").addEventListener("click", () => $("#cdPlay").click());
    $("#cdListToggle")?.addEventListener("click", () => {
      $("#cdTracklist")?.classList.toggle("hidden");
      playUiTone("click");
    });
    $("#cdProgress").addEventListener("input", (e) => {
      const pct = Number(e.target.value) / 100;
      const dur = (!usingSynthFallback && Number.isFinite(cdAudio.duration) && cdAudio.duration > 0) ? cdAudio.duration : TRACKS[currentTrackIdx].duration;
      trackElapsed = Math.round(pct * dur);
      if (!usingSynthFallback && Number.isFinite(cdAudio.duration)) {
        cdAudio.currentTime = trackElapsed;
      }
      $("#cdTime").textContent = formatTime(trackElapsed);
    });
    $("#cdVolume").addEventListener("input", (e) => {
      masterVol = Number(e.target.value) / 100;
      cdAudio.volume = masterVol;
    });
  }

  /* ========================================================================
     6. PROJECTS PORTFOLIO, NOTEPAD, DAILY PLAN, SECRET, GUESTBOOK, PHOTOS
     ======================================================================== */
  let selectedProjId = PROJECTS[0].id;
  let currentProjFilter = "all";

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const filtered = currentProjFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === currentProjFilter);
    $("#projectCount").textContent = `${filtered.length} items · Sheyla Lab`;
    if (!filtered.some((p) => p.id === selectedProjId) && filtered.length) {
      selectedProjId = filtered[0].id;
    }

    grid.innerHTML = "";
    filtered.forEach((p) => {
      const card = document.createElement("div");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.className = `project-card${p.id === selectedProjId ? " selected" : ""}`;
      const repoSlug = p.github ? p.github.replace("https://github.com/", "") : "";
      card.innerHTML = `
        <div class="proj-card-top">
          <span class="proj-emoji">${p.emoji}</span>
          ${p.github ? `<a class="proj-gh-badge" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(repoSlug)}">↗ GitHub</a>` : ""}
        </div>
        <strong>${p.title}</strong>
        <span>${p.subtitle}</span>
      `;
      card.querySelector(".proj-gh-badge")?.addEventListener("click", (ev) => ev.stopPropagation());
      const selectCard = () => {
        selectedProjId = p.id;
        playUiTone("click");
        renderProjects();
      };
      card.addEventListener("click", selectCard);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectCard();
        }
      });
      grid.appendChild(card);
    });

    const active = PROJECTS.find((p) => p.id === selectedProjId) || PROJECTS[0];
    const activeSlug = active.github ? active.github.replace("https://github.com/", "") : "";
    const insp = $("#projectInspector");
    insp.innerHTML = `
      <div class="inspector-icon">${active.emoji}</div>
      <h3>${active.title}</h3>
      <div class="chip-row">${active.tags.map((t) => `<span class="pink-chip">${t}</span>`).join("")}</div>
      <p>${active.desc}</p>
      <div class="inspector-meta">
        <div><strong>Tech:</strong> ${active.stack}</div>
        <div><strong>Year:</strong> ${active.year} · sheyla.ai</div>
        ${active.github ? `<div><strong>Repo:</strong> <a class="inspector-repo-link" href="${escapeHtml(active.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(activeSlug)}</a></div>` : ""}
      </div>
      <div class="inspector-actions">
        ${active.github ? `<a class="aqua-btn aqua-btn-primary aqua-btn-sm inspector-gh-btn" href="${escapeHtml(active.github)}" target="_blank" rel="noopener noreferrer">↗ 打开 GitHub 仓库</a>` : ""}
        <button class="aqua-btn aqua-btn-sm" id="inspCollabBtn">交流这个项目 ♡</button>
      </div>
    `;
    $("#inspCollabBtn").addEventListener("click", () => {
      openWindow("mail");
      $("#mailSubject").value = "Vibe Coding Collab";
      $("#mailBody").value = `Hi Sheyla! 我在你的粉红 macOS 主页看到了「${active.title}」，超喜欢这个设计～`;
    });
  }

  function initProjects() {
    renderProjects();
    $$("#projectFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#projectFilters .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentProjFilter = pill.dataset.filter;
        playUiTone("click");
        renderProjects();
      });
    });
  }

  function initNotepad() {
    const area = $("#notepadInput");
    const saved = localStorage.getItem("sheyla_pink_notepad");
    if (saved !== null) area.value = saved;
    area.addEventListener("input", () => {
      localStorage.setItem("sheyla_pink_notepad", area.value);
    });
  }

  /* ========================================================================
     INTERACTIVE CALENDAR + PER-DAY TO-DO LIST (Replaces Daily Plan)
     ======================================================================== */
  function initCalendarTodo() {
    const gridEl = $("#calDaysGrid");
    const monthLabel = $("#calMonthLabel");
    const titleEl = $("#calSelectedTitle");
    const progEl = $("#calDayProgress");
    const listEl = $("#calTodoList");
    const formEl = $("#calAddTodoForm");
    const inputEl = $("#calNewTodoInput");
    if (!gridEl || !listEl || !formEl) return;

    const STORE_KEY = "sheyla_pink_calendar_todos_v1";
    const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

    function toKey(d) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    const today = new Date();
    const todayKey = toKey(today);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedKey = todayKey;

    let store = {};
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) store = JSON.parse(raw);
    } catch (_) {}

    if (!store[todayKey] || !store[todayKey].length) {
      store[todayKey] = [
        { text: "试玩粉红 macOS 换装小游戏 🎀", done: true },
        { text: "用粉色小相机拍一张人生四宫格 📸", done: false },
        { text: "听一首 NewJeans 的 Hype Boy ♪", done: false }
      ];
      try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (_) {}
    }

    function saveStore() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (_) {}
    }

    function renderMonth() {
      monthLabel.textContent = `${viewYear}年 ${viewMonth + 1}月`;
      gridEl.innerHTML = "";

      const firstDay = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
      const startDate = new Date(viewYear, viewMonth, 1 - startOffset);

      for (let i = 0; i < 42; i++) {
        const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
        const key = toKey(d);
        const tasks = store[key] || [];
        const hasTasks = tasks.length > 0;
        const allDone = hasTasks && tasks.every((t) => t.done);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day-btn";
        if (d.getMonth() !== viewMonth) btn.classList.add("other-month");
        if (key === todayKey) btn.classList.add("is-today");
        if (key === selectedKey) btn.classList.add("selected");
        btn.dataset.date = key;

        const dotHtml = hasTasks
          ? `<span class="cal-day-dots"><i class="cal-dot ${allDone ? "done" : "todo"}"></i></span>`
          : `<span class="cal-day-dots"></span>`;
        btn.innerHTML = `<span>${d.getDate()}</span>${dotHtml}`;
        btn.addEventListener("click", () => {
          selectedKey = key;
          if (d.getMonth() !== viewMonth) {
            viewYear = d.getFullYear();
            viewMonth = d.getMonth();
          }
          playUiTone("click");
          renderMonth();
          renderDayTodos();
        });
        gridEl.appendChild(btn);
      }
    }

    function renderDayTodos() {
      const [y, m, day] = selectedKey.split("-").map(Number);
      const d = new Date(y, m - 1, day);
      titleEl.textContent = `${selectedKey} · ${WEEKDAYS[d.getDay()]}`;

      const tasks = store[selectedKey] || [];
      const doneCount = tasks.filter((t) => t.done).length;
      progEl.textContent = `${doneCount} / ${tasks.length}`;
      listEl.innerHTML = "";

      if (!tasks.length) {
        listEl.innerHTML = `<div class="cal-todo-empty">这一天还没有安排待办 ♡<br/>在下方输入框写一条吧～</div>`;
        return;
      }

      tasks.forEach((t, idx) => {
        const row = document.createElement("div");
        row.className = `cal-todo-item${t.done ? " done" : ""}`;

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = Boolean(t.done);
        cb.addEventListener("change", () => {
          tasks[idx].done = cb.checked;
          saveStore();
          playUiTone(cb.checked ? "sparkle" : "click");
          renderMonth();
          renderDayTodos();
        });

        const span = document.createElement("span");
        span.textContent = t.text;

        const del = document.createElement("button");
        del.type = "button";
        del.className = "cal-todo-del";
        del.title = "删除";
        del.textContent = "×";
        del.addEventListener("click", () => {
          tasks.splice(idx, 1);
          if (!tasks.length) delete store[selectedKey];
          saveStore();
          playUiTone("click");
          renderMonth();
          renderDayTodos();
        });

        row.append(cb, span, del);
        listEl.appendChild(row);
      });
    }

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = inputEl.value.trim();
      if (!val) return;
      if (!store[selectedKey]) store[selectedKey] = [];
      store[selectedKey].push({ text: val, done: false });
      inputEl.value = "";
      saveStore();
      playUiTone("open");
      renderMonth();
      renderDayTodos();
    });

    $("#calPrevMonth")?.addEventListener("click", () => {
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      playUiTone("click");
      renderMonth();
    });

    $("#calNextMonth")?.addEventListener("click", () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      playUiTone("click");
      renderMonth();
    });

    $("#calTodayBtn")?.addEventListener("click", () => {
      viewYear = today.getFullYear();
      viewMonth = today.getMonth();
      selectedKey = todayKey;
      playUiTone("click");
      renderMonth();
      renderDayTodos();
    });

    renderMonth();
    renderDayTodos();
  }

  function initSecretFolder() {
    $("#secretForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#secretPass").value.trim().toLowerCase();
      if (val === "1111" || val === "cat" || val === "sheyla") {
        $("#secretLocked").classList.add("hidden");
        $("#secretUnlocked").classList.remove("hidden");
        $("#secretErr").textContent = "";
        playUiTone("sparkle");
        showToast("🔓 Secret Stuff unlocked! Welcome to the 11:11 Club ♡");
      } else {
        playUiTone("oops");
        $("#secretErr").textContent = "密码不对哦～ 提示：看右下角 Notepad 或右上角幸运时间 11:11 ♡";
      }
    });
  }

  /* ========================================================================
     LOCAL AI CHAT (Dock #2 Speech Bubble — Connects to Local LLM + Fallback)
     ======================================================================== */
  function initLocalAiChat() {
    const feed = $("#aiChatFeed");
    const form = $("#aiChatForm");
    const input = $("#aiChatInput");
    const statusEl = $("#aiStatusText");
    const cfgDrawer = $("#aiConfigDrawer");
    const epInput = $("#aiEndpointInput");
    const modelInput = $("#aiModelInput");
    const keyInput = $("#aiKeyInput");
    if (!feed || !form) return;

    const CFG_KEY = "sheyla_local_ai_cfg_v1";
    const HIST_KEY = "sheyla_local_ai_history_v1";

    let cfg = { endpoint: "", model: "", apiKey: "" };
    try {
      const savedCfg = localStorage.getItem(CFG_KEY);
      if (savedCfg) cfg = { ...cfg, ...JSON.parse(savedCfg) };
    } catch (_) {}
    epInput.value = cfg.endpoint || "";
    modelInput.value = cfg.model || "";
    keyInput.value = cfg.apiKey || "";

    const defaultHistory = [
      {
        role: "assistant",
        content: "嗨！我是 Sheyla 的桌面 AI 搭子 ♡ 你可以直接问我关于我的 13 个开源作品、30 篇技术博客、旅游相册或 NewJeans 歌单——只要本机开着 Ollama / LM Studio / llama-server，我就会自动直连你的本地大模型回答哦！",
        tag: "Sheyla AI"
      }
    ];

    let history = defaultHistory.slice();
    try {
      const raw = localStorage.getItem(HIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) history = parsed;
      }
    } catch (_) {}

    function renderChat() {
      feed.innerHTML = "";
      history.forEach((m) => {
        const row = document.createElement("div");
        row.className = `ai-msg-row${m.role === "user" ? " is-user" : ""}`;
        const avatar = m.role === "assistant"
          ? `<img class="ai-avatar" src="assets/profile.jpg" alt="Sheyla AI" />`
          : "";
        row.innerHTML = `
          ${avatar}
          <div class="gb-bubble">
            <div class="gb-bubble-head"><strong>${m.role === "user" ? "我" : escapeHtml(m.tag || "Sheyla AI")}</strong></div>
            <p>${escapeHtml(m.content).replace(/\n/g, "<br/>")}</p>
          </div>
        `;
        feed.appendChild(row);
      });
      feed.scrollTop = feed.scrollHeight;
    }

    async function probeStatus() {
      try {
        const res = await fetch("/api/status");
        const data = await res.json();
        if (data.ai && data.ai.connected) {
          statusEl.textContent = `🟢 已直连本地 AI · ${data.ai.label} (${data.ai.defaultModel})`;
          statusEl.classList.add("online");
        } else if (cfg.endpoint) {
          statusEl.textContent = `🌸 已配置自定义接口 · ${cfg.endpoint}`;
          statusEl.classList.remove("online");
        } else {
          statusEl.textContent = "🌸 本地模型待机中（支持 Ollama :11434 / LM Studio :1234 / llama-server :8080）";
          statusEl.classList.remove("online");
        }
      } catch (_) {
        statusEl.textContent = "🌸 静态模式（运行 python3 server.py 即可直连本地 AI）";
        statusEl.classList.remove("online");
      }
    }

    function builtInSheylaReply(q) {
      const s = q.toLowerCase();
      if (s.includes("项目") || s.includes("作品") || s.includes("github") || s.includes("project")) {
        return "我把 13 个有趣的个人作品都放进 Dock 第一个 Finder（My Projects）里啦！包括打字学英语 sheyla.english、NewJeans 四轨音游、摩尔庄园 3D、老友记 3D 公寓、美甲 DIY 小游戏、笔迹工坊手写字体、Obsidian 冰蓝插件和小饼干德州扑克～ 每张卡片都能一键跳到 github.com/zcy530！";
      }
      if (s.includes("歌") || s.includes("音乐") || s.includes("newjeans") || s.includes("music")) {
        return "我超爱 NewJeans！左下角 CD Player 里直接放了我音游里的 5 首原曲：Hype Boy、Ditto、How Sweet、Attention 和 Bubble Gum，还配上了原版专辑封面～ 点 ♫ 按钮就能展开选歌哦 ♪";
      }
      if (s.includes("旅游") || s.includes("照片") || s.includes("相册") || s.includes("去过")) {
        return "点 Dock 里的「旅游相册 ✈️」就能看到我的 13 张真实旅行照：西雅图、泰国、云南、北京、上海、杭州、长沙、福州、宁波和崇明岛！顺便也可以点旁边的粉色小相机拍一套真实的人生四宫格大头贴存进相册 📸";
      }
      if (s.includes("博客") || s.includes("blog") || s.includes("文章")) {
        return "点 Dock 里的粉色书本图标或桌面 My Blog 就能站内阅读我同步自 zcy530.github.io 的 30 篇技术博客，涵盖 Java/Python/C++、计算机基础、FFmpeg 与 Android 音视频开发、以及前后端实战笔记！";
      }
      if (s.includes("本地") || s.includes("ollama") || s.includes("llama") || s.includes("模型") || s.includes("怎么连")) {
        return "接入本地 AI 超简单：\n1) 你电脑已经装好了 llama-server，在终端跑 `llama-server -m 你的模型.gguf --port 8080`；\n2) 或者启动 Ollama (`ollama serve`) / LM Studio 本地服务 (:1234)；\n3) 然后点右上角「刷新」或「⚙ 配置」填入接口地址，以后每一句聊天都会直接走你的本地大模型回复！";
      }
      if (s.includes("密码") || s.includes("秘密") || s.includes("secret")) {
        return "嘘～ 桌面右侧 Secret Stuff 文件夹的密码是 1111，里面藏着本系统 CTO 墨镜小白猫的秘密基地 🐱🕶️";
      }
      return `收到你的消息「${q}」啦 ♡ 目前未检测到正在运行的本地大模型服务（Ollama :11434 / LM Studio :1234 / llama-server :8080），你可以点上方「⚙ 配置」填入本地 AI 地址，或者先问我关于「作品集 / 音乐 / 旅游相册 / 博客 / 秘密基地」的任何问题！`;
    }

    async function sendMessage(text) {
      const clean = text.trim();
      if (!clean) return;
      history.push({ role: "user", content: clean });
      renderChat();
      input.value = "";
      playUiTone("click");

      // Temporary thinking indicator
      const thinkingRow = document.createElement("div");
      thinkingRow.className = "ai-msg-row";
      thinkingRow.innerHTML = `<img class="ai-avatar" src="assets/profile.jpg" alt="" /><div class="gb-bubble"><p>Sheyla AI 正在思考… ✨</p></div>`;
      feed.appendChild(thinkingRow);
      feed.scrollTop = feed.scrollHeight;

      let replyText = "";
      let replyTag = "Sheyla 内置助手";
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({ role: m.role, content: m.content })),
            endpoint: cfg.endpoint,
            model: cfg.model,
            apiKey: cfg.apiKey
          })
        });
        const data = await res.json();
        if (data.ok && data.reply) {
          replyText = data.reply;
          replyTag = `Local AI · ${data.model || data.provider}`;
          statusEl.textContent = `🟢 已直连本地 AI · ${data.model || data.provider}`;
          statusEl.classList.add("online");
        } else {
          replyText = builtInSheylaReply(clean);
        }
      } catch (_) {
        replyText = builtInSheylaReply(clean);
      }

      thinkingRow.remove();
      history.push({ role: "assistant", content: replyText, tag: replyTag });
      if (history.length > 40) history = history.slice(-40);
      try { localStorage.setItem(HIST_KEY, JSON.stringify(history)); } catch (_) {}
      playUiTone("sparkle");
      renderChat();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      void sendMessage(input.value);
    });

    $$("#aiQuickChips [data-q]").forEach((btn) => {
      btn.addEventListener("click", () => void sendMessage(btn.dataset.q));
    });

    $("#aiConfigToggle")?.addEventListener("click", () => {
      cfgDrawer.classList.toggle("hidden");
      playUiTone("click");
    });

    $("#aiSaveCfgBtn")?.addEventListener("click", () => {
      cfg = {
        endpoint: epInput.value.trim(),
        model: modelInput.value.trim(),
        apiKey: keyInput.value.trim()
      };
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
      cfgDrawer.classList.add("hidden");
      playUiTone("sparkle");
      showToast("⚙ 本地 AI 接口配置已保存 ♡");
      void probeStatus();
    });

    $("#aiRefreshBtn")?.addEventListener("click", () => {
      playUiTone("click");
      void probeStatus();
      showToast("🔄 已重新检测本机 AI 服务");
    });

    $("#aiClearBtn")?.addEventListener("click", () => {
      history = defaultHistory.slice();
      localStorage.removeItem(HIST_KEY);
      renderChat();
      playUiTone("click");
    });

    renderChat();
    void probeStatus();
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  /* ========================================================================
     TRAVEL PHOTO ALBUM & SAVED PURIKURA / DRESS-UP GALLERY (Dock #5)
     ======================================================================== */
  function initPhotoBooth() {
    const grid = $("#albumGrid");
    const lightbox = $("#polaroidLightbox");
    if (!grid || !lightbox) return;

    let activeTab = "travel";
    let viewIdx = 0;

    function currentList() {
      return activeTab === "travel" ? TRAVEL_PHOTOS : POLAROIDS;
    }

    function renderGrid() {
      const list = currentList();
      lightbox.classList.add("hidden");
      grid.classList.remove("hidden");
      grid.innerHTML = "";
      list.forEach((item, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "album-card";
        card.innerHTML = `
          <img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="lazy" />
          <div class="album-card-meta">
            <strong>${escapeHtml(item.caption)}</strong>
            <small>${escapeHtml(item.date)}</small>
          </div>
        `;
        card.addEventListener("click", () => {
          viewIdx = idx;
          playUiTone("click");
          showLightbox(true);
        });
        grid.appendChild(card);
      });
    }

    function showLightbox(flash = false) {
      const list = currentList();
      if (!list.length) return;
      viewIdx = ((viewIdx % list.length) + list.length) % list.length;
      const p = list[viewIdx];
      grid.classList.add("hidden");
      lightbox.classList.remove("hidden");
      $("#polaroidImg").src = p.src;
      $("#polaroidText").textContent = p.caption;
      $("#polaroidDate").textContent = p.date;
      if (flash) {
        const fl = $("#polaroidFlash");
        fl.classList.remove("flashing");
        void fl.offsetWidth;
        fl.classList.add("flashing");
      }
    }

    window.__showPolaroidIndex = (newIdx, flash = true) => {
      activeTab = "memories";
      $$("#albumTabs .filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.albumTab === "memories"));
      viewIdx = Math.max(0, Math.min(POLAROIDS.length - 1, newIdx));
      showLightbox(flash);
    };

    $$("#albumTabs .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.albumTab;
        $$("#albumTabs .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        playUiTone("click");
        renderGrid();
      });
    });

    $("#polaroidBackGrid")?.addEventListener("click", () => {
      playUiTone("click");
      renderGrid();
    });
    $("#polaroidPrev")?.addEventListener("click", () => {
      viewIdx -= 1;
      playUiTone("click");
      showLightbox(false);
    });
    $("#polaroidNext")?.addEventListener("click", () => {
      viewIdx += 1;
      playUiTone("click");
      showLightbox(false);
    });
    $("#polaroidDownload")?.addEventListener("click", () => {
      const p = currentList()[viewIdx];
      if (!p) return;
      const a = document.createElement("a");
      a.href = p.src;
      a.download = `sheyla-photo-${viewIdx + 1}.png`;
      a.click();
      playUiTone("sparkle");
      showToast("⬇ 照片已保存 ♡");
    });

    renderGrid();
  }

  /* ========================================================================
     MINIMALIST KOREAN 4-CUT CAMERA (Haru Film / Photoism Clean Aesthetic)
     ======================================================================== */
  function initLife4CutsCamera() {
    const video = $("#camVideo");
    const viewfinder = $("#camViewfinder");
    const countdownEl = $("#camCountdown");
    const flashEl = $("#camFlash");
    const shotBadge = $("#camShotBadge");
    const stripCanvas = $("#fourCutCanvas");
    if (!video || !stripCanvas) return;

    const sctx = stripCanvas.getContext("2d");
    let mediaStream = null;
    let shots = [null, null, null, null];
    let activeFilter = "none";
    let activeFrame = "white";
    let isAutoShooting = false;

    // Subtle, skin-flattering studio color grading (zero muddy sepia/hue-rotate!)
    const FILTERS = {
      none: "none",
      clean: "brightness(1.06) contrast(0.96) saturate(0.94)",
      film: "contrast(1.06) brightness(1.02) saturate(0.84)",
      bw: "grayscale(1) contrast(1.08) brightness(1.04)"
    };

    // Clean matte solid Haru Film / Photoism paper frames
    const FRAMES = {
      white: { bg: "#ffffff", slot: "#f5f2f4", text: "#968c92" },
      blush: { bg: "#fdeaf2", slot: "#f5dce7", text: "#b07c94" },
      blue:  { bg: "#e0ecfd", slot: "#d1e1f8", text: "#6982a8" },
      black: { bg: "#1f2128", slot: "#2b2e38", text: "#8c91a1" }
    };

    function renderStrip() {
      const W = stripCanvas.width;   // 460
      const H = stripCanvas.height;  // 1340
      const f = FRAMES[activeFrame] || FRAMES.white;

      sctx.clearRect(0, 0, W, H);
      sctx.fillStyle = f.bg;
      sctx.fillRect(0, 0, W, H);

      const pad = 26;
      const gap = 18;
      const slotW = W - pad * 2;     // 408
      const slotH = 282;
      const startY = 30;

      for (let i = 0; i < 4; i++) {
        const y = startY + i * (slotH + gap);
        if (shots[i]) {
          const im = shots[i];
          const srcRatio = im.width / im.height;
          const dstRatio = slotW / slotH;
          let sx = 0, sy = 0, sw = im.width, sh = im.height;
          if (srcRatio > dstRatio) {
            sw = im.height * dstRatio;
            sx = (im.width - sw) / 2;
          } else {
            sh = im.width / dstRatio;
            sy = (im.height - sh) / 2;
          }
          sctx.drawImage(im, sx, sy, sw, sh, pad, y, slotW, slotH);
        } else {
          sctx.fillStyle = f.slot;
          sctx.fillRect(pad, y, slotW, slotH);
          sctx.fillStyle = f.text;
          sctx.globalAlpha = 0.55;
          sctx.font = "500 20px 'SF Mono', Menlo, monospace";
          sctx.textAlign = "center";
          sctx.fillText(`0${i + 1}`, W / 2, y + slotH / 2 + 7);
          sctx.globalAlpha = 1;
        }
      }

      // Understated minimalist footer stamp
      const today = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
      sctx.fillStyle = f.text;
      sctx.textAlign = "center";
      sctx.font = "600 18px -apple-system, BlinkMacSystemFont, sans-serif";
      sctx.fillText("sheyla.", W / 2, H - 56);
      sctx.font = "400 13px 'SF Mono', Menlo, monospace";
      sctx.globalAlpha = 0.8;
      sctx.fillText(today, W / 2, H - 30);
      sctx.globalAlpha = 1;

      const filled = shots.filter(Boolean).length;
      shotBadge.textContent = `${filled} / 4`;
    }

    async function startCamera() {
      if (mediaStream) return true;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("当前环境不支持摄像头，可点「上传」选 4 张照片");
        return false;
      }
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
          audio: false
        });
        video.srcObject = mediaStream;
        await video.play();
        viewfinder.classList.add("live");
        playUiTone("click");
        return true;
      } catch (_) {
        showToast("未获取到摄像头权限，也可点「上传」选照片拼四宫格");
        return false;
      }
    }

    function stopCamera() {
      isAutoShooting = false;
      countdownEl.classList.add("hidden");
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
      video.srcObject = null;
      viewfinder.classList.remove("live");
    }
    window.__stopLife4CutsCamera = stopCamera;

    function captureOneFrame() {
      if (!mediaStream || !video.videoWidth) return false;
      const nextSlot = shots.findIndex((s) => s === null);
      const targetSlot = nextSlot === -1 ? 3 : nextSlot;

      const snap = document.createElement("canvas");
      snap.width = video.videoWidth;
      snap.height = video.videoHeight;
      const c = snap.getContext("2d");
      c.filter = FILTERS[activeFilter] || "none";
      c.translate(snap.width, 0);
      c.scale(-1, 1);
      c.drawImage(video, 0, 0, snap.width, snap.height);

      shots[targetSlot] = snap;
      flashEl.classList.remove("flashing");
      void flashEl.offsetWidth;
      flashEl.classList.add("flashing");
      playUiTone("sparkle");
      renderStrip();
      return true;
    }

    async function runAutoFourShots() {
      if (isAutoShooting) return;
      const ok = await startCamera();
      if (!ok) return;
      shots = [null, null, null, null];
      renderStrip();
      isAutoShooting = true;

      for (let shotIdx = 0; shotIdx < 4; shotIdx++) {
        if (!isAutoShooting) return;
        for (let sec = 3; sec >= 1; sec--) {
          if (!isAutoShooting) return;
          countdownEl.textContent = String(sec);
          countdownEl.classList.remove("hidden");
          playUiTone("click");
          await new Promise((r) => setTimeout(r, 850));
        }
        countdownEl.classList.add("hidden");
        if (!isAutoShooting) return;
        captureOneFrame();
        await new Promise((r) => setTimeout(r, 500));
      }
      isAutoShooting = false;
      showToast("4 张拍摄完成");
    }

    $("#camStartBtn")?.addEventListener("click", () => void startCamera());
    $("#camAutoBtn")?.addEventListener("click", () => void runAutoFourShots());
    $("#camSnapOneBtn")?.addEventListener("click", async () => {
      if (!mediaStream) {
        const ok = await startCamera();
        if (!ok) return;
      }
      captureOneFrame();
    });

    $("#camResetBtn")?.addEventListener("click", () => {
      isAutoShooting = false;
      countdownEl.classList.add("hidden");
      shots = [null, null, null, null];
      playUiTone("click");
      renderStrip();
    });

    $("#camUploadInput")?.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []).slice(0, 4);
      if (!files.length) return;
      files.forEach((file) => {
        const url = URL.createObjectURL(file);
        const im = new Image();
        im.onload = () => {
          const slot = shots.findIndex((s) => s === null);
          const idx = slot === -1 ? 3 : slot;
          const off = document.createElement("canvas");
          off.width = im.naturalWidth;
          off.height = im.naturalHeight;
          const c = off.getContext("2d");
          c.filter = FILTERS[activeFilter] || "none";
          c.drawImage(im, 0, 0);
          shots[idx] = off;
          URL.revokeObjectURL(url);
          renderStrip();
        };
        im.src = url;
      });
      e.target.value = "";
      playUiTone("sparkle");
    });

    $$("#camFilterPills .cam-seg").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#camFilterPills .cam-seg").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeFilter = pill.dataset.camFilter;
        video.style.filter = FILTERS[activeFilter] || "none";
        playUiTone("click");
      });
    });

    $$("#camFramePills .cam-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        $$("#camFramePills .cam-dot").forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
        activeFrame = dot.dataset.camFrame;
        playUiTone("click");
        renderStrip();
      });
    });

    $("#camDownloadBtn")?.addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = stripCanvas.toDataURL("image/png");
      a.download = `4cut-${Date.now()}.png`;
      a.click();
      playUiTone("sparkle");
      showToast("已下载四宫格 PNG");
    });

    $("#camSaveAlbumBtn")?.addEventListener("click", () => {
      const dataUrl = stripCanvas.toDataURL("image/png");
      const today = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
      POLAROIDS.unshift({ src: dataUrl, caption: "4-cut strip", date: today });
      playUiTone("sparkle");
      showToast("已存入相册");
      if (typeof window.__showPolaroidIndex === "function") {
        window.__showPolaroidIndex(0, true);
      }
      openWindow("photos");
    });

    renderStrip();
  }

  /* ========================================================================
     REAL MICROSOFT EDGE CONNECTED BROWSER (Default Start Page: GitHub Home)
     ======================================================================== */
  function initEdgeBrowser() {
    const form = $("#edgeUrlForm");
    const urlInput = $("#edgeUrlInput");
    const badge = $("#edgeStatusBadge");
    const embedWrap = $("#edgeEmbedWrap");
    const embedFrame = $("#edgeEmbedFrame");
    const embedUrl = $("#edgeEmbedUrl");
    const ghHomeView = $("#edgeGithubHome");
    const bookmarksView = $("#edgeBookmarksView");
    const repoGrid = $("#ghRepoGrid");
    if (!form || !urlInput) return;

    let edgeReady = false;
    let activeBTab = "github";

    function normalizeInputToUrl(raw) {
      const s = (raw || "").trim();
      if (!s) return "https://github.com/zcy530";
      if (/^https?:\/\//i.test(s)) return s;
      if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s) && !s.includes(" ")) {
        return `https://${s}`;
      }
      return `https://www.bing.com/search?q=${encodeURIComponent(s)}`;
    }

    async function launchInEdge(rawUrl) {
      const targetUrl = normalizeInputToUrl(rawUrl);
      urlInput.value = targetUrl;
      playUiTone("sparkle");
      if (edgeReady) {
        try {
          const res = await fetch("/api/open-edge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: targetUrl })
          });
          const data = await res.json();
          if (data.ok) {
            showToast(`🌐 已在 Microsoft Edge 打开：${targetUrl}`);
            return;
          }
        } catch (_) {}
      }
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      showToast(`🌐 已在新标签页打开：${targetUrl}`);
    }
    window.__openInEdgeOrTab = launchInEdge;

    function renderRepoCards(repos) {
      if (!repoGrid) return;
      repoGrid.innerHTML = "";
      repos.slice(0, 8).forEach((r) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "gh-repo-card";
        card.innerHTML = `
          <div class="gh-repo-name">📦 ${escapeHtml(r.name)}</div>
          <div class="gh-repo-desc">${escapeHtml(r.description || "Personal project by zcy530")}</div>
          <div class="gh-repo-foot">
            ${r.language ? `<span>● ${escapeHtml(r.language)}</span>` : ""}
            <span>★ ${r.stargazers_count || 0}</span>
            <span style="margin-left:auto">↗ Edge</span>
          </div>
        `;
        card.addEventListener("click", () => void launchInEdge(r.html_url));
        repoGrid.appendChild(card);
      });
    }

    // Instant fallback from her real PROJECTS list so GitHub start page renders immediately!
    const fallbackRepos = PROJECTS.slice(0, 8).map((p) => ({
      name: (p.github || "").split("/").pop() || p.id,
      description: p.subtitle,
      language: p.stack.split("·")[0].trim(),
      stargazers_count: 0,
      html_url: p.github
    }));
    renderRepoCards(fallbackRepos);

    // Hydrate live GitHub profile & latest repos from GitHub public API
    Promise.all([
      fetch("https://api.github.com/users/zcy530").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("https://api.github.com/users/zcy530/repos?sort=updated&per_page=8").then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]).then(([user, repos]) => {
      if (user) {
        if (user.name) $("#ghName").textContent = user.name;
        if (user.avatar_url) $("#ghAvatar").src = user.avatar_url;
        if (user.bio) $("#ghBio").textContent = user.bio;
        $("#ghStats").innerHTML = `📦 <strong>${user.public_repos ?? 30}</strong> Repos · 👥 <strong>${user.followers ?? 0}</strong> Followers`;
      } else {
        $("#ghStats").innerHTML = `📦 <strong>30+</strong> Public Repos · github.com/zcy530`;
      }
      if (Array.isArray(repos) && repos.length) {
        renderRepoCards(repos.filter((r) => r.name !== "wechat-chat-analytics"));
      }
    });

    function switchBrowserTab(tab) {
      activeBTab = tab;
      embedFrame.src = "about:blank";
      embedWrap.classList.add("hidden");
      ghHomeView.classList.toggle("hidden", tab !== "github");
      bookmarksView.classList.toggle("hidden", tab !== "bookmarks");
      $$("#edgeTabBar .browser-tab").forEach((b) => b.classList.toggle("active", b.dataset.btab === tab));
      if (tab === "github") urlInput.value = "https://github.com/zcy530";
    }

    $$("#edgeTabBar .browser-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        playUiTone("click");
        switchBrowserTab(btn.dataset.btab);
      });
    });

    fetch("/api/status")
      .then((r) => r.json())
      .then((data) => {
        if (data.edgeInstalled) {
          edgeReady = true;
          badge.textContent = "🟢 已连接 Microsoft Edge";
          badge.classList.add("online");
        } else {
          badge.textContent = "🌐 新标签打开模式";
        }
      })
      .catch(() => {
        badge.textContent = "🌐 静态打开模式";
      });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      void launchInEdge(urlInput.value);
    });

    $$("[data-edge-url]").forEach((btn) => {
      btn.addEventListener("click", () => void launchInEdge(btn.dataset.edgeUrl));
    });

    $("#edgeEmbedBtn")?.addEventListener("click", () => {
      const targetUrl = normalizeInputToUrl(urlInput.value);
      urlInput.value = targetUrl;
      embedUrl.textContent = `站内预览：${targetUrl}（若目标网站禁止嵌入，请点「↗ Edge 打开」）`;
      embedFrame.src = targetUrl;
      ghHomeView.classList.add("hidden");
      bookmarksView.classList.add("hidden");
      embedWrap.classList.remove("hidden");
      playUiTone("click");
    });

    $("#edgeEmbedClose")?.addEventListener("click", () => {
      playUiTone("click");
      switchBrowserTab(activeBTab);
    });
  }

  /* ========================================================================
     VISUAL INSPO — PINTEREST COLLECTIONS MASONRY (pinterest.com/zhangcaiyii)
     ======================================================================== */
  function initPinterestInspo() {
    const data = window.SHEYLA_PINTEREST_DATA;
    const masonryEl = $("#inspoPinMasonry");
    const metaEl = $("#inspoBoardMeta");
    const pinView = $("#inspoPinterestView");
    const studioView = $("#inspoStudioView");
    const lbView = $("#inspoPinLightbox");
    const openBoardBtn = $("#inspoOpenPinterestBtn");
    if (!data || !masonryEl || !pinView || !studioView || !lbView) return;

    let activeTab = "my-style";
    let lbIdx = 0;

    function getActiveBoard() {
      return (data.boards || []).find((b) => b.id === activeTab) || data.boards[0];
    }

    function openExternal(url) {
      if (typeof window.__openInEdgeOrTab === "function") {
        void window.__openInEdgeOrTab(url);
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    }

    function renderBoard() {
      lbView.classList.add("hidden");
      if (activeTab === "studio") {
        pinView.classList.add("hidden");
        studioView.classList.remove("hidden");
        if (openBoardBtn) openBoardBtn.dataset.url = data.profileUrl;
        return;
      }

      studioView.classList.add("hidden");
      pinView.classList.remove("hidden");
      const board = getActiveBoard();
      if (!board) return;

      if (openBoardBtn) openBoardBtn.dataset.url = board.boardUrl;
      metaEl.innerHTML = `<span><strong>📌 ${escapeHtml(board.name)}</strong> · pinterest.com/${escapeHtml(data.username)}/${escapeHtml(board.id)}</span><span>精选展示 ${board.pins.length} / 共 ${board.totalCount} 张</span>`;

      masonryEl.innerHTML = "";
      board.pins.forEach((pin, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pin-card";
        btn.style.setProperty("--pin-bg", pin.color || "#ffe6f2");
        btn.title = "点击查看大图";
        btn.innerHTML = `<img src="${escapeHtml(pin.thumb)}" alt="Pinterest pin ${idx + 1}" loading="${idx < 12 ? "eager" : "lazy"}" referrerpolicy="no-referrer" />`;
        btn.addEventListener("click", () => {
          lbIdx = idx;
          playUiTone("click");
          showLightbox();
        });
        masonryEl.appendChild(btn);
      });
    }

    function showLightbox() {
      const board = getActiveBoard();
      if (!board || !board.pins.length) return;
      lbIdx = ((lbIdx % board.pins.length) + board.pins.length) % board.pins.length;
      const pin = board.pins[lbIdx];
      pinView.classList.add("hidden");
      studioView.classList.add("hidden");
      lbView.classList.remove("hidden");
      $("#inspoLbImg").src = pin.full || pin.thumb;
      $("#inspoLbOpenPin").dataset.url = pin.pinUrl || board.boardUrl;
    }

    $$("#inspoBoardTabs .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.inspoTab;
        $$("#inspoBoardTabs .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        playUiTone("click");
        renderBoard();
      });
    });

    openBoardBtn?.addEventListener("click", () => {
      openExternal(openBoardBtn.dataset.url || data.profileUrl);
    });

    $("#inspoLbBack")?.addEventListener("click", () => {
      playUiTone("click");
      renderBoard();
    });
    $("#inspoLbPrev")?.addEventListener("click", () => {
      lbIdx -= 1;
      playUiTone("click");
      showLightbox();
    });
    $("#inspoLbNext")?.addEventListener("click", () => {
      lbIdx += 1;
      playUiTone("click");
      showLightbox();
    });
    $("#inspoLbOpenPin")?.addEventListener("click", (e) => {
      openExternal(e.currentTarget.dataset.url || data.profileUrl);
    });

    renderBoard();
  }

  function initMailAndMisc() {
    // Mail form
    $("#mailForm").addEventListener("submit", (e) => {
      e.preventDefault();
      playUiTone("sparkle");
      const sender = $("#mailSender").value.trim();
      $("#mailStatus").textContent = `✓ Sent from ${sender}! Sheyla's cat received it ♡`;
      showToast("✈ Pink AirMail delivered to Sheyla!");
      $("#mailBody").value = "";
    });

    // Trash empty button
    let trashEmptied = false;
    $("#emptyTrashBtn").addEventListener("click", () => {
      trashEmptied = !trashEmptied;
      const list = $("#trashList");
      if (trashEmptied) {
        list.innerHTML = `<li><span>✨</span><code>All bugs vanished! Desktop is sparkling clean ♡</code><em>0 KB</em></li>`;
        $("#emptyTrashBtn").textContent = "Restore Bugs 🐛";
        playUiTone("sparkle");
        showToast("🗑 Trash emptied! Feeling fresh ✨");
      } else {
        list.innerHTML = `
          <li><span>📄</span><code>final_final_really_final_v9.html</code><em>42 KB</em></li>
          <li><span>💥</span><code>why_is_z_index_99999_not_working.txt</code><em>11 KB</em></li>
          <li><span>☕</span><code>sleep_before_midnight_plan.pdf</code><em>0 KB</em></li>
          <li><span>🎀</span><code>unused_glitter_cursor_2004.cur</code><em>18 KB</em></li>
        `;
        $("#emptyTrashBtn").textContent = "Empty Trash ✨";
        playUiTone("oops");
      }
    });

    // Color swatches & copy buttons
    $$(".swatch-btn[data-hex]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        copyText(btn.dataset.hex);
        spawnSparkles(e.clientX, e.clientY, 6);
        showToast(`🎨 Copied swatch ${btn.dataset.hex} ♡`);
      });
    });

    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy);
        showToast(`📋 Copied "${btn.dataset.copy}" ♡`);
      });
    });
  }

  function copyText(text) {
    playUiTone("click");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  /* ========================================================================
     6B. MY BLOG READER (30 Posts Synced from github.com/zcy530)
     ======================================================================== */
  function initBlogReader() {
    const manifest = window.SHEYLA_BLOG_MANIFEST;
    const sidebarEl = $("#blogSidebar");
    const readerEl = $("#blogReader");
    const filtersEl = $("#blogCatFilters");
    const searchEl = $("#blogSearchInput");
    const countEl = $("#blogCount");
    if (!manifest || !sidebarEl || !readerEl) return;

    const postCache = new Map();
    const pendingLoads = new Map();

    window.__registerSheylaBlogPost = (slug, data) => {
      postCache.set(slug, data);
      const resolver = pendingLoads.get(slug);
      if (resolver) {
        pendingLoads.delete(slug);
        resolver(data);
      }
    };

    function loadBlogPost(slug) {
      if (postCache.has(slug)) return Promise.resolve(postCache.get(slug));
      return new Promise((resolve, reject) => {
        pendingLoads.set(slug, resolve);
        const s = document.createElement("script");
        s.src = `blog/articles/${encodeURIComponent(slug)}.js`;
        s.async = true;
        s.onerror = () => {
          pendingLoads.delete(slug);
          reject(new Error(`Failed to load ${slug}`));
        };
        document.body.appendChild(s);
      });
    }

    let activeCat = "all";
    let searchQuery = "";
    let activeSlug = manifest.posts[0] ? manifest.posts[0].slug : null;
    let hasRenderedInitial = false;

    const catEmojiMap = new Map(manifest.categories.map((c) => [c.name, c.emoji]));
    const catZhMap = new Map(manifest.categories.map((c) => [c.name, c.zh]));

    function renderCatFilters() {
      filtersEl.innerHTML = "";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = `filter-pill${activeCat === "all" ? " active" : ""}`;
      allBtn.textContent = `All (${manifest.totalPosts})`;
      allBtn.addEventListener("click", () => {
        activeCat = "all";
        playUiTone("click");
        renderCatFilters();
        renderSidebar();
      });
      filtersEl.appendChild(allBtn);

      manifest.categories.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-pill${activeCat === c.name ? " active" : ""}`;
        const shortName = c.name
          .replace("Computer Science", "CS")
          .replace("Video Develop", "Video")
          .replace("Backend Develop", "Backend")
          .replace("Frontend Develop", "Frontend");
        btn.textContent = `${c.emoji} ${shortName}`;
        btn.title = `${c.name} · ${c.zh} (${c.count})`;
        btn.addEventListener("click", () => {
          activeCat = c.name;
          playUiTone("click");
          renderCatFilters();
          renderSidebar();
        });
        filtersEl.appendChild(btn);
      });
    }

    function getFilteredPosts() {
      const q = searchQuery.trim().toLowerCase();
      return manifest.posts.filter((p) => {
        if (activeCat !== "all" && p.category !== activeCat) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.excerpt && p.excerpt.toLowerCase().includes(q))
        );
      });
    }

    function renderSidebar() {
      const list = getFilteredPosts();
      countEl.textContent = `${list.length} / ${manifest.totalPosts} posts`;
      sidebarEl.innerHTML = "";

      if (!list.length) {
        sidebarEl.innerHTML = `<div class="blog-loading">没有匹配的文章，换个关键词试试 ♡</div>`;
        return;
      }

      // Group posts by category preserving manifest order
      const groups = new Map();
      list.forEach((p) => {
        if (!groups.has(p.category)) groups.set(p.category, []);
        groups.get(p.category).push(p);
      });

      groups.forEach((items, catName) => {
        const groupEl = document.createElement("div");
        groupEl.className = "blog-cat-group";
        const emoji = catEmojiMap.get(catName) || "📄";
        const zh = catZhMap.get(catName) || "";
        groupEl.innerHTML = `<div class="blog-cat-head"><span>${emoji} ${escapeHtml(catName)}</span><span>${zh}</span></div>`;

        items.forEach((p) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `blog-post-btn${p.slug === activeSlug ? " active" : ""}`;
          btn.dataset.slug = p.slug;
          btn.title = `${p.title} (${p.readMin} min read)`;
          btn.innerHTML = `<span class="bp-title">${escapeHtml(p.title)}</span><span class="bp-min">${p.readMin}m</span>`;
          btn.addEventListener("click", () => openBlogPost(p.slug, true));
          groupEl.appendChild(btn);
        });
        sidebarEl.appendChild(groupEl);
      });
    }

    async function openBlogPost(slug, playSound = false) {
      if (!slug) return;
      activeSlug = slug;
      hasRenderedInitial = true;
      if (playSound) playUiTone("click");
      $$(".blog-post-btn", sidebarEl).forEach((b) => b.classList.toggle("active", b.dataset.slug === slug));

      readerEl.innerHTML = `<div class="blog-loading">Loading article… ✨</div>`;
      readerEl.scrollTop = 0;

      try {
        const post = await loadBlogPost(slug);
        if (activeSlug !== slug) return;

        const emoji = catEmojiMap.get(post.category) || "📄";
        const allIdx = manifest.posts.findIndex((p) => p.slug === slug);
        const prevPost = allIdx > 0 ? manifest.posts[allIdx - 1] : null;
        const nextPost = allIdx >= 0 && allIdx < manifest.posts.length - 1 ? manifest.posts[allIdx + 1] : null;

        const tocHtml = post.toc && post.toc.length > 1
          ? `<div class="blog-toc">
               <div class="blog-toc-title">✦ 目录快速跳转 (${post.toc.length})</div>
               <div class="blog-toc-pills">
                 ${post.toc.slice(0, 28).map((h) => `<button type="button" class="toc-pill" data-jump="${h.id}">${escapeHtml(h.text)}</button>`).join("")}
               </div>
             </div>`
          : "";

        readerEl.innerHTML = `
          <header class="blog-article-header">
            <div class="blog-header-top">
              <span class="pink-chip">${emoji} ${escapeHtml(post.category)}</span>
              <a class="blog-orig-link" href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer">↗ 原站阅读 zcy530.github.io</a>
            </div>
            <h1>${escapeHtml(post.title)}</h1>
            <div class="blog-meta-row">
              <span>📅 更新：${escapeHtml(post.lastmod)}</span>
              <span>✍️ 约 ${post.wordCount.toLocaleString()} 字/词</span>
              <span>⏱ 预计阅读 ${post.readMin} 分钟</span>
            </div>
          </header>
          ${tocHtml}
          <div class="blog-prose">${post.html}</div>
          <footer class="blog-nav-footer">
            <div>${prevPost ? `<button type="button" class="aqua-btn aqua-btn-sm" id="blogPrevBtn">← ${escapeHtml(prevPost.title)}</button>` : ""}</div>
            <button type="button" class="aqua-btn aqua-btn-sm" id="blogTopBtn">↑ Top</button>
            <div>${nextPost ? `<button type="button" class="aqua-btn aqua-btn-primary aqua-btn-sm" id="blogNextBtn">${escapeHtml(nextPost.title)} →</button>` : ""}</div>
          </footer>
        `;

        // Bind TOC jump clicks
        $$(".toc-pill[data-jump]", readerEl).forEach((btn) => {
          btn.addEventListener("click", () => {
            const target = readerEl.querySelector(`#${CSS.escape(btn.dataset.jump)}`);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });

        // Bind Code Copy buttons
        $$(".md-copy-code", readerEl).forEach((btn) => {
          btn.addEventListener("click", () => {
            const code = btn.closest(".md-code-block")?.querySelector("pre code")?.textContent || "";
            copyText(code);
            btn.textContent = "Copied ♡";
            showToast("📋 Code snippet copied ♡");
            setTimeout(() => { btn.textContent = "Copy"; }, 1400);
          });
        });

        // Bind Footer nav
        const prevBtn = $("#blogPrevBtn", readerEl);
        if (prevBtn && prevPost) prevBtn.addEventListener("click", () => openBlogPost(prevPost.slug, true));
        const nextBtn = $("#blogNextBtn", readerEl);
        if (nextBtn && nextPost) nextBtn.addEventListener("click", () => openBlogPost(nextPost.slug, true));
        const topBtn = $("#blogTopBtn", readerEl);
        if (topBtn) topBtn.addEventListener("click", () => readerEl.scrollTo({ top: 0, behavior: "smooth" }));
      } catch (err) {
        readerEl.innerHTML = `<div class="blog-loading">加载文章失败：${escapeHtml(String(err.message || err))}</div>`;
      }
    }

    searchEl.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderSidebar();
    });

    renderCatFilters();
    renderSidebar();

    window.__ensureBlogLoaded = () => {
      if (!hasRenderedInitial && activeSlug) {
        openBlogPost(activeSlug, false);
      }
    };
  }

  /* ========================================================================
     7. MENU BAR, CLOCK, LANGUAGE, WALLPAPER THEMES & DESKTOP ICONS
     ======================================================================== */
  function closeAllMenus() {
    $$(".menu-dropdown.open").forEach((m) => m.classList.remove("open"));
    $$(".menu-btn[aria-expanded='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
  }

  function applyLanguage(lang) {
    currentLang = lang;
    $$("[data-i18n-en]").forEach((el) => {
      const label = el.querySelector(".icon-label") || el;
      label.textContent = lang === "zh" ? el.dataset.i18nZh : el.dataset.i18nEn;
    });
    $("#langToggleBtn").textContent = lang === "zh" ? "中文" : "EN / 中";
    if (dressUpCtrl && typeof dressUpCtrl.refreshLang === "function") {
      dressUpCtrl.refreshLang();
    }
  }

  function updateClock() {
    const el = $("#menuClock");
    if (!el) return;
    if (wish1111Mode) {
      el.textContent = "Mon 11:11 AM";
      el.classList.add("wish-mode");
    } else {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      el.textContent = `${days[now.getDay()]} ${h}:${m} ${ampm}`;
      el.classList.remove("wish-mode");
    }
  }

  function initMenuAndDesktop() {
    // Menu bar dropdown toggles
    $$(".menu-btn[data-menu]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const menu = $(`#menu-${btn.dataset.menu}`);
        const isOpen = menu.classList.contains("open");
        closeAllMenus();
        if (!isOpen) {
          menu.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          playUiTone("click");
        }
      });
    });

    document.addEventListener("click", () => closeAllMenus());

    // Dropdown actions
    $$(".dropdown-item[data-action]").forEach((item) => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const act = item.dataset.action;
        closeAllMenus();
        if (act.startsWith("open:")) {
          openWindow(act.slice(5));
        } else if (act === "reset-layout") {
          resetDesktopLayout();
        } else if (act === "minimize-all") {
          $$(".aqua-window:not(.hidden)").forEach((w) => minimizeWindow(w.dataset.win));
        } else if (act === "close-active" && activeWinId) {
          closeWindow(activeWinId);
        } else if (act === "copy-url") {
          copyText(window.location.href);
          showToast("🔗 Site link copied ♡");
        } else if (act === "copy-email") {
          copyText("hello@sheyla.ai");
          showToast("💌 Copied hello@sheyla.ai");
        } else if (act === "toggle-sparkles") {
          sparklesEnabled = !sparklesEnabled;
          $("#menuSparklesToggle").textContent = `${sparklesEnabled ? "✓ " : "  "}Click Sparkles`;
          showToast(`✨ Click sparkles ${sparklesEnabled ? "ON" : "OFF"}`);
        } else if (act === "toggle-lang") {
          applyLanguage(currentLang === "en" ? "zh" : "en");
        } else if (act === "wish-1111") {
          wish1111Mode = true;
          updateClock();
          playUiTone("sparkle");
          spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 16);
          showToast("✨ 11:11 Wish Mode active! May all your vibe-coding builds pass ♡");
        } else if (act === "show-tips") {
          showToast("💡 拖拽任意粉色标题栏可移动窗口 · Secret Stuff 密码是 1111 ♡");
        }
      });
    });

    // Wallpaper switcher
    $$(".theme-opt[data-theme]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const theme = btn.dataset.theme;
        document.body.className = `theme-${theme}`;
        $$(".theme-opt").forEach((o) => {
          o.classList.remove("active");
          o.textContent = o.textContent.replace(/^✓\s*/, "");
        });
        btn.classList.add("active");
        btn.textContent = `✓ ${btn.textContent}`;
        playUiTone("sparkle");
        closeAllMenus();
      });
    });

    // Top-right status buttons
    $("#langToggleBtn").addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
      playUiTone("click");
    });

    $("#soundToggleBtn").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      $("#soundToggleBtn").classList.toggle("muted", !soundEnabled);
      $("#soundToggleBtn").title = `UI Sound Effects: ${soundEnabled ? "ON" : "OFF"}`;
      showToast(soundEnabled ? "🔊 Cute UI Sounds: ON" : "🔇 UI Sounds: Muted");
    });

    $("#menuClock").addEventListener("click", (e) => {
      wish1111Mode = !wish1111Mode;
      updateClock();
      playUiTone("sparkle");
      spawnSparkles(e.clientX, e.clientY, 8);
      showToast(wish1111Mode ? "✨ Switched to iconic 11:11 AM Wish Mode!" : "🕒 Showing live local time");
    });

    updateClock();
    setInterval(updateClock, 15000);

    // Desktop icons & Dock icons & inline [data-open] buttons
    $$(".desktop-icon[data-open]").forEach((icon) => {
      icon.addEventListener("click", (e) => {
        $$(".desktop-icon.selected").forEach((i) => i.classList.remove("selected"));
        icon.classList.add("selected");
        spawnSparkles(e.clientX, e.clientY, 5);
        openWindow(icon.dataset.open);
      });
    });

    $$(".dock-item[data-open], button[data-open]:not(.desktop-icon)").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = btn.dataset.open;
        const win = $(`#win-${id}`);
        if (btn.classList.contains("dock-item") && win && !win.classList.contains("hidden") && !win.classList.contains("minimized") && activeWinId === id) {
          minimizeWindow(id);
        } else {
          spawnSparkles(e.clientX, e.clientY, 5);
          openWindow(id);
        }
      });
    });

    // Clear icon selection when clicking empty wallpaper
    $("#desktop").addEventListener("click", (e) => {
      if (e.target === $("#desktop")) {
        $$(".desktop-icon.selected").forEach((i) => i.classList.remove("selected"));
      }
    });

    // Escape closes active secondary app window
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeWinId && !["character", "cdplayer", "notepad"].includes(activeWinId)) {
        closeWindow(activeWinId);
      }
    });
  }

  /* ========================================================================
     8. BOOTSTRAP
     ======================================================================== */
  initWindowDragging();
  initWindowResizing();
  initCharacterPicker();
  initCDPlayer();
  initProjects();
  initBlogReader();
  initNotepad();
  initCalendarTodo();
  initSecretFolder();
  initLocalAiChat();
  initPhotoBooth();
  initLife4CutsCamera();
  initEdgeBrowser();
  initPinterestInspo();
  initMailAndMisc();
  initMenuAndDesktop();
  syncDockDots();
})();
