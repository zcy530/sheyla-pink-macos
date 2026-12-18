(() => {
  "use strict";

  /* ========================================================================
     SHEYLA Y2K DRESS-UP STUDIO — 100% Original Hand-Drawn IP Art Engine
     Uses real 2026-12-19 sync-kfinal dual-frame transparent PNGs with:
     - Surgical Canvas HSL cloth-region recoloring (jacket/jeans/boots ONLY,
       strictly preserving her #DEF3F8 ice-mint hair, Powerpuff eyes & skin!)
     - Real hand-drawn companion/prop overlays (cat-glider, phone-pink, bows,
       Y2K headphones, pixel sparkles) + 5 pastel studio backdrops
     - HiDPI Polaroid PNG export straight into Photo Booth
     ======================================================================== */

  const STORAGE_KEY = "sheyla_pink_dressup_v2";

  const POSES = [
    {
      id: "eureka",
      en: "Peace + Shades",
      zh: "比耶 · 墨镜架头",
      f1: "assets/ip-v2/eureka-1.png",
      f2: "assets/ip-v2/eureka-2.png",
      thumb: "assets/ip-v2/thumb-eureka.png",
      hasCat: false,
      headCx: 0.50,
      headTop: 0.08
    },
    {
      id: "wave",
      en: "Say Hi!",
      zh: "打招呼 · 大圆眼",
      f1: "assets/ip-v2/wave-1.png",
      f2: "assets/ip-v2/wave-2.png",
      thumb: "assets/ip-v2/thumb-wave.png",
      hasCat: false,
      headCx: 0.51,
      headTop: 0.08
    },
    {
      id: "coffee",
      en: "Iced Latte",
      zh: "冰拿铁 · 酷墨镜",
      f1: "assets/ip-v2/coffee-1.png",
      f2: "assets/ip-v2/coffee-2.png",
      thumb: "assets/ip-v2/thumb-coffee.png",
      hasCat: true,
      headCx: 0.48,
      headTop: 0.08
    },
    {
      id: "think",
      en: "Thinking ?",
      zh: "推墨镜 · 思考",
      f1: "assets/ip-v2/think-1.png",
      f2: "assets/ip-v2/think-2.png",
      thumb: "assets/ip-v2/thumb-think.png",
      hasCat: false,
      headCx: 0.47,
      headTop: 0.08
    },
    {
      id: "laptop",
      en: "Vibe Coding",
      zh: "敲代码 · 笔记本",
      f1: "assets/ip-v2/laptop-1.png",
      f2: "assets/ip-v2/laptop-2.png",
      thumb: "assets/ip-v2/thumb-laptop.png",
      hasCat: false,
      headCx: 0.52,
      headTop: 0.08
    },
    {
      id: "point",
      en: "Cool Point",
      zh: "酷炫展示",
      f1: "assets/ip-v2/point-1.png",
      f2: "assets/ip-v2/point-2.png",
      thumb: "assets/ip-v2/thumb-point.png",
      hasCat: false,
      headCx: 0.46,
      headTop: 0.08
    }
  ];

  // Surgical clothing palettes (null = 100% untouched raw original PNG!)
  // jacket: target HSL for dark moto jacket & boots fills
  // jeans:  target HSL for washed haze-blue baggy jeans
  const OUTFITS = [
    {
      id: "classic4c",
      en: "4C Original",
      zh: "4C 原版穿搭",
      swatch: "linear-gradient(135deg, #2E3A4D 50%, #BFD6FA 50%)",
      jacket: null,
      jeans: null
    },
    {
      id: "strawberry",
      en: "Pink Y2K",
      zh: "草莓粉甜酷",
      swatch: "linear-gradient(135deg, #FF8EC7 50%, #FFD6EA 50%)",
      jacket: { h: 334, s: 0.72, lShift: 0.34, lScale: 0.92 },
      jeans: { h: 336, s: 0.68, lShift: 0.11 }
    },
    {
      id: "berryCool",
      en: "Black × Pink",
      zh: "黑莓撞色粉",
      swatch: "linear-gradient(135deg, #2E3A4D 50%, #FF9CD0 50%)",
      jacket: null,
      jeans: { h: 332, s: 0.76, lShift: 0.07 }
    },
    {
      id: "lavender",
      en: "Lilac Pop",
      zh: "香芋奶紫",
      swatch: "linear-gradient(135deg, #A989E8 50%, #FFD4EC 50%)",
      jacket: { h: 266, s: 0.56, lShift: 0.30, lScale: 0.94 },
      jeans: { h: 325, s: 0.60, lShift: 0.10 }
    },
    {
      id: "mintCream",
      en: "Mint Cream",
      zh: "薄荷奶油",
      swatch: "linear-gradient(135deg, #7DCFB8 50%, #F8F3EC 50%)",
      jacket: { h: 164, s: 0.46, lShift: 0.30, lScale: 0.92 },
      jeans: { h: 38, s: 0.28, lShift: 0.16 }
    },
    {
      id: "milkTea",
      en: "Oat Latte",
      zh: "燕麦奶茶",
      swatch: "linear-gradient(135deg, #B58468 50%, #F5E6D6 50%)",
      jacket: { h: 24, s: 0.40, lShift: 0.25, lScale: 0.95 },
      jeans: { h: 33, s: 0.42, lShift: 0.14 }
    }
  ];

  const ACCESSORIES = [
    { id: "cat", icon: "🐱", en: "Cool Cat", zh: "墨镜白猫" },
    { id: "bows", icon: "🎀", en: "Pink Bows", zh: "粉红蝴蝶结" },
    { id: "headphones", icon: "🎧", en: "Headphones", zh: "Y2K 耳机" },
    { id: "phone", icon: "📱", en: "Flip Phone", zh: "粉翻盖机" },
    { id: "sparkles", icon: "✨", en: "Sparkles", zh: "千禧星光" }
  ];

  const BACKDROPS = [
    { id: "blush", label: "Blush Pink", dot: "#ffb8dc", bg: "linear-gradient(180deg, #ffe2f0 0%, #ffd0e7 55%, #ffc0df 100%)", canvasA: "#ffe2f0", canvasB: "#ffc0df" },
    { id: "mint", label: "Ice Mint", dot: "#b8ece4", bg: "linear-gradient(180deg, #e8fbf7 0%, #cdf3ec 55%, #b6ebe2 100%)", canvasA: "#e8fbf7", canvasB: "#b6ebe2" },
    { id: "haze", label: "Haze Blue", dot: "#bfd8fd", bg: "linear-gradient(180deg, #eef5ff 0%, #d3e3fd 58%, #bed6fc 100%)", canvasA: "#eef5ff", canvasB: "#bed6fc" },
    { id: "berry", label: "Strawberry", dot: "#ff99c8", bg: "radial-gradient(circle at 20% 20%, #fff2f8 0%, #ffd2e8 50%, #ffadd6 100%)", canvasA: "#fff2f8", canvasB: "#ffadd6" },
    { id: "lilac", label: "Dream Lilac", dot: "#dcc6ff", bg: "linear-gradient(180deg, #f6eeff 0%, #e7d6ff 55%, #ffd6ee 100%)", canvasA: "#f6eeff", canvasB: "#ffd6ee" }
  ];

  const DEFAULT_STATE = {
    pose: "eureka",
    outfit: "classic4c",
    backdrop: "blush",
    acc: {
      cat: true,
      bows: false,
      headphones: false,
      phone: false,
      sparkles: true
    }
  };

  /* ========================================================================
     COLOR SPACE HELPERS & SURGICAL CLOTHING RECOLOR ENGINE
     ======================================================================== */
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return [h * 360, s, l];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }

  const imageCache = new Map();
  const recolorCache = new Map();

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const p = new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
    imageCache.set(src, p);
    return p;
  }

  function getRecoloredCanvas(img, srcKey, outfit, poseId) {
    const cacheKey = `${srcKey}::${outfit.id}`;
    if (recolorCache.has(cacheKey)) return recolorCache.get(cacheKey);

    const w = img.naturalWidth || 680;
    const h = img.naturalHeight || 680;
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const ctx = off.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);

    if (!outfit.jacket && !outfit.jeans) {
      recolorCache.set(cacheKey, off);
      return off;
    }

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Strictly lock head/eyes above chin (~0.405) while covering full jacket collar, shoulders & jeans waistband!
    const headProtectY = Math.round(h * 0.405);
    const jeansStartY = Math.round(h * 0.555);
    const bootsStartY = Math.round(h * 0.80);

    for (let y = Math.round(h * 0.34); y < h; y++) {
      for (let x = 0; x < w; x++) {
        // Above chin line: only allow raised dark gloved hand on far left/right outside head center!
        if (y < headProtectY && x > w * 0.34 && x < w * 0.68) continue;

        // Protect built-in white cat in coffee_chill pose (bottom-right quadrant)
        if (poseId === "coffee" && x > w * 0.65 && y > h * 0.68) continue;

        const idx = (y * w + x) * 4;
        const a = data[idx + 3];
        if (a < 20) continue;

        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const [hue, sat, lum] = rgbToHsl(r, g, b);

        // Protect warm peach skin tones & coffee cup & pure crisp white shirt/highlights
        if (hue >= 8 && hue <= 52 && sat >= 0.14 && lum >= 0.55) continue;
        if (lum > 0.89 && sat < 0.25) continue;

        // Protect #DEF3F8 ice-mint hair strands & dark eyes/choker line inside upper head band
        if (y < h * 0.66 && hue >= 168 && hue <= 212 && lum >= 0.72) continue;

        // 1. Jeans region: washed haze-blue denim (y >= jeansStartY, blue-periwinkle hue 198..248, mid-light lum 0.40..0.87)
        if (outfit.jeans && y >= jeansStartY && hue >= 198 && hue <= 248 && sat >= 0.11 && lum >= 0.40 && lum <= 0.87) {
          const newL = Math.max(0.32, Math.min(0.92, lum + outfit.jeans.lShift));
          const newS = Math.max(0.14, Math.min(0.88, sat * 0.55 + outfit.jeans.s * 0.65));
          const [nr, ng, nb] = hslToRgb(outfit.jeans.h, newS, newL);
          data[idx] = nr; data[idx + 1] = ng; data[idx + 2] = nb;
          continue;
        }

        // 2. Jacket & boots region: dark charcoal-navy leather fills (keep deepest #3C557D outlines darker for crispness!)
        if (outfit.jacket && lum >= 0.11 && lum <= 0.42 && (sat < 0.42 || (hue >= 195 && hue <= 255))) {
          // Leave very crisp dark ink outlines slightly deeper so linework stays super sharp!
          const isOutline = lum < 0.19;
          const shift = isOutline ? outfit.jacket.lShift * 0.36 : outfit.jacket.lShift;
          const targetS = isOutline ? Math.min(0.55, outfit.jacket.s * 0.75) : outfit.jacket.s;
          const newL = Math.max(0.16, Math.min(0.86, lum * (outfit.jacket.lScale || 1) + shift));
          // Slightly deeper tone on boots so shoes anchor nicely
          const bootBias = y >= bootsStartY ? -0.07 : 0;
          const [nr, ng, nb] = hslToRgb(outfit.jacket.h, targetS, Math.max(0.16, newL + bootBias));
          data[idx] = nr; data[idx + 1] = ng; data[idx + 2] = nb;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    recolorCache.set(cacheKey, off);
    return off;
  }

  /* ========================================================================
     HAND-DRAWN ACCESSORY DRAWING ON STAGE & POLAROID CANVAS
     ======================================================================== */
  function drawHeadAccessories(ctx, W, H, pose, acc) {
    const cx = W * pose.headCx;
    const topY = H * pose.headTop;
    const line = "#3C557D";

    if (acc.headphones) {
      ctx.save();
      ctx.strokeStyle = line;
      ctx.lineWidth = Math.max(3, W * 0.0085);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const rx = W * 0.215;
      const ry = H * 0.19;
      const cy = topY + H * 0.21;
      // Headband outer pink-silver arc
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.07, Math.PI * 1.93);
      ctx.lineWidth = W * 0.032;
      ctx.strokeStyle = line;
      ctx.stroke();
      ctx.lineWidth = W * 0.020;
      ctx.strokeStyle = "#FFB6DA";
      ctx.stroke();
      ctx.lineWidth = W * 0.007;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
      // Left & Right glossy pastel ear cups
      [-1, 1].forEach((side) => {
        const ex = cx + side * rx * 0.99;
        const ey = cy + H * 0.015;
        ctx.fillStyle = "#FF9CCE";
        ctx.strokeStyle = line;
        ctx.lineWidth = W * 0.0075;
        ctx.beginPath();
        ctx.ellipse(ex, ey, W * 0.038, H * 0.056, side * -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.ellipse(ex - side * W * 0.008, ey - H * 0.014, W * 0.011, H * 0.018, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    if (acc.bows) {
      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.translate(cx + side * W * 0.178, topY + H * 0.155);
        ctx.rotate(side * 0.42);
        const s = W * 0.0023;
        ctx.strokeStyle = line;
        ctx.lineWidth = 3.6 * s;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        // Trailing silk tails
        ctx.beginPath();
        ctx.moveTo(-2 * s, 2 * s); ctx.lineTo(-10 * s, 22 * s);
        ctx.moveTo(2 * s, 2 * s); ctx.lineTo(10 * s, 22 * s);
        ctx.strokeStyle = "#FF79BD";
        ctx.lineWidth = 5 * s;
        ctx.stroke();
        // Bow loops
        ctx.strokeStyle = line;
        ctx.lineWidth = 3.4 * s;
        ctx.fillStyle = "#FF9DD0";
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(-18 * s, -12 * s); ctx.quadraticCurveTo(-24 * s, 0, -16 * s, 12 * s); ctx.closePath();
        ctx.moveTo(0, 0); ctx.lineTo(18 * s, -12 * s); ctx.quadraticCurveTo(24 * s, 0, 16 * s, 12 * s); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FF6AB6";
        ctx.beginPath();
        ctx.arc(0, 0, 5.5 * s, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }

    if (acc.sparkles) {
      const stars = [
        { x: 0.17, y: 0.22, r: 0.022, c: "#FFFFFF" },
        { x: 0.83, y: 0.20, r: 0.019, c: "#FF7BBE" },
        { x: 0.15, y: 0.56, r: 0.016, c: "#FFF2B2" },
        { x: 0.85, y: 0.50, r: 0.020, c: "#FFFFFF" },
        { x: 0.24, y: 0.14, r: 0.012, c: "#FF9CCE" }
      ];
      stars.forEach((st) => {
        ctx.save();
        ctx.translate(W * st.x, H * st.y);
        const rad = W * st.r;
        ctx.fillStyle = st.c;
        ctx.strokeStyle = "#3C557D";
        ctx.lineWidth = Math.max(1.5, W * 0.0032);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (Math.PI / 4) * i;
          const dist = i % 2 === 0 ? rad : rad * 0.36;
          const px = Math.cos(ang) * dist;
          const py = Math.sin(ang) * dist;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
    }
  }

  /* ========================================================================
     PUBLIC CONTROLLER — Mounted by app.js
     ======================================================================== */
  window.initSheylaDressUp = function initSheylaDressUp(hooks) {
    const poseListEl = document.getElementById("dressupCatList");
    const stageEl = document.getElementById("charStage");
    const dollMount = document.getElementById("dressupDollMount");
    const outfitsBar = document.getElementById("dressupItemsBar");
    const accBar = document.getElementById("dressupAccBar");
    const bgDotsEl = document.getElementById("dressupBgDots");
    const badgeEl = document.getElementById("charBadge");

    if (!poseListEl || !dollMount || !outfitsBar) return;

    let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = {
          ...DEFAULT_STATE,
          ...parsed,
          acc: { ...DEFAULT_STATE.acc, ...(parsed.acc || {}) }
        };
      }
    } catch (_) {}

    let frameIdx = 1;

    // Create crisp live HiDPI canvas inside stage mount
    dollMount.innerHTML = `<canvas id="dressupCanvas" class="dressup-canvas" width="680" height="680" aria-label="Sheyla dress-up canvas"></canvas>`;
    const canvas = document.getElementById("dressupCanvas");
    const ctx = canvas.getContext("2d");

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (_) {}
    }

    function getPose() {
      return POSES.find((p) => p.id === state.pose) || POSES[0];
    }

    function getOutfit() {
      return OUTFITS.find((o) => o.id === state.outfit) || OUTFITS[0];
    }

    async function drawStageFrame(pop = false) {
      const pose = getPose();
      const outfit = getOutfit();
      const src = frameIdx === 1 ? pose.f1 : pose.f2;

      try {
        const [charImg, catImg, phoneImg] = await Promise.all([
          loadImage(src),
          state.acc.cat && !pose.hasCat ? loadImage("assets/cat-glider.png") : Promise.resolve(null),
          state.acc.phone ? loadImage("assets/phone-pink.png") : Promise.resolve(null)
        ]);

        const recolored = getRecoloredCanvas(charImg, src, outfit, pose.id);
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);

        // Soft floor shadow ellipse
        ctx.save();
        const grad = ctx.createRadialGradient(W * 0.5, H * 0.94, 8, W * 0.5, H * 0.94, W * 0.28);
        grad.addColorStop(0, "rgba(186, 74, 132, 0.22)");
        grad.addColorStop(1, "rgba(186, 74, 132, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(W * 0.5, H * 0.94, W * 0.28, H * 0.032, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw real original-art Sheyla (recolored strictly on clothing regions!)
        ctx.drawImage(recolored, 0, 0, W, H);

        // Optional real Y2K pink flip phone sticker from her workspace library!
        if (phoneImg) {
          ctx.save();
          ctx.translate(W * 0.19, H * 0.61);
          ctx.rotate(-0.16);
          const pw = W * 0.20;
          const ph = pw * (phoneImg.naturalHeight / phoneImg.naturalWidth);
          ctx.shadowColor = "rgba(173, 72, 126, 0.22)";
          ctx.shadowBlur = 12;
          ctx.drawImage(phoneImg, -pw / 2, -ph / 2, pw, ph);
          ctx.restore();
        }

        // Optional real spotless white sunglasses cat beside solo poses!
        if (catImg) {
          ctx.save();
          const cw = W * 0.21;
          const ch = cw * (catImg.naturalHeight / catImg.naturalWidth);
          ctx.drawImage(catImg, W * 0.72, H * 0.95 - ch, cw, ch);
          ctx.restore();
        }

        // Head accessories & sparkles
        drawHeadAccessories(ctx, W, H, pose, state.acc);

        if (pop) {
          canvas.classList.remove("doll-pop");
          void canvas.offsetWidth;
          canvas.classList.add("doll-pop");
        }
      } catch (_) {}

      const lang = hooks.getLang ? hooks.getLang() : "en";
      if (badgeEl) {
        badgeEl.textContent = `${lang === "zh" ? outfit.zh : outfit.en.toUpperCase()} · ${lang === "zh" ? pose.zh : pose.en.toUpperCase()}`;
      }
    }

    function renderBackdrop() {
      const bd = BACKDROPS.find((b) => b.id === state.backdrop) || BACKDROPS[0];
      if (stageEl) stageEl.style.background = bd.bg;
      if (bgDotsEl) {
        bgDotsEl.innerHTML = "";
        BACKDROPS.forEach((b) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = `bg-dot${b.id === state.backdrop ? " active" : ""}`;
          dot.style.background = b.dot;
          dot.title = b.label;
          dot.setAttribute("aria-label", `Backdrop: ${b.label}`);
          dot.addEventListener("click", () => {
            state.backdrop = b.id;
            saveState();
            hooks.playTone("click");
            renderBackdrop();
          });
          bgDotsEl.appendChild(dot);
        });
      }
    }

    function renderPoseSidebar() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      poseListEl.innerHTML = "";
      POSES.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `char-thumb${p.id === state.pose ? " selected" : ""}`;
        btn.dataset.pose = p.id;
        btn.title = lang === "zh" ? p.zh : p.en;
        btn.innerHTML = `<img src="${p.thumb}" alt="${p.en}" loading="eager" />`;
        btn.addEventListener("click", (e) => {
          state.pose = p.id;
          saveState();
          hooks.playTone("click");
          hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 5);
          renderPoseSidebar();
          drawStageFrame(true);
        });
        poseListEl.appendChild(btn);
      });
    }

    function renderOutfitsBar() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      outfitsBar.innerHTML = "";
      OUTFITS.forEach((o) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `wardrobe-pill${state.outfit === o.id ? " active" : ""}`;
        btn.dataset.outfit = o.id;
        btn.innerHTML = `<i class="wp-swatch" style="background:${o.swatch}"></i><span>${lang === "zh" ? o.zh : o.en}</span>`;
        btn.addEventListener("click", (e) => {
          state.outfit = o.id;
          saveState();
          hooks.playTone("click");
          hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 6);
          renderOutfitsBar();
          drawStageFrame(true);
        });
        outfitsBar.appendChild(btn);
      });
    }

    function renderAccBar() {
      if (!accBar) return;
      const lang = hooks.getLang ? hooks.getLang() : "en";
      accBar.innerHTML = "";
      ACCESSORIES.forEach((a) => {
        const on = Boolean(state.acc[a.id]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `acc-chip${on ? " active" : ""}`;
        btn.dataset.acc = a.id;
        btn.innerHTML = `<span>${a.icon}</span><span>${lang === "zh" ? a.zh : a.en}</span>`;
        btn.addEventListener("click", (e) => {
          state.acc[a.id] = !state.acc[a.id];
          saveState();
          hooks.playTone("click");
          hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 4);
          renderAccBar();
          drawStageFrame(true);
        });
        accBar.appendChild(btn);
      });
    }

    function randomizeLook(e) {
      state.pose = POSES[Math.floor(Math.random() * POSES.length)].id;
      state.outfit = OUTFITS[Math.floor(Math.random() * OUTFITS.length)].id;
      state.backdrop = BACKDROPS[Math.floor(Math.random() * BACKDROPS.length)].id;
      state.acc = {
        cat: Math.random() > 0.25,
        bows: Math.random() > 0.45,
        headphones: Math.random() > 0.55,
        phone: Math.random() > 0.55,
        sparkles: Math.random() > 0.3
      };
      saveState();
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);
      renderBackdrop();
      renderPoseSidebar();
      renderOutfitsBar();
      renderAccBar();
      drawStageFrame(true);
      hooks.showToast("🎲 随机千禧造型完成！♡");
    }

    function resetLook() {
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      saveState();
      hooks.playTone("click");
      renderBackdrop();
      renderPoseSidebar();
      renderOutfitsBar();
      renderAccBar();
      drawStageFrame(true);
      hooks.showToast("↺ 已恢复原版 4C 造型 ♡");
    }

    function saveLookPolaroid(e) {
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 14);
      const bd = BACKDROPS.find((b) => b.id === state.backdrop) || BACKDROPS[0];
      const out = document.createElement("canvas");
      out.width = 720;
      out.height = 760;
      const octx = out.getContext("2d");
      const g = octx.createLinearGradient(0, 0, 0, 760);
      g.addColorStop(0, bd.canvasA);
      g.addColorStop(1, bd.canvasB);
      octx.fillStyle = g;
      octx.fillRect(0, 0, 720, 760);
      // Soft center studio glow
      const rg = octx.createRadialGradient(360, 360, 20, 360, 360, 320);
      rg.addColorStop(0, "rgba(255,255,255,0.65)");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      octx.fillStyle = rg;
      octx.fillRect(0, 0, 720, 760);
      octx.drawImage(canvas, 20, 40, 680, 680);

      const dataUrl = out.toDataURL("image/png");
      const outfit = getOutfit();
      const caption = `my ${outfit.en.toLowerCase()} look ♡`;
      if (typeof hooks.onSavePolaroid === "function") {
        hooks.onSavePolaroid(dataUrl, caption);
      }
      hooks.showToast("📸 穿搭拍立得已存进 Photo Booth！可一键下载 PNG ♡");
    }

    // Smooth 2-frame hand-drawn animation loop!
    setInterval(() => {
      frameIdx = frameIdx === 1 ? 2 : 1;
      drawStageFrame(false);
    }, 560);

    document.getElementById("btnDressRandom")?.addEventListener("click", randomizeLook);
    document.getElementById("btnDressSave")?.addEventListener("click", saveLookPolaroid);
    document.getElementById("btnDressReset")?.addEventListener("click", resetLook);

    renderBackdrop();
    renderPoseSidebar();
    renderOutfitsBar();
    renderAccBar();
    drawStageFrame(false);

    return {
      refreshLang: () => {
        renderPoseSidebar();
        renderOutfitsBar();
        renderAccBar();
        drawStageFrame(false);
      }
    };
  };
})();

