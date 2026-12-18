(() => {
  "use strict";

  /* ========================================================================
     1. DATA — Sheyla's 6 Character Modes, Real Projects, Tracks & Polaroids
     ======================================================================== */
  const CHARACTERS = [
    {
      id: "wave",
      badge: "MODE 01 · WELCOME",
      nameEn: "Sheyla · Say Hi!",
      nameZh: "Sheyla · 欢迎来玩！",
      tagEn: "AI Creator & Vibe Coder",
      tagZh: "AI 创作者 · Vibe Coder",
      descEn: "Welcome to my pink macOS world! Click portraits on the left or hit Select to meet me ♡",
      descZh: "欢迎来到我的粉红苹果桌！点击左侧切换状态，点 Select 查看「关于我」♡",
      thumb: "assets/thumb-wave.png",
      f1: "assets/char-wave-1.png",
      f2: "assets/char-wave-2.png",
      targetWin: "about"
    },
    {
      id: "typing",
      badge: "MODE 02 · VIBE CODING",
      nameEn: "Sheyla · Coding Mode",
      nameZh: "Sheyla · 敲代码模式",
      tagEn: "Shipping Cute Apps",
      tagZh: "正在手搓小游戏",
      descEn: "Building browser 3D rooms, typing games, nail salon mini-apps & Obsidian plugins with AI.",
      descZh: "用 AI 做解压打字网站、NewJeans 音乐游戏、3D 房间与 Obsidian 冰蓝插件！",
      thumb: "assets/thumb-typing.png",
      f1: "assets/char-typing-1.png",
      f2: "assets/char-typing-2.png",
      targetWin: "projects"
    },
    {
      id: "coffee",
      badge: "MODE 03 · LATTE BREAK",
      nameEn: "Sheyla · Iced Latte",
      nameZh: "Sheyla · 冰拿铁续命",
      tagEn: "Powered by Caffeine",
      tagZh: "灵感补给中",
      descEn: "Sipping iced oat latte while checking off today's creative todo list with my cool cat.",
      descZh: "一边喝冰燕麦拿铁、一边和墨镜小猫勾掉今天的创作待办清单 ☕",
      thumb: "assets/thumb-coffee.png",
      f1: "assets/char-coffee-1.png",
      f2: "assets/char-coffee-2.png",
      targetWin: "plan"
    },
    {
      id: "eureka",
      badge: "MODE 04 · IDEA SPARK",
      nameEn: "Sheyla · Idea Spark!",
      nameZh: "Sheyla · 灵感闪现！",
      tagEn: "Y2K Aesthetic Lab",
      tagZh: "千禧美学实验室",
      descEn: "Collecting glossy pink Aqua UI, flip phones, pixel charms & Pinterest collage inspiration.",
      descZh: "把复古翻盖手机、像素星星与玻璃糖果质感做成看得见摸得着的网页美学 ✨",
      thumb: "assets/thumb-eureka.png",
      f1: "assets/char-eureka-1.png",
      f2: "assets/char-eureka-2.png",
      targetWin: "inspo"
    },
    {
      id: "think",
      badge: "MODE 05 · TECH BLOG",
      nameEn: "Sheyla · Tech Blog",
      nameZh: "Sheyla · 技术博客",
      tagEn: "31 Notes from GitHub",
      tagZh: "已同步 31 篇博客",
      descEn: "31 engineering notes synced from zcy530.github.io — Video, Android, CS, Java, Python & Web!",
      descZh: "同步自 zcy530.github.io 的 31 篇技术博客：音视频、计算机基础、编程语言与前后端 🔍",
      thumb: "assets/thumb-think.png",
      f1: "assets/char-think-1.png",
      f2: "assets/char-think-2.png",
      targetWin: "blog"
    },
    {
      id: "point",
      badge: "MODE 06 · TOUR GUIDE",
      nameEn: "Sheyla · Connect!",
      nameZh: "Sheyla · 来找我玩",
      tagEn: "Links & Socials",
      tagZh: "全平台传送门",
      descEn: "Find me on Xiaohongshu, GitHub & Pinterest — or leave a cute sticker note in Guestbook!",
      descZh: "小红书、GitHub、Pinterest 传送门都在这里，也欢迎去 Dock 留言板贴小纸条 💌",
      thumb: "assets/thumb-point.png",
      f1: "assets/char-point-1.png",
      f2: "assets/char-point-2.png",
      targetWin: "internet"
    }
  ];

  const PROJECTS = [
    {
      id: "pink-macos",
      cat: "tool",
      emoji: "🎀",
      title: "Sheyla Pink macOS 个人主页",
      subtitle: "千禧粉红 Aqua 桌面风格个人网站（本站）",
      tags: ["Y2K", "Aqua UI", "Homepage"],
      desc: "就是你正在逛的这个粉红苹果桌面！支持可拖拽多窗口、6 姿态动画角色选择器、Web Audio 合成器 CD Player、31 篇 GitHub 博客阅读器与秘密基地彩蛋。",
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
      title: "Baby Girl",
      artist: "Sheyla Y2K Mix",
      cover: "Baby<br/>Girl",
      bpm: 104,
      duration: 148,
      // Warm nostalgic maj7 Y2K progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
      chords: [
        [349.23, 440.00, 523.25, 659.25],
        [329.63, 392.00, 493.88, 587.33],
        [293.66, 349.23, 440.00, 523.25],
        [261.63, 329.63, 392.00, 493.88]
      ],
      melody: [659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 587.33]
    },
    {
      title: "Pink Aqua Dreams",
      artist: "Macintosh 2003",
      cover: "Aqua<br/>Dream",
      bpm: 96,
      duration: 164,
      chords: [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [349.23, 440.00, 523.25, 659.25],
        [392.00, 493.88, 587.33, 698.46]
      ],
      melody: [523.25, 659.25, 783.99, 987.77, 880.00, 783.99, 659.25, 523.25]
    },
    {
      title: "11:11 Midnight Code",
      artist: "Vibe Coding Radio",
      cover: "11:11<br/>Code",
      bpm: 92,
      duration: 182,
      chords: [
        [293.66, 349.23, 440.00, 523.25],
        [392.00, 493.88, 587.33, 659.25],
        [329.63, 392.00, 493.88, 587.33],
        [220.00, 261.63, 329.63, 440.00]
      ],
      melody: [587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.00, 523.25]
    },
    {
      title: "Strawberry Lo-Fi",
      artist: "Cool Cat FM",
      cover: "Berry<br/>Lo-Fi",
      bpm: 88,
      duration: 155,
      chords: [
        [311.13, 392.00, 466.16, 587.33],
        [261.63, 311.13, 392.00, 466.16],
        [349.23, 415.30, 523.25, 622.25],
        [349.23, 466.16, 587.33, 698.46]
      ],
      melody: [622.25, 698.46, 783.99, 698.46, 622.25, 587.33, 466.16, 587.33]
    }
  ];

  const POLAROIDS = [
    { src: "assets/profile.jpg", caption: "me & my white cat ♡", date: "2026.11.11" },
    { src: "assets/phone-pink.png", caption: "my pink y2k flip phone 🎀", date: "2026.11.28" },
    { src: "assets/character-sheet.jpg", caption: "sheyla ip character sheet ✦", date: "2026.12.13" },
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
  let selectedCharIdx = 0;
  let spriteFrame = 1;
  let cancelGagTimer = null;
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
     4. HERO WINDOW — Pick your character! (6 Modes + Live 2-Frame Sprite)
     ======================================================================== */
  function renderCharSidebar() {
    const list = $("#charThumbList");
    if (!list) return;
    list.innerHTML = "";
    CHARACTERS.forEach((c, idx) => {
      const btn = document.createElement("button");
      btn.className = `char-thumb${idx === selectedCharIdx ? " selected" : ""}`;
      btn.type = "button";
      btn.role = "option";
      btn.setAttribute("aria-selected", String(idx === selectedCharIdx));
      btn.title = currentLang === "zh" ? c.nameZh : c.nameEn;
      btn.innerHTML = `<img src="${c.thumb}" alt="${c.nameEn}" loading="eager" />`;
      btn.addEventListener("click", () => selectCharacter(idx, true));
      list.appendChild(btn);
    });
  }

  function updateCharDisplay(animate = false) {
    const c = CHARACTERS[selectedCharIdx];
    const sprite = $("#charSprite");
    $("#charBadge").textContent = c.badge;
    $("#charName").textContent = currentLang === "zh" ? c.nameZh : c.nameEn;
    $("#charTag").textContent = currentLang === "zh" ? c.tagZh : c.tagEn;
    $("#charDesc").textContent = currentLang === "zh" ? c.descZh : c.descEn;

    if (animate && sprite) {
      sprite.classList.add("switching");
      setTimeout(() => {
        sprite.src = spriteFrame === 1 ? c.f1 : c.f2;
        sprite.classList.remove("switching");
      }, 110);
    } else if (sprite) {
      sprite.src = spriteFrame === 1 ? c.f1 : c.f2;
    }

    $$(".char-thumb").forEach((el, idx) => {
      el.classList.toggle("selected", idx === selectedCharIdx);
      el.setAttribute("aria-selected", String(idx === selectedCharIdx));
    });
  }

  function selectCharacter(idx, userTriggered = false) {
    clearTimeout(cancelGagTimer);
    cancelGagTimer = null;
    selectedCharIdx = (idx + CHARACTERS.length) % CHARACTERS.length;
    updateCharDisplay(userTriggered);
    if (userTriggered) playUiTone("click");
  }

  function initCharacterPicker() {
    renderCharSidebar();
    updateCharDisplay(false);

    // 2-frame charming sprite idle loop (waving / typing / blinking!)
    setInterval(() => {
      spriteFrame = spriteFrame === 1 ? 2 : 1;
      if (!cancelGagTimer) {
        const c = CHARACTERS[selectedCharIdx];
        const sprite = $("#charSprite");
        if (sprite && !sprite.classList.contains("switching")) {
          sprite.src = spriteFrame === 1 ? c.f1 : c.f2;
        }
      }
      const trashSprite = $("#trashSprite");
      if (trashSprite) {
        trashSprite.src = spriteFrame === 1 ? "assets/char-oops-1.png" : "assets/char-oops-2.png";
      }
    }, 540);

    $("#btnCharBack").addEventListener("click", () => {
      selectCharacter(selectedCharIdx - 1, true);
    });

    $("#btnCharSelect").addEventListener("click", (e) => {
      const c = CHARACTERS[selectedCharIdx];
      playUiTone("sparkle");
      spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);
      const label = currentLang === "zh" ? c.nameZh : c.nameEn;
      showToast(`✨ ${label} selected! Opening window...`);
      setTimeout(() => openWindow(c.targetWin), 180);
    });

    $("#btnCharCancel").addEventListener("click", () => {
      playUiTone("oops");
      const sprite = $("#charSprite");
      if (sprite) {
        sprite.src = "assets/char-oops-1.png";
      }
      showToast("Wait—don't cancel Sheyla! 🥺 Pick a mode instead ♡");
      clearTimeout(cancelGagTimer);
      cancelGagTimer = setTimeout(() => {
        cancelGagTimer = null;
        updateCharDisplay(true);
      }, 1700);
    });
  }

  /* ========================================================================
     5. REAL WEB AUDIO Y2K SYNTHESIZER — CD Player
     ======================================================================== */
  let currentTrackIdx = 0;
  let isPlaying = false;
  let trackElapsed = 42;
  let synthTimer = null;
  let progressTimer = null;
  let stepIndex = 0;
  let masterVol = 0.65;

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderTrackUI() {
    const t = TRACKS[currentTrackIdx];
    $("#cdTrackTitle").textContent = t.title;
    $("#cdTrackArtist").textContent = t.artist;
    $("#cdArtLabel").innerHTML = t.cover;
    $("#cdProgress").value = String(Math.round((trackElapsed / t.duration) * 100));
    $("#cdTime").textContent = formatTime(trackElapsed);
    $("#cdPlay").textContent = isPlaying ? "⏸" : "▶";
    $("#cdArt").classList.toggle("playing", isPlaying);
  }

  function playSynthStep() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = TRACKS[currentTrackIdx];
    const now = ctx.currentTime;
    const vol = Math.max(0.01, masterVol * 0.14);

    // Every 4th eighth-note, strum a warm pastel Rhodes chord
    if (stepIndex % 4 === 0) {
      const chordIdx = Math.floor(stepIndex / 4) % t.chords.length;
      const notes = t.chords[chordIdx];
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

    // Sparkly Y2K music-box bell note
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

    // Soft lo-fi heartbeat pulse on beat 1 & 3
    if (stepIndex % 4 === 0) {
      const kick = ctx.createOscillator();
      const kg = ctx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(125, now);
      kick.frequency.exponentialRampToValueAtTime(48, now + 0.11);
      kg.gain.setValueAtTime(vol * 0.75, now);
      kg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      kick.connect(kg);
      kg.connect(ctx.destination);
      kick.start(now);
      kick.stop(now + 0.14);
    }

    stepIndex += 1;
  }

  function startMusic() {
    stopMusic(false);
    isPlaying = true;
    const t = TRACKS[currentTrackIdx];
    const stepMs = Math.round((60 / t.bpm / 2) * 1000);
    playSynthStep();
    synthTimer = setInterval(playSynthStep, stepMs);
    progressTimer = setInterval(() => {
      trackElapsed += 1;
      if (trackElapsed >= TRACKS[currentTrackIdx].duration) {
        switchTrack(1, true);
        return;
      }
      renderTrackUI();
    }, 1000);
    renderTrackUI();
  }

  function stopMusic(updateUI = true) {
    isPlaying = false;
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
    if (keepPlaying) {
      startMusic();
    } else {
      renderTrackUI();
    }
    showToast(`♪ Now loaded: ${TRACKS[currentTrackIdx].title}`);
  }

  function initCDPlayer() {
    renderTrackUI();
    $("#cdPlay").addEventListener("click", () => {
      if (isPlaying) {
        stopMusic(true);
      } else {
        startMusic();
        showToast(`♪ Playing "${TRACKS[currentTrackIdx].title}" (Web Audio Synth)`);
      }
    });
    $("#cdPrev").addEventListener("click", () => switchTrack(-1));
    $("#cdNext").addEventListener("click", () => switchTrack(1));
    $("#cdArt").addEventListener("click", () => {
      $("#cdPlay").click();
    });
    $("#cdProgress").addEventListener("input", (e) => {
      const pct = Number(e.target.value) / 100;
      trackElapsed = Math.round(pct * TRACKS[currentTrackIdx].duration);
      $("#cdTime").textContent = formatTime(trackElapsed);
    });
    $("#cdVolume").addEventListener("input", (e) => {
      masterVol = Number(e.target.value) / 100;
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

  function initDailyPlan() {
    const defaults = [
      { text: "打磨粉红 macOS 个人主页的光泽质感 🎀", done: true },
      { text: "喝一杯完美的冰燕麦拿铁 ☕", done: true },
      { text: "和墨镜小白猫拍一张新的宝丽来", done: false },
      { text: "构思下一期 Vibe Coding 创意小游戏", done: false }
    ];
    let tasks = defaults;
    try {
      const raw = localStorage.getItem("sheyla_pink_tasks");
      if (raw) tasks = JSON.parse(raw);
    } catch (_) {}

    let coffees = Number(localStorage.getItem("sheyla_pink_coffees") || 1);
    $("#coffeeCount").textContent = String(coffees);

    function saveAndRender() {
      localStorage.setItem("sheyla_pink_tasks", JSON.stringify(tasks));
      const box = $("#dailyChecklist");
      box.innerHTML = "";
      tasks.forEach((t, idx) => {
        const label = document.createElement("label");
        label.className = `check-item${t.done ? " done" : ""}`;
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = t.done;
        cb.addEventListener("change", () => {
          tasks[idx].done = cb.checked;
          playUiTone(cb.checked ? "sparkle" : "click");
          saveAndRender();
        });
        const span = document.createElement("span");
        span.textContent = t.text;
        label.append(cb, span);
        box.appendChild(label);
      });
    }

    saveAndRender();

    $("#addTaskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#newTaskInput").value.trim();
      if (!val) return;
      tasks.push({ text: val, done: false });
      $("#newTaskInput").value = "";
      playUiTone("open");
      saveAndRender();
    });

    $("#coffeeCounterBtn").addEventListener("click", (e) => {
      coffees += 1;
      localStorage.setItem("sheyla_pink_coffees", String(coffees));
      $("#coffeeCount").textContent = String(coffees);
      playUiTone("sparkle");
      spawnSparkles(e.clientX, e.clientY, 6);
      showToast(`☕ Iced Latte #${coffees} unlocked! Energy +100`);
    });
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

  function initGuestbook() {
    const defaults = [
      { name: "Cool Cat 🕶️", sticker: "🐱", msg: "喵！欢迎来到 Sheyla 的粉红苹果桌面，记得听一下 CD Player！", time: "11:11 AM" },
      { name: "Y2K Dreamer", sticker: "🎀", msg: "这个 Aqua 粉红玻璃质感太戳中千禧 DNA 了！！", time: "11:18 AM" },
      { name: "Vibe Coder", sticker: "✨", msg: "打字学英语和 3D 摩尔庄园都超好玩，催更新作～", time: "12:05 PM" }
    ];
    let entries = defaults;
    try {
      const raw = localStorage.getItem("sheyla_pink_guestbook");
      if (raw) entries = JSON.parse(raw);
    } catch (_) {}

    function render() {
      const feed = $("#guestbookFeed");
      feed.innerHTML = "";
      entries.forEach((item) => {
        const div = document.createElement("div");
        div.className = "gb-bubble";
        div.innerHTML = `
          <div class="gb-bubble-head"><strong>${item.sticker} ${escapeHtml(item.name)}</strong><span>${item.time}</span></div>
          <p>${escapeHtml(item.msg)}</p>
        `;
        feed.appendChild(div);
      });
      feed.scrollTop = feed.scrollHeight;
    }

    render();

    $("#guestbookForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#gbName").value.trim();
      const msg = $("#gbMsg").value.trim();
      const sticker = $("#gbSticker").value;
      if (!name || !msg) return;
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      entries.push({ name, sticker, msg, time });
      localStorage.setItem("sheyla_pink_guestbook", JSON.stringify(entries));
      $("#gbMsg").value = "";
      playUiTone("sparkle");
      render();
      showToast("💌 你的小纸条已经贴进留言板啦！");
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function initPhotoBooth() {
    let idx = 0;
    function showPolaroid(flash = false) {
      const p = POLAROIDS[idx];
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
    showPolaroid(false);

    $("#polaroidPrev").addEventListener("click", () => {
      idx = (idx - 1 + POLAROIDS.length) % POLAROIDS.length;
      playUiTone("click");
      showPolaroid(false);
    });
    $("#polaroidNext").addEventListener("click", () => {
      idx = (idx + 1) % POLAROIDS.length;
      playUiTone("click");
      showPolaroid(false);
    });
    $("#polaroidSnap").addEventListener("click", (e) => {
      idx = (idx + 1) % POLAROIDS.length;
      playUiTone("sparkle");
      spawnSparkles(e.clientX, e.clientY, 10);
      showPolaroid(true);
      showToast("📸 Click! Cute Polaroid developed ♡");
    });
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
     6B. MY BLOG READER (31 Posts Synced from github.com/zcy530)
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
    updateCharDisplay(false);
    renderCharSidebar();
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
  initDailyPlan();
  initSecretFolder();
  initGuestbook();
  initPhotoBooth();
  initMailAndMisc();
  initMenuAndDesktop();
  syncDockDots();
})();
