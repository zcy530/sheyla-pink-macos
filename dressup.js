(() => {
  "use strict";

  /* ========================================================================
     SHEYLA Y2K DRESS-UP PAPER-DOLL ENGINE (v3 — True Mix & Match)
     Delicate 2.5px #3D557C Korean-chibi hand-drawn illustration style
     matching her 2026-12-19 finalized IP sheet:
     - 6 Independent Categories: Pose · Hair · Top · Bottom · Shoes · Acc
     - Pose-linked sleeves & hands (zero floating / zero clipping!)
     - Zero pixel-recolor bugs; real untouched white sunglasses cat option!
     ======================================================================== */

  const STORAGE_KEY = "sheyla_pink_dressup_v3";
  const INK = "#3D557C";
  const INK_DARK = "#26344E";

  const BACKDROPS = [
    { id: "blush", label: "Blush Pink", dot: "#ffb8dc", bg: "linear-gradient(180deg, #ffe5f2 0%, #ffd3e9 56%, #ffc3e1 100%)", cA: "#ffe5f2", cB: "#ffc3e1" },
    { id: "mint", label: "Ice Mint", dot: "#b8ece4", bg: "linear-gradient(180deg, #ecfcf9 0%, #d2f4ee 56%, #bcece4 100%)", cA: "#ecfcf9", cB: "#bcece4" },
    { id: "haze", label: "Haze Blue", dot: "#bfd8fd", bg: "linear-gradient(180deg, #f0f6ff 0%, #d5e5fe 56%, #c1d8fc 100%)", cA: "#f0f6ff", cB: "#c1d8fc" },
    { id: "cream", label: "Strawberry Milk", dot: "#ffd0e4", bg: "radial-gradient(circle at 30% 25%, #fff8fc 0%, #ffe0ef 55%, #ffc5e0 100%)", cA: "#fff8fc", cB: "#ffc5e0" },
    { id: "lilac", label: "Dream Lilac", dot: "#dcc6ff", bg: "linear-gradient(180deg, #f7f0ff 0%, #e9daff 56%, #ffdbf0 100%)", cA: "#f7f0ff", cB: "#ffdbf0" }
  ];

  const CATEGORIES = [
    { id: "pose", icon: "💃", en: "Pose", zh: "姿势" },
    { id: "hair", icon: "💇", en: "Hair", zh: "发型" },
    { id: "top", icon: "👗", en: "Top", zh: "上衣" },
    { id: "bottom", icon: "👖", en: "Bottom", zh: "裤 / 裙" },
    { id: "shoes", icon: "👟", en: "Shoes", zh: "鞋子" },
    { id: "acc", icon: "🎀", en: "Acc", zh: "配饰" }
  ];

  const ITEMS = {
    pose: [
      { id: "hip", en: "Cool Hip", zh: "经典叉腰", swatch: "#FFD6EA" },
      { id: "peace", en: "Peace ✌", zh: "比耶卖萌", swatch: "#D3E3FD" },
      { id: "wave", en: "Wave Hi", zh: "元气招手", swatch: "#CBEFE8" },
      { id: "sweet", en: "Sweet", zh: "乖巧甜妹", swatch: "#FFE0C8" },
      { id: "runway", en: "Runway", zh: "酷飒迈步", swatch: "#E5D4FF" }
    ],
    hair: [
      { id: "straight", en: "Ice-Mint Long", zh: "冰雾长直发", swatch: "#DEF3F8" },
      { id: "spaceBuns", en: "Space Buns", zh: "双丸子半扎", swatch: "#CBEFF4" },
      { id: "twinTails", en: "Twin Tails", zh: "元气双马尾", swatch: "#D8F4FA" },
      { id: "sleekBob", en: "Sleek Bob", zh: "甜酷一刀切", swatch: "#E4F6FA" },
      { id: "softWaves", en: "Soft Waves", zh: "微卷大波浪", swatch: "#D0EEF6" },
      { id: "highPony", en: "High Pony", zh: "高马尾扎发", swatch: "#DDF5F9" }
    ],
    top: [
      { id: "biker4c", en: "4C Biker", zh: "4C 机车皮衣", swatch: "#2F3B4F" },
      { id: "pinkCardi", en: "Pink Cardi", zh: "草莓针织衫", swatch: "#FF9FCE" },
      { id: "sailor", en: "Haze Sailor", zh: "雾蓝水手服", swatch: "#BDD6FC" },
      { id: "catHoodie", en: "Cat Hoodie", zh: "猫耳连帽衫", swatch: "#FFC9E3" },
      { id: "ballet", en: "Ballet Wrap", zh: "芭蕾丝带上衣", swatch: "#FFB4D8" },
      { id: "babyTee", en: "Y2K BabyTee", zh: "千禧短 T", swatch: "#E5D6FF" }
    ],
    bottom: [
      { id: "jeans4c", en: "4C Jeans", zh: "4C 雾蓝阔腿裤", swatch: "#B8D0F2" },
      { id: "blackSkirt", en: "Y2K Skirt", zh: "黑皮百褶短裙", swatch: "#313B4D" },
      { id: "pinkPlaid", en: "Pink Plaid", zh: "草莓格纹短裙", swatch: "#FFA8D1" },
      { id: "creamCargo", en: "Cream Cargo", zh: "奶油工装裤", swatch: "#F6EDE4" },
      { id: "denimMini", en: "Denim Mini", zh: "牛仔星星短裙", swatch: "#9EC0EE" },
      { id: "cakeSkirt", en: "Ruffle Skirt", zh: "白色蛋糕蓬裙", swatch: "#FFFFFF" }
    ],
    shoes: [
      { id: "boots4c", en: "4C Boots", zh: "4C 厚底短靴", swatch: "#2F3B4F" },
      { id: "legWarmers", en: "Leg Warmers", zh: "泡泡袜玛丽珍", swatch: "#FFFFFF" },
      { id: "pinkKicks", en: "Jelly Kicks", zh: "糖果粉老爹鞋", swatch: "#FF96CA" },
      { id: "balletFlats", en: "Ballet Flats", zh: "绑带芭蕾舞鞋", swatch: "#FFC2E0" },
      { id: "furBoots", en: "Cloud Boots", zh: "毛绒冰蓝靴", swatch: "#DFEFFF" }
    ],
    acc: [
      // Eyewear radio group (eyewear: ...) + toggleable charms/companions!
      { id: "ew:headShades", group: "ew", en: "Head Shades", zh: "头顶雾蓝墨镜", swatch: "#6E8EC2" },
      { id: "ew:wearShades", group: "ew", en: "Cool Shades", zh: "酷戴雾蓝墨镜", swatch: "#3D557C" },
      { id: "ew:heartShades", group: "ew", en: "Heart Shades", zh: "粉红爱心墨镜", swatch: "#FF7BBE" },
      { id: "ew:none", group: "ew", en: "No Shades", zh: "纯享大圆眼", swatch: "#FFEFE6" },
      { id: "tog:bows", group: "tog", en: "🎀 Bows", zh: "🎀 粉蝴蝶结", swatch: "#FFA2D0" },
      { id: "tog:headphones", group: "tog", en: "🎧 Headset", zh: "🎧 Y2K 耳机", swatch: "#FFD1E8" },
      { id: "tog:stars", group: "tog", en: "⭐ Star Clips", zh: "⭐ 银星发夹", swatch: "#D6E6FD" },
      { id: "tog:cat", group: "tog", en: "🐱 Cool Cat", zh: "🐱 墨镜白猫", swatch: "#FFFFFF" },
      { id: "tog:phone", group: "tog", en: "📱 Flip Phone", zh: "📱 粉翻盖机", swatch: "#FF8BC6" },
      { id: "tog:latte", group: "tog", en: "🧋 Iced Latte", zh: "🧋 冰拿铁", swatch: "#E5C19B" }
    ]
  };

  const DEFAULT_LOOK = {
    pose: "peace",
    hair: "straight",
    top: "biker4c",
    bottom: "jeans4c",
    shoes: "boots4c",
    eyewear: "headShades",
    toggles: {
      bows: false,
      headphones: false,
      stars: false,
      cat: true,
      phone: false,
      latte: false
    },
    backdrop: "blush"
  };

  /* ========================================================================
     ARTICULATED POSE GEOMETRY (All sleeves, arms & hands inherit pose paths!)
     Coordinate canvas: 400 x 500, character centered around x = 200
     ======================================================================== */
  const POSE_RIGS = {
    hip: {
      headTilt: -2.5,
      // Left arm bent hand on hip; Right arm relaxed down slightly out
      lArm: { d: "M169 240 C145 252 136 276 156 292", hand: { x: 162, y: 292, kind: "fist" } },
      rArm: { d: "M231 240 C246 258 250 282 243 305", hand: { x: 242, y: 308, kind: "relax" } },
      lLegShift: 0,
      rLegShift: 0
    },
    peace: {
      headTilt: 3,
      // Left arm raised clearly outside hair silhouette giving cute Peace sign
      lArm: { d: "M169 240 C138 250 114 242 98 222", hand: { x: 94, y: 215, kind: "peace" } },
      rArm: { d: "M231 240 C248 260 254 284 247 306", hand: { x: 246, y: 309, kind: "relax" } },
      lLegShift: -2,
      rLegShift: 3
    },
    wave: {
      headTilt: -4,
      // Left arm waving cheerfully outside hair silhouette
      lArm: { d: "M169 240 C134 246 110 232 95 208", hand: { x: 91, y: 201, kind: "wave" } },
      rArm: { d: "M231 240 C252 254 256 278 238 292", hand: { x: 234, y: 292, kind: "fist" } },
      lLegShift: -3,
      rLegShift: 4
    },
    sweet: {
      headTilt: 4,
      // Both arms softly tucked inward in front of waist
      lArm: { d: "M169 240 C150 258 152 284 178 294", hand: { x: 183, y: 294, kind: "fist" } },
      rArm: { d: "M231 240 C250 258 248 284 222 294", hand: { x: 217, y: 294, kind: "fist" } },
      lLegShift: 3,
      rLegShift: -3
    },
    runway: {
      headTilt: -5,
      // Right arm extended stylishly outward; Left arm hand on hip
      lArm: { d: "M169 240 C146 254 138 278 158 292", hand: { x: 163, y: 292, kind: "fist" } },
      rArm: { d: "M231 240 C256 244 274 234 286 220", hand: { x: 290, y: 216, kind: "point" } },
      lLegShift: -4,
      rLegShift: 6
    }
  };

  /* ========================================================================
     HAND-DRAWN CHIBI ART RENDERERS (Delicate 2.5px #3D557C ink + soft shading)
     ======================================================================== */
  function renderHand(hand, fill, stroke = INK) {
    const { x, y, kind } = hand;
    if (kind === "peace") {
      return `
        <g transform="translate(${x} ${y}) rotate(-18)" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-4 3 L-9 -14 C-10 -18 -5 -19 -3 -15 L1 -3 L5 -16 C7 -20 12 -18 11 -13 L6 4 C7 9 3 13 -2 12 C-7 11 -8 6 -4 3 Z"/>
          <path d="M-3 4 Q2 2 5 6" fill="none" stroke="${stroke}" stroke-width="1.8"/>
        </g>`;
    }
    if (kind === "wave") {
      return `
        <g transform="translate(${x} ${y}) rotate(-26)" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-8 4 C-11 -4 -10 -13 -6 -14 C-3 -14 -3 -7 -2 -6 C-2 -14 2 -16 4 -14 C6 -12 4 -6 5 -5 C7 -12 11 -12 11 -8 C11 -2 9 6 5 10 C0 13 -6 10 -8 4 Z"/>
          <!-- Cute motion wave ticks -->
          <path d="M-16 -10 Q-20 -16 -15 -22 M-22 -4 Q-25 -10 -22 -15" fill="none" stroke="${INK}" stroke-width="1.9" opacity="0.65"/>
        </g>`;
    }
    if (kind === "point") {
      return `
        <g transform="translate(${x} ${y}) rotate(18)" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-6 4 C-8 -1 -4 -6 1 -5 L13 -11 C17 -13 19 -8 15 -5 L5 2 C6 7 2 10 -3 9 C-6 8 -7 6 -6 4 Z"/>
        </g>`;
    }
    // Cute rounded mitten/relaxed hand
    return `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="7.8" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>`;
  }

  function renderSleeveArm(arm, style, isDarkGlove) {
    const handFill = isDarkGlove ? "#313C50" : "#FFF1EA";
    const strokeW = style.wide ? 21 : 17;
    const innerW = style.wide ? 16 : 12.5;
    let sleeveHtml = "";

    if (style.kind === "long") {
      sleeveHtml = `
        <path d="${arm.d}" fill="none" stroke="${INK}" stroke-width="${strokeW}" stroke-linecap="round"/>
        <path d="${arm.d}" fill="none" stroke="${style.color}" stroke-width="${innerW}" stroke-linecap="round"/>
        ${style.highlight ? `<path d="${arm.d}" fill="none" stroke="${style.highlight}" stroke-width="3.2" stroke-linecap="round" opacity="0.38" stroke-dasharray="14 26"/>` : ""}
      `;
    } else if (style.kind === "short") {
      // Full skin arm + short puffed sleeve overlay at shoulder
      sleeveHtml = `
        <path d="${arm.d}" fill="none" stroke="${INK}" stroke-width="15.5" stroke-linecap="round"/>
        <path d="${arm.d}" fill="none" stroke="#FFF1EA" stroke-width="11" stroke-linecap="round"/>
        ${style.armWarmer ? `
          <path d="${arm.d}" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round" stroke-dasharray="0 30 34 60"/>
          <path d="${arm.d}" fill="none" stroke="${style.armWarmer}" stroke-width="12.5" stroke-linecap="round" stroke-dasharray="0 30 34 60"/>
        ` : ""}
        <path d="${arm.d}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-dasharray="22 120"/>
        <path d="${arm.d}" fill="none" stroke="${style.color}" stroke-width="15" stroke-linecap="round" stroke-dasharray="22 120"/>
      `;
    }
    return `<g>${sleeveHtml}${renderHand(arm.hand, handFill)}</g>`;
  }

  function renderHairBack(hairId) {
    if (hairId === "sleekBob") {
      return `
        <g id="hair-back" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M122 146 C118 90 150 60 200 60 C250 60 282 90 278 146 L284 228 C280 238 264 240 248 236 L152 236 C136 240 120 238 116 228 Z" fill="url(#hairIceGrad)"/>
          <path d="M132 195 L268 195 L274 234 L126 234 Z" fill="#B8DCE6" stroke="none" opacity="0.48"/>
        </g>`;
    }
    if (hairId === "highPony") {
      return `
        <g id="hair-back" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <!-- High bouncy ponytail cascading behind -->
          <path d="M214 68 C262 56 302 98 296 178 C293 218 282 258 268 278 C261 256 264 224 258 192 C250 156 236 120 212 96 Z" fill="url(#hairIceGrad)"/>
          <path d="M262 110 Q282 156 274 246" fill="none" stroke="#B0D8E4" stroke-width="2.2"/>
          <!-- Scrunchie at pony base -->
          <ellipse cx="216" cy="70" rx="14" ry="9" transform="rotate(24 216 70)" fill="#FF9DD0"/>
          <path d="M126 144 C122 92 152 62 200 62 C248 62 278 92 274 144 L270 218 L130 218 Z" fill="url(#hairIceGrad)"/>
        </g>`;
    }
    if (hairId === "twinTails") {
      return `
        <g id="hair-back" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <!-- Left twin tail -->
          <path d="M126 106 C92 112 76 160 80 232 C82 266 92 292 106 304 C108 282 114 254 118 220 C122 184 128 148 138 122 Z" fill="url(#hairIceGrad)"/>
          <path d="M98 148 Q88 210 98 280" fill="none" stroke="#B0D8E4" stroke-width="2"/>
          <!-- Right twin tail -->
          <path d="M274 106 C308 112 324 160 320 232 C318 266 308 292 294 304 C292 282 286 254 282 220 C278 184 272 148 262 122 Z" fill="url(#hairIceGrad)"/>
          <path d="M302 148 Q312 210 302 280" fill="none" stroke="#B0D8E4" stroke-width="2"/>
          <!-- Cute pastel ribbon ties -->
          <path d="M122 104 L108 98 L112 114 Z M122 104 L132 95 L134 110 Z" fill="#FF9DD0"/>
          <path d="M278 104 L292 98 L288 114 Z M278 104 L268 95 L266 110 Z" fill="#FF9DD0"/>
          <path d="M126 144 C122 90 152 60 200 60 C248 60 278 90 274 144 L270 222 L130 222 Z" fill="url(#hairIceGrad)"/>
        </g>`;
    }
    if (hairId === "softWaves") {
      return `
        <g id="hair-back" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M118 140 C114 86 148 58 200 58 C252 58 286 86 282 140 C294 176 282 204 294 236 C302 262 290 296 270 308 C254 316 244 304 234 308 C218 314 182 314 166 308 C156 304 146 316 130 308 C110 296 98 262 106 236 C118 204 106 176 118 140 Z" fill="url(#hairIceGrad)"/>
          <path d="M126 218 Q138 258 128 296 M274 218 Q262 258 272 296" fill="none" stroke="#B0D8E4" stroke-width="2.2"/>
        </g>`;
    }
    // Default "straight" & "spaceBuns" back curtain (exact sleek #DEF3F8 ice-mint straight long hair!)
    const buns = hairId === "spaceBuns"
      ? `<g stroke="${INK}" stroke-width="2.6">
           <circle cx="128" cy="86" r="24" fill="url(#hairIceGrad)"/>
           <path d="M116 76 Q128 68 140 77" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.82"/>
           <circle cx="272" cy="86" r="24" fill="url(#hairIceGrad)"/>
           <path d="M260 77 Q272 68 284 76" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.82"/>
           <path d="M132 108 Q122 122 118 136 M268 108 Q278 122 282 136" fill="none" stroke="#FF8EC7" stroke-width="3.2" stroke-linecap="round"/>
         </g>`
      : "";
    return `
      ${buns}
      <g id="hair-back" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M120 144 C116 88 150 58 200 58 C250 58 284 88 280 144 L290 288 C289 300 278 306 266 300 C258 308 248 304 242 296 L158 296 C152 304 142 308 134 300 C122 306 111 300 110 288 Z" fill="url(#hairIceGrad)"/>
        <!-- Soft inner hair shading behind shoulders -->
        <path d="M132 232 L268 232 L276 296 L124 296 Z" fill="#B8DDE8" stroke="none" opacity="0.48"/>
        <path d="M130 198 L124 290 M270 198 L276 290 M145 250 L142 292 M255 250 L258 292" fill="none" stroke="#A6D0DC" stroke-width="1.8" opacity="0.72"/>
      </g>`;
  }

  function renderLegsAndTorsoBase(rig) {
    const lx = 178 + rig.lLegShift;
    const rx = 222 + rig.rLegShift;
    return `
      <g id="body-skin" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
        <!-- Dainty stylized chibi legs -->
        <path d="M174 302 L${lx - 11} 428 L${lx + 12} 428 L194 308 Z" fill="url(#skinGrad)"/>
        <path d="M226 302 L${rx + 11} 428 L${rx - 12} 428 L206 308 Z" fill="url(#skinGrad)"/>
        <!-- Subtle knee blush -->
        <ellipse cx="${lx}" cy="364" rx="5.5" ry="3" fill="#FFC4D4" stroke="none" opacity="0.5"/>
        <ellipse cx="${rx}" cy="364" rx="5.5" ry="3" fill="#FFC4D4" stroke="none" opacity="0.5"/>
        <!-- Petite torso & waist -->
        <path d="M172 232 L228 232 L225 292 C226 302 228 310 226 316 L174 316 C172 310 174 302 175 292 Z" fill="url(#skinGrad)"/>
        <!-- Delicate slim neck with soft chin shadow -->
        <rect x="191" y="208" width="18" height="28" rx="7" fill="#FFF1EA"/>
        <path d="M192 217 Q200 224 208 217" fill="none" stroke="#F0C2BA" stroke-width="2.6"/>
      </g>`;
  }

  function renderShoes(shoesId, rig) {
    const lx = 178 + rig.lLegShift;
    const rx = 222 + rig.rLegShift;
    if (shoesId === "legWarmers") {
      return `
        <g id="shoes-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- Slouchy puffy white Y2K knit leg warmers -->
          <path d="M${lx - 14} 374 Q${lx - 21} 404 ${lx - 21} 432 L${lx + 19} 432 Q${lx + 18} 404 ${lx + 13} 374 Z" fill="#FFFFFF"/>
          <path d="M${lx - 17} 394 Q${lx} 400 ${lx + 16} 394 M${lx - 19} 413 Q${lx} 419 ${lx + 18} 413" fill="none" stroke="#D5C8DC" stroke-width="1.8"/>
          <path d="M${rx - 13} 374 Q${rx - 18} 404 ${rx - 19} 432 L${rx + 21} 432 Q${rx + 21} 404 ${rx + 14} 374 Z" fill="#FFFFFF"/>
          <path d="M${rx - 16} 394 Q${rx} 400 ${rx + 17} 394 M${rx - 18} 413 Q${rx} 419 ${rx + 19} 413" fill="none" stroke="#D5C8DC" stroke-width="1.8"/>
          <!-- Glossy black platform Mary Janes -->
          <path d="M${lx - 19} 432 L${lx + 17} 432 L${lx + 18} 454 C${lx + 18} 463 ${lx + 6} 466 ${lx - 4} 466 C${lx - 17} 466 ${lx - 24} 461 ${lx - 22} 450 Z" fill="#323D52"/>
          <path d="M${rx - 17} 432 L${rx + 19} 432 L${rx + 22} 450 C${rx + 24} 461 ${rx + 17} 466 ${rx + 4} 466 C${rx - 6} 466 ${rx - 18} 463 ${rx - 18} 454 Z" fill="#323D52"/>
          <path d="M${lx - 14} 441 L${lx + 13} 441 M${rx - 13} 441 L${rx + 14} 441" stroke="#FF9BCE" stroke-width="2.6"/>
          <path d="M${lx - 21} 457 L${lx + 17} 457 M${rx - 17} 457 L${rx + 21} 457" stroke="#5D7094" stroke-width="2"/>
        </g>`;
    }
    if (shoesId === "pinkKicks") {
      return `
        <g id="shoes-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- White crew socks -->
          <rect x="${lx - 12}" y="400" width="24" height="24" rx="4" fill="#FFFFFF"/>
          <rect x="${rx - 12}" y="400" width="24" height="24" rx="4" fill="#FFFFFF"/>
          <!-- Chunky bubblegum-pink Y2K sneakers -->
          <path d="M${lx - 15} 420 L${lx + 15} 420 L${lx + 18} 452 C${lx + 18} 462 ${lx + 6} 466 ${lx - 5} 466 C${lx - 19} 466 ${lx - 25} 459 ${lx - 22} 446 Z" fill="url(#pinkClothGrad)"/>
          <path d="M${rx - 15} 420 L${rx + 15} 420 L${rx + 22} 446 C${rx + 25} 459 ${rx + 19} 466 ${rx + 5} 466 C${rx - 6} 466 ${rx - 18} 462 ${rx - 18} 452 Z" fill="url(#pinkClothGrad)"/>
          <path d="M${lx - 22} 453 L${lx + 18} 453 L${lx + 16} 465 L${lx - 19} 465 Z" fill="#FFFFFF"/>
          <path d="M${rx - 18} 453 L${rx + 22} 453 L${rx + 19} 465 L${rx - 16} 465 Z" fill="#FFFFFF"/>
          <path d="M${lx - 8} 436 L${lx + 7} 436 M${lx - 9} 443 L${lx + 8} 443 M${rx - 7} 436 L${rx + 8} 436 M${rx - 8} 443 L${rx + 9} 443" stroke="#FFFFFF" stroke-width="2.4"/>
        </g>`;
    }
    if (shoesId === "balletFlats") {
      return `
        <g id="shoes-layer" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
          <!-- Criss-cross satin ribbons -->
          <path d="M${lx - 11} 398 L${lx + 11} 418 M${lx + 11} 398 L${lx - 11} 418 M${rx - 11} 398 L${rx + 11} 418 M${rx + 11} 398 L${rx - 11} 418" stroke="#FF7BBF" stroke-width="2.4"/>
          <path d="M${lx - 14} 434 Q${lx} 445 ${lx + 14} 434 L${lx + 16} 456 C${lx + 16} 464 ${lx + 4} 466 ${lx - 4} 466 C${lx - 16} 466 ${lx - 21} 460 ${lx - 19} 450 Z" fill="#FFC2E0"/>
          <path d="M${rx - 14} 434 Q${rx} 445 ${rx + 14} 434 L${rx + 19} 450 C${rx + 21} 460 ${rx + 16} 466 ${rx + 4} 466 C${rx - 4} 466 ${rx - 16} 464 ${rx - 16} 456 Z" fill="#FFC2E0"/>
          <circle cx="${lx - 2}" cy="445" r="3" fill="#FF60B0" stroke="none"/>
          <circle cx="${rx + 2}" cy="445" r="3" fill="#FF60B0" stroke="none"/>
        </g>`;
    }
    if (shoesId === "furBoots") {
      return `
        <g id="shoes-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M${lx - 18} 394 Q${lx} 386 ${lx + 16} 394 L${lx + 19} 452 C${lx + 19} 463 ${lx + 6} 466 ${lx - 5} 466 C${lx - 20} 466 ${lx - 25} 458 ${lx - 23} 445 Z" fill="#F2F8FF"/>
          <path d="M${rx - 16} 394 Q${rx} 386 ${rx + 18} 394 L${rx + 23} 445 C${rx + 25} 458 ${rx + 20} 466 ${rx + 5} 466 C${rx - 6} 466 ${rx - 19} 463 ${rx - 19} 452 Z" fill="#F2F8FF"/>
          <path d="M${lx - 21} 454 L${lx + 18} 454 M${rx - 18} 454 L${rx + 21} 454" stroke="#B7D2F7" stroke-width="3"/>
          <path d="M${lx - 16} 408 Q${lx} 415 ${lx + 15} 408 M${rx - 15} 408 Q${rx} 415 ${rx + 16} 408" fill="none" stroke="#C7DFF9" stroke-width="2.2"/>
        </g>`;
    }
    // Default: 4C chunky dark slate-navy platform combat boots!
    return `
      <g id="shoes-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M${lx - 15} 398 L${lx + 14} 398 L${lx + 17} 452 C${lx + 17} 462 ${lx + 5} 466 ${lx - 5} 466 C${lx - 19} 466 ${lx - 25} 459 ${lx - 22} 446 Z" fill="url(#charcoalGrad)"/>
        <path d="M${rx - 14} 398 L${rx + 15} 398 L${rx + 22} 446 C${rx + 25} 459 ${rx + 19} 466 ${rx + 5} 466 C${rx - 5} 466 ${rx - 17} 462 ${rx - 17} 452 Z" fill="url(#charcoalGrad)"/>
        <path d="M${lx - 21} 455 L${lx + 16} 455 M${rx - 16} 455 L${rx + 21} 455" stroke="#5A6D8F" stroke-width="2.2"/>
        <path d="M${lx - 7} 416 L${lx + 5} 416 M${lx - 7} 426 L${lx + 5} 426 M${rx - 5} 416 L${rx + 7} 416 M${rx - 5} 426 L${rx + 7} 426" stroke="#7E94B8" stroke-width="1.8"/>
      </g>`;
  }

  function renderBottom(bottomId, rig) {
    const lx = 178 + rig.lLegShift;
    const rx = 222 + rig.rLegShift;
    if (bottomId === "blackSkirt") {
      return `
        <g id="bottom-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 302 L230 302 L248 362 Q200 374 152 362 Z" fill="url(#charcoalGrad)"/>
          <!-- Crisp white Y2K studded belt -->
          <rect x="170" y="300" width="60" height="9.5" rx="3.5" fill="#FFFFFF"/>
          <rect x="194" y="299" width="12" height="11.5" rx="2.5" fill="#FFD1E8"/>
          <circle cx="178" cy="305" r="1.4" fill="#8C9EBC" stroke="none"/>
          <circle cx="186" cy="305" r="1.4" fill="#8C9EBC" stroke="none"/>
          <circle cx="214" cy="305" r="1.4" fill="#8C9EBC" stroke="none"/>
          <circle cx="222" cy="305" r="1.4" fill="#8C9EBC" stroke="none"/>
          <!-- Delicate pleats -->
          <path d="M180 314 L173 363 M200 314 L200 366 M220 314 L227 363" stroke="#536482" stroke-width="1.8"/>
        </g>`;
    }
    if (bottomId === "pinkPlaid") {
      return `
        <g id="bottom-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 302 L230 302 L250 364 Q200 376 150 364 Z" fill="url(#pinkClothGrad)"/>
          <!-- Tartan plaid stripes -->
          <path d="M180 304 L170 365 M194 304 L191 368 M208 304 L211 368 M222 304 L232 365" stroke="#FFFFFF" stroke-width="2.2" opacity="0.78"/>
          <path d="M164 326 L236 326 M158 346 L242 346" stroke="#FF6EB4" stroke-width="2.2" opacity="0.55"/>
          <rect x="170" y="300" width="60" height="9" rx="3" fill="#FF8AC4"/>
        </g>`;
    }
    if (bottomId === "creamCargo") {
      return `
        <g id="bottom-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 302 L230 302 Q245 358 ${rx + 22} 428 L${rx - 18} 428 L200 342 L${lx + 18} 428 L${lx - 22} 428 Q155 358 170 302 Z" fill="url(#creamCargoGrad)"/>
          <rect x="${lx - 20}" y="352" width="16" height="24" rx="4" fill="#EFE4D8"/>
          <rect x="${rx + 4}" y="352" width="16" height="24" rx="4" fill="#EFE4D8"/>
          <!-- Cute pastel drawstring & knee folds -->
          <path d="M190 310 Q200 322 210 310" fill="none" stroke="#FF8EC7" stroke-width="2.4"/>
          <path d="M${lx - 14} 388 Q${lx} 394 ${lx + 12} 386 M${rx - 12} 386 Q${rx} 394 ${rx + 14} 388" fill="none" stroke="#CBBCA9" stroke-width="1.8"/>
        </g>`;
    }
    if (bottomId === "denimMini") {
      return `
        <g id="bottom-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 302 L230 302 L240 356 Q200 364 160 356 Z" fill="url(#denimGrad)"/>
          <rect x="170" y="300" width="60" height="9.5" rx="3" fill="#D2E4FA"/>
          <path d="M200 310 L200 359" stroke="#7A9BD0" stroke-width="1.8"/>
          <path d="M174 316 Q180 328 190 326 M226 316 Q220 328 210 326" fill="none" stroke="#7A9BD0" stroke-width="1.6"/>
          <!-- Cute pink star charm -->
          <path d="M222 332 l2.6 5 5.6 .8 -4 3.9 1 5.5 -5.2 -2.7 -5.2 2.7 1 -5.5 -4 -3.9 5.6 -.8z" fill="#FF92C8" stroke="${INK}" stroke-width="1.7"/>
        </g>`;
    }
    if (bottomId === "cakeSkirt") {
      return `
        <g id="bottom-layer" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 302 L230 302 L254 362 Q234 373 218 363 Q200 375 182 363 Q166 373 146 362 Z" fill="#FFFFFF"/>
          <path d="M158 334 Q176 344 198 335 Q220 344 242 334" fill="none" stroke="#FFB4DA" stroke-width="2.4"/>
          <path d="M164 318 Q182 326 200 319 Q218 326 236 318" fill="none" stroke="#E0D2E8" stroke-width="1.6"/>
          <rect x="170" y="300" width="60" height="8" rx="3.5" fill="#FFD6EA"/>
        </g>`;
    }
    // Default: Exact 4C ultra-baggy slouchy hazy-blue jeans with asymmetric right-cuff tuck & loose left drape!
    return `
      <g id="bottom-layer" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
        <!-- Crisp clean white inner waistband (ZERO logos) -->
        <rect x="172" y="294" width="56" height="10" rx="3" fill="#FFFFFF"/>
        <!-- Slouchy wide baggy Y2K jeans silhouette -->
        <path d="M168 302 L232 302 Q252 356 ${rx + 25} 404 Q${rx + 18} 414 ${rx - 15} 411 L200 342 L${lx + 21} 446 Q${lx - 4} 454 ${lx - 31} 443 Q146 368 168 302 Z" fill="url(#denimGrad)"/>
        <!-- Delicate denim wash highlights & slouchy knee/cuff folds -->
        <path d="M178 318 Q${lx - 11} 368 ${lx - 14} 432 M221 318 Q${rx + 10} 356 ${rx + 9} 396" fill="none" stroke="#EDF5FF" stroke-width="4.5" opacity="0.65"/>
        <path d="M168 311 L232 311 M200 302 L200 338" stroke="#7E9FD0" stroke-width="1.7"/>
        <path d="M${lx - 18} 374 Q${lx - 2} 382 ${lx + 14} 373 M${rx - 11} 372 Q${rx + 4} 380 ${rx + 18} 372 M${lx - 24} 428 Q${lx - 3} 436 ${lx + 18} 429" fill="none" stroke="#7E9FD0" stroke-width="1.8"/>
      </g>`;
  }

  function renderTopAndArms(topId, rig) {
    let sleeveStyle = { kind: "long", color: "#323D52", wide: true, highlight: "#6B80A6" };
    let darkGloves = false;
    let torsoHtml = "";

    if (topId === "pinkCardi") {
      sleeveStyle = { kind: "long", color: "#FFA6D2", wide: true, highlight: "#FFFFFF" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M176 236 L224 236 L226 296 L174 296 Z" fill="#FFFFFF"/>
          <path d="M172 232 L192 234 L189 296 L168 294 Z" fill="url(#pinkClothGrad)"/>
          <path d="M228 232 L208 234 L211 296 L232 294 Z" fill="url(#pinkClothGrad)"/>
          <path d="M200 264 C194 259 191 255 191 251 a4.5 4.5 0 0 1 9 -2 a4.5 4.5 0 0 1 9 2 c0 4-3 8-9 13z" fill="#FF66B2" stroke="${INK}" stroke-width="1.8"/>
        </g>`;
    } else if (topId === "sailor") {
      sleeveStyle = { kind: "short", color: "#FFFFFF" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 232 L230 232 L232 302 L168 302 Z" fill="#FFFFFF"/>
          <!-- Haze-blue sailor collar with crisp white stripes -->
          <path d="M170 232 L200 264 L230 232 L222 228 L200 250 L178 228 Z" fill="#C4DCFD"/>
          <path d="M175 234 L200 259 L225 234" fill="none" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Glossy pink silk bow -->
          <path d="M200 260 L184 252 L187 270 Z M200 260 L216 252 L213 270 Z" fill="#FF8AC6"/>
          <path d="M198 263 L192 280 M202 263 L208 280" stroke="#FF74BA" stroke-width="3.2"/>
          <circle cx="200" cy="260" r="4.5" fill="#FF5CAB"/>
        </g>`;
    } else if (topId === "catHoodie") {
      sleeveStyle = { kind: "long", color: "#FFC8E2", wide: true, highlight: "#FFFFFF" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M168 232 L232 232 L235 304 L165 304 Z" fill="url(#pinkClothGrad)"/>
          <path d="M180 232 Q200 248 220 232" fill="none" stroke="${INK}" stroke-width="2.2"/>
          <line x1="200" y1="242" x2="200" y2="304" stroke="#E57EB2" stroke-width="1.8" stroke-dasharray="3 3"/>
          <path d="M190 242 L188 268 M210 242 L212 268" stroke="#FFFFFF" stroke-width="2.6"/>
          <circle cx="188" cy="270" r="3" fill="#FFF2B8"/>
          <circle cx="212" cy="270" r="3" fill="#FFF2B8"/>
          <path d="M180 282 L220 282 L224 303 L176 303 Z" fill="#FFAED6" opacity="0.7"/>
        </g>`;
    } else if (topId === "ballet") {
      sleeveStyle = { kind: "long", color: "#FFBCDD", wide: false, highlight: "#FFFFFF" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M172 234 L228 234 L227 296 L173 296 Z" fill="#FFFFFF"/>
          <path d="M170 234 L188 234 L224 288 L173 294 Z" fill="#FFC4E2"/>
          <path d="M230 234 L212 234 L176 288 L227 294 Z" fill="#FFB2D8" opacity="0.92"/>
          <path d="M173 290 L227 290" stroke="#FF78BA" stroke-width="3.2"/>
        </g>`;
    } else if (topId === "babyTee") {
      sleeveStyle = { kind: "short", color: "#FFFFFF", armWarmer: "#DEC8FF" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 232 L230 232 L228 289 L172 289 Z" fill="#FFFFFF"/>
          <path d="M186 232 Q200 242 214 232" fill="none" stroke="#D3B8FF" stroke-width="2.6"/>
          <path d="M200 272 C192 266 188 261 188 257 a5 5 0 0 1 12 -2 a5 5 0 0 1 12 2 c0 4-4 9-12 15z" fill="#FF7BBE" stroke="${INK}" stroke-width="1.8"/>
        </g>`;
    } else {
      // Default: Exact 4C Open Charcoal Biker Jacket + Cream Crop Tank + 5-Petal Navy Flower + Silver Chain + Choker + Dark Gloves!
      darkGloves = true;
      sleeveStyle = { kind: "long", color: "#323D52", wide: true, highlight: "#6C82A8" };
      torsoHtml = `
        <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
          <!-- Minimal thin dark choker -->
          <path d="M190 223 Q200 228 210 223" fill="none" stroke="${INK_DARK}" stroke-width="3.6"/>
          <!-- Clean cream cropped tank -->
          <path d="M180 233 L220 233 L222 286 L178 286 Z" fill="#FFFDF9"/>
          <!-- Delicate silver bead chain & tiny 5-petal navy flower brooch (zero brand logos!) -->
          <path d="M200 250 L200 284" stroke="#9BB0CF" stroke-width="1.8" stroke-dasharray="2 3"/>
          <g transform="translate(200 250)" fill="#2F3B4F" stroke="${INK}" stroke-width="1.1">
            <circle cx="0" cy="-4.2" r="3"/><circle cx="4" cy="-1.2" r="3"/><circle cx="2.5" cy="3.5" r="3"/>
            <circle cx="-2.5" cy="3.5" r="3"/><circle cx="-4" cy="-1.2" r="3"/>
            <circle cx="0" cy="0" r="2" fill="#D3E3FD" stroke="none"/>
          </g>
          <!-- Open cropped charcoal moto jacket lapels -->
          <path d="M170 232 L188 234 L183 288 L167 284 Z" fill="url(#charcoalGrad)"/>
          <path d="M230 232 L212 234 L217 288 L233 284 Z" fill="url(#charcoalGrad)"/>
          <!-- Collar lapels & subtle silver hardware -->
          <path d="M175 236 L186 250 L175 262 M225 236 L214 250 L225 262" fill="none" stroke="#7A90B6" stroke-width="1.8"/>
          <path d="M168 284 L161 298" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          <path d="M168 284 L161 298" stroke="#4D5C78" stroke-width="1.8" stroke-linecap="round"/>
        </g>`;
    }

    return `
      <g id="top-and-arms">
        ${renderSleeveArm(rig.lArm, sleeveStyle, darkGloves)}
        ${renderSleeveArm(rig.rArm, sleeveStyle, darkGloves)}
        ${torsoHtml}
      </g>`;
  }

  function renderHead(look, rig) {
    const ew = look.eyewear;
    const hideEyes = ew === "wearShades";
    const tilt = rig.headTilt || 0;

    return `
      <g id="head-group" transform="rotate(${tilt} 200 206)">
        <!-- Cute soft rounded ears -->
        <circle cx="122" cy="166" r="10.5" fill="#FFF1EA" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="278" cy="166" r="10.5" fill="#FFF1EA" stroke="${INK}" stroke-width="2.5"/>

        <!-- Wide plump anime-chibi face matching her exact 2026-12-19 finalized proportion -->
        <path d="M123 150 C123 98 154 74 200 74 C246 74 277 98 277 150 C277 194 246 216 200 216 C154 216 123 194 123 150 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.6"/>

        <!-- Soft dreamy rosy cheek blushes -->
        <ellipse cx="144" cy="186" rx="13" ry="6.8" fill="#FFBBD4" opacity="0.58"/>
        <ellipse cx="256" cy="186" rx="13" ry="6.8" fill="#FFBBD4" opacity="0.58"/>

        <!-- Delicate curved brows -->
        <path d="M148 134 Q164 128 178 134" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M222 134 Q236 128 252 134" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>

        <!-- Signature HUGE Powerpuff Girls Deep-Navy Luminous Round Eyes -->
        <g class="doll-eyes-blink">
          <!-- Left Eye -->
          <ellipse cx="165" cy="166" rx="22" ry="24.5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <ellipse cx="168" cy="167" rx="16.5" ry="18.8" fill="url(#irisGrad)"/>
          <ellipse cx="168" cy="166" rx="9.5" ry="11.2" fill="#18233C"/>
          <!-- Luminous bottom crescent glow inside iris -->
          <path d="M158 177 Q168 184 178 177" fill="none" stroke="#9DC3F2" stroke-width="2.8" stroke-linecap="round" opacity="0.72"/>
          <circle cx="159" cy="158" r="6.2" fill="#FFFFFF"/>
          <circle cx="174" cy="175" r="2.6" fill="#FFFFFF"/>
          <!-- Thick expressive glossy upper eyelash arch & cute outer wing -->
          <path d="M141 154 C149 138 176 138 187 153" fill="none" stroke="${INK_DARK}" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M143 153 L135 146" stroke="${INK_DARK}" stroke-width="3.2" stroke-linecap="round"/>

          <!-- Right Eye -->
          <ellipse cx="235" cy="166" rx="22" ry="24.5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <ellipse cx="232" cy="167" rx="16.5" ry="18.8" fill="url(#irisGrad)"/>
          <ellipse cx="232" cy="166" rx="9.5" ry="11.2" fill="#18233C"/>
          <path d="M222 177 Q232 184 242 177" fill="none" stroke="#9DC3F2" stroke-width="2.8" stroke-linecap="round" opacity="0.72"/>
          <circle cx="223" cy="158" r="6.2" fill="#FFFFFF"/>
          <circle cx="238" cy="175" r="2.6" fill="#FFFFFF"/>
          <path d="M213 153 C224 138 251 138 259 154" fill="none" stroke="${INK_DARK}" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M257 153 L265 146" stroke="${INK_DARK}" stroke-width="3.2" stroke-linecap="round"/>
        </g>

        <!-- Dainty cute cat mouth -->
        <path d="${hideEyes ? 'M195 196 Q201 200 206 195' : 'M192 195 Q196 200 200 196 Q204 200 208 195'}" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Sleek Center-Parted Ice-Mint Framing Front Hair (seamless crown part, feathered cheek wisps!) -->
        <g id="hair-front" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <path d="M200 60 C152 60 116 94 113 152 C110 190 118 226 128 246 C136 234 137 204 134 166 C132 132 156 102 200 90 C244 102 268 132 266 166 C263 204 264 234 272 246 C282 226 290 190 287 152 C284 94 248 60 200 60 Z" fill="url(#hairIceGrad)"/>
          <!-- Natural subtle curved center-part line at crown -->
          <path d="M200 62 Q199 76 200 90" fill="none" stroke="${INK}" stroke-width="2.1"/>
          <!-- Soft luminous white crown sheen arcs -->
          <path d="M144 88 Q168 74 189 80 M211 80 Q232 74 256 88" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.86"/>
          <path d="M126 172 Q125 206 130 232 M274 172 Q275 206 270 232" fill="none" stroke="#AAD4E0" stroke-width="1.6"/>
        </g>

        <!-- Eyewear Layer (Exact smooth rounded-oval reflective periwinkle shades!) -->
        ${renderEyewear(ew)}

        <!-- Optional Head Accessories (Headphones / Bows / Star Clips) -->
        ${renderHeadAcc(look.toggles)}
      </g>`;
  }

  function renderEyewear(ew) {
    if (ew === "none") return "";
    if (ew === "headShades") {
      return `
        <g transform="translate(0 -53)" stroke="${INK_DARK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
          <path d="M190 158 Q200 153 210 158" fill="none" stroke-width="3.6"/>
          <ellipse cx="164" cy="160" rx="26" ry="13.5" transform="rotate(-7 164 160)" fill="url(#shadesGrad)"/>
          <ellipse cx="236" cy="160" rx="26" ry="13.5" transform="rotate(7 236 160)" fill="url(#shadesGrad)"/>
          <path d="M150 154 L163 166 M160 152 L169 161 M222 154 L235 166 M232 152 L241 161" stroke="#FFFFFF" stroke-width="2.6" opacity="0.84"/>
        </g>`;
    }
    if (ew === "wearShades") {
      return `
        <g stroke="${INK_DARK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
          <path d="M126 158 L137 161 M263 161 L274 158 M190 163 Q200 159 210 163" fill="none"/>
          <ellipse cx="164" cy="164" rx="26" ry="13.5" fill="url(#shadesGrad)"/>
          <ellipse cx="236" cy="164" rx="26" ry="13.5" fill="url(#shadesGrad)"/>
          <path d="M150 158 L163 170 M160 156 L169 165 M222 158 L235 170 M232 156 L241 165" stroke="#FFFFFF" stroke-width="2.6" opacity="0.85"/>
        </g>`;
    }
    if (ew === "heartShades") {
      return `
        <g stroke="#D94592" stroke-width="2.8" stroke-linejoin="round">
          <path d="M190 162 Q200 158 210 162" fill="none"/>
          <path d="M165 182 C148 171 141 163 141 156 a12 12 0 0 1 24 -4 a12 12 0 0 1 24 4 c0 7-7 15-24 26z" fill="#FF8AC6" fill-opacity="0.62"/>
          <path d="M235 182 C218 171 211 163 211 156 a12 12 0 0 1 24 -4 a12 12 0 0 1 24 4 c0 7-7 15-24 26z" fill="#FF8AC6" fill-opacity="0.62"/>
          <path d="M150 155 L157 162 M220 155 L227 162" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        </g>`;
    }
    return "";
  }

  function renderHeadAcc(toggles) {
    let html = "";
    if (toggles.headphones) {
      html += `
        <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M118 158 C116 86 150 52 200 52 C250 52 284 86 282 158" fill="none" stroke="${INK}" stroke-width="11"/>
          <path d="M118 158 C116 86 150 52 200 52 C250 52 284 86 282 158" fill="none" stroke="#FFB4DA" stroke-width="6.5"/>
          <path d="M126 112 C144 68 170 55 200 55" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/>
          <ellipse cx="117" cy="166" rx="11" ry="18" fill="#FF9BCE"/>
          <ellipse cx="283" cy="166" rx="11" ry="18" fill="#FF9BCE"/>
          <ellipse cx="115" cy="162" rx="3.2" ry="6" fill="#FFFFFF" stroke="none" opacity="0.7"/>
          <ellipse cx="285" cy="162" rx="3.2" ry="6" fill="#FFFFFF" stroke="none" opacity="0.7"/>
        </g>`;
    }
    if (toggles.bows) {
      html += `
        <g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
          <g transform="translate(132 126) rotate(-22)">
            <path d="M-2 2 L-7 17 M2 2 L7 17" stroke="#FF74BA" stroke-width="2.8"/>
            <path d="M0 0 L-14 -9 L-12 9 Z M0 0 L14 -9 L12 9 Z" fill="#FF9CD0"/>
            <circle cx="0" cy="0" r="4" fill="#FF66B2"/>
          </g>
          <g transform="translate(268 126) rotate(22)">
            <path d="M-2 2 L-7 17 M2 2 L7 17" stroke="#FF74BA" stroke-width="2.8"/>
            <path d="M0 0 L-14 -9 L-12 9 Z M0 0 L14 -9 L12 9 Z" fill="#FF9CD0"/>
            <circle cx="0" cy="0" r="4" fill="#FF66B2"/>
          </g>
        </g>`;
    }
    if (toggles.stars) {
      html += `
        <g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
          <path d="M138 112 l3.2 6.5 7 1 -5 5 1.2 7 -6.4 -3.4 -6.4 3.4 1.2 -7 -5 -5 7 -1z" fill="#EEF6FF"/>
          <path d="M262 118 l2.8 5.6 6 .8 -4.4 4.3 1 6 -5.4 -2.9 -5.4 2.9 1 -6 -4.4 -4.3 6 -.8z" fill="#FFD1E8"/>
        </g>`;
    }
    return html;
  }

  function renderProps(toggles) {
    let html = "";
    if (toggles.latte) {
      html += `
        <g transform="translate(76 286) rotate(-10)" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
          <line x1="20" y1="-14" x2="17" y2="10" stroke="#FF82C2" stroke-width="3.6"/>
          <path d="M5 10 Q18 -3 31 10 Z" fill="#FFFFFF" opacity="0.9"/>
          <path d="M6 10 L30 10 L26 48 L10 48 Z" fill="#EED0B0"/>
          <path d="M8 24 Q18 29 28 24 L26 48 L10 48 Z" fill="#FFF9F0" stroke="none" opacity="0.72"/>
          <rect x="7" y="25" width="22" height="11" rx="2" fill="#FFB8DC"/>
          <path d="M6 10 L30 10 L26 48 L10 48 Z" fill="none"/>
        </g>`;
    }
    return html;
  }

  function buildDollSVG(look, includeBackdrop = false) {
    const rig = POSE_RIGS[look.pose] || POSE_RIGS.peace;
    const bd = BACKDROPS.find((b) => b.id === look.backdrop) || BACKDROPS[0];
    const bgRect = includeBackdrop
      ? `<rect width="400" height="500" fill="url(#exportBgGrad)"/>
         <circle cx="200" cy="240" r="170" fill="#ffffff" opacity="0.45"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" class="dressup-doll-svg" role="img" aria-label="Dress up Sheyla paper doll">
      <defs>
        <linearGradient id="exportBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bd.cA}"/><stop offset="100%" stop-color="${bd.cB}"/>
        </linearGradient>
        <linearGradient id="hairIceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EAF8FB"/><stop offset="55%" stop-color="#DCF3F8"/><stop offset="100%" stop-color="#C7E8F0"/>
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5F0"/><stop offset="100%" stop-color="#FDE8DF"/>
        </linearGradient>
        <linearGradient id="irisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#202E4A"/><stop offset="58%" stop-color="#375180"/><stop offset="100%" stop-color="#7EA6DB"/>
        </linearGradient>
        <linearGradient id="shadesGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B0CEF8"/><stop offset="52%" stop-color="#6A8CC4"/><stop offset="100%" stop-color="#3B5382"/>
        </linearGradient>
        <linearGradient id="charcoalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#404D66"/><stop offset="100%" stop-color="#273142"/>
        </linearGradient>
        <linearGradient id="denimGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D2E2F7"/><stop offset="100%" stop-color="#A8C1E5"/>
        </linearGradient>
        <linearGradient id="pinkClothGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFC2E2"/><stop offset="100%" stop-color="#FF94C8"/>
        </linearGradient>
        <linearGradient id="creamCargoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFBF5"/><stop offset="100%" stop-color="#EFE4D6"/>
        </linearGradient>
      </defs>
      ${bgRect}
      <!-- Soft blush ground shadow -->
      <ellipse cx="202" cy="468" rx="92" ry="11" fill="rgba(186, 74, 132, 0.2)"/>
      <g class="doll-breathe">
        <g transform="rotate(${rig.headTilt || 0} 200 206)">${renderHairBack(look.hair)}</g>
        ${renderLegsAndTorsoBase(rig)}
        ${renderShoes(look.shoes, rig)}
        ${renderBottom(look.bottom, rig)}
        ${renderTopAndArms(look.top, rig)}
        ${renderHead(look, rig)}
        ${renderProps(look.toggles)}
        ${rig.lArm.hand.kind === "peace" || rig.lArm.hand.kind === "wave" ? renderHand(rig.lArm.hand, look.top === "biker4c" ? "#313C50" : "#FFF1EA") : ""}
        ${rig.rArm.hand.kind === "point" ? renderHand(rig.rArm.hand, look.top === "biker4c" ? "#313C50" : "#FFF1EA") : ""}
      </g>
    </svg>`;
  }

  /* ========================================================================
     PUBLIC CONTROLLER — Mounted by app.js
     ======================================================================== */
  window.initSheylaDressUp = function initSheylaDressUp(hooks) {
    const catListEl = document.getElementById("dressupCatList");
    const stageEl = document.getElementById("charStage");
    const dollMount = document.getElementById("dressupDollMount");
    const itemsBar = document.getElementById("dressupItemsBar");
    const accBar = document.getElementById("dressupAccBar");
    const bgDotsEl = document.getElementById("dressupBgDots");
    const badgeEl = document.getElementById("charBadge");

    if (!catListEl || !dollMount || !itemsBar) return;
    if (accBar) accBar.style.display = "none";

    let look = JSON.parse(JSON.stringify(DEFAULT_LOOK));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        look = {
          ...DEFAULT_LOOK,
          ...parsed,
          toggles: { ...DEFAULT_LOOK.toggles, ...(parsed.toggles || {}) }
        };
      }
    } catch (_) {}

    let activeCat = "top";

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(look)); } catch (_) {}
    }

    function getLabel(catId, itemId) {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      const found = (ITEMS[catId] || []).find((x) => x.id === itemId);
      if (!found) return "";
      return lang === "zh" ? found.zh : found.en;
    }

    function renderBackdrop() {
      const bd = BACKDROPS.find((b) => b.id === look.backdrop) || BACKDROPS[0];
      if (stageEl) stageEl.style.background = bd.bg;
      if (bgDotsEl) {
        bgDotsEl.innerHTML = "";
        BACKDROPS.forEach((b) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = `bg-dot${b.id === look.backdrop ? " active" : ""}`;
          dot.style.background = b.dot;
          dot.title = b.label;
          dot.setAttribute("aria-label", `Backdrop: ${b.label}`);
          dot.addEventListener("click", () => {
            look.backdrop = b.id;
            saveState();
            hooks.playTone("click");
            renderBackdrop();
          });
          bgDotsEl.appendChild(dot);
        });
      }
    }

    function renderDoll(pop = false) {
      // Combine crisp hand-drawn SVG doll + real untouched companion PNGs (cat-glider & phone-pink!)
      const catImg = look.toggles.cat
        ? `<img class="stage-real-cat" src="assets/cat-glider.png" alt="Cool white sunglasses cat" />`
        : "";
      const phoneImg = look.toggles.phone
        ? `<img class="stage-real-phone" src="assets/phone-pink.png" alt="Pink Y2K flip phone" />`
        : "";

      dollMount.innerHTML = `<div class="doll-stage-inner">${phoneImg}${buildDollSVG(look, false)}${catImg}</div>`;

      if (pop) {
        dollMount.classList.remove("doll-pop");
        void dollMount.offsetWidth;
        dollMount.classList.add("doll-pop");
      }

      if (badgeEl) {
        const t = getLabel("top", look.top);
        const b = getLabel("bottom", look.bottom);
        badgeEl.textContent = `${t} × ${b}`;
      }
    }

    function renderCategories() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      catListEl.innerHTML = "";
      CATEGORIES.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `char-thumb dressup-cat-btn${c.id === activeCat ? " selected" : ""}`;
        btn.dataset.cat = c.id;
        let sub = "";
        if (c.id === "acc") {
          const onCount = Object.values(look.toggles).filter(Boolean).length + (look.eyewear !== "none" ? 1 : 0);
          sub = lang === "zh" ? `已选 ${onCount}` : `${onCount} on`;
        } else {
          sub = getLabel(c.id, look[c.id]);
        }
        btn.innerHTML = `
          <span class="dcat-ico">${c.icon}</span>
          <span class="dcat-name">${lang === "zh" ? c.zh : c.en}</span>
          <span class="dcat-worn">${sub}</span>
        `;
        btn.addEventListener("click", () => {
          activeCat = c.id;
          hooks.playTone("click");
          renderCategories();
          renderItems();
        });
        catListEl.appendChild(btn);
      });
    }

    function renderItems() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      const list = ITEMS[activeCat] || [];
      itemsBar.innerHTML = "";
      itemsBar.classList.toggle("acc-grid", activeCat === "acc");

      list.forEach((item) => {
        let isActive = false;
        if (activeCat === "acc") {
          if (item.group === "ew") isActive = look.eyewear === item.id.slice(3);
          else isActive = Boolean(look.toggles[item.id.slice(4)]);
        } else {
          isActive = look[activeCat] === item.id;
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `wardrobe-pill${isActive ? " active" : ""}`;
        btn.dataset.itemId = item.id;
        btn.innerHTML = `<i class="wp-swatch" style="background:${item.swatch}"></i><span>${lang === "zh" ? item.zh : item.en}</span>`;
        btn.addEventListener("click", (e) => {
          if (activeCat === "acc") {
            if (item.group === "ew") look.eyewear = item.id.slice(3);
            else {
              const k = item.id.slice(4);
              look.toggles[k] = !look.toggles[k];
            }
          } else {
            look[activeCat] = item.id;
          }
          saveState();
          hooks.playTone("click");
          hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 5);
          renderDoll(true);
          renderCategories();
          renderItems();
        });
        itemsBar.appendChild(btn);
      });
    }

    function randomizeLook(e) {
      ["pose", "hair", "top", "bottom", "shoes"].forEach((k) => {
        const arr = ITEMS[k];
        look[k] = arr[Math.floor(Math.random() * arr.length)].id;
      });
      const ews = ["headShades", "wearShades", "heartShades", "none"];
      look.eyewear = ews[Math.floor(Math.random() * ews.length)];
      look.toggles = {
        bows: Math.random() > 0.5,
        headphones: Math.random() > 0.65,
        stars: Math.random() > 0.55,
        cat: Math.random() > 0.25,
        phone: Math.random() > 0.65,
        latte: Math.random() > 0.65
      };
      look.backdrop = BACKDROPS[Math.floor(Math.random() * BACKDROPS.length)].id;
      saveState();
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);
      renderBackdrop();
      renderDoll(true);
      renderCategories();
      renderItems();
      hooks.showToast("🎲 随机搭配完成！♡");
    }

    function resetLook() {
      look = JSON.parse(JSON.stringify(DEFAULT_LOOK));
      saveState();
      hooks.playTone("click");
      renderBackdrop();
      renderDoll(true);
      renderCategories();
      renderItems();
      hooks.showToast("↺ 已恢复 4C 默认穿搭 ♡");
    }

    function loadImg(src) {
      return new Promise((resolve) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = src;
      });
    }

    async function saveLookPolaroid(e) {
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 14);
      const svgStr = buildDollSVG(look, true);
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const [dollImg, catImg, phoneImg] = await Promise.all([
        loadImg(url),
        look.toggles.cat ? loadImg("assets/cat-glider.png") : Promise.resolve(null),
        look.toggles.phone ? loadImg("assets/phone-pink.png") : Promise.resolve(null)
      ]);
      URL.revokeObjectURL(url);
      if (!dollImg) {
        hooks.showToast("✨ 当前穿搭已自动保存 ♡");
        return;
      }
      const c = document.createElement("canvas");
      c.width = 720;
      c.height = 900;
      const ctx = c.getContext("2d");
      ctx.drawImage(dollImg, 0, 0, 720, 900);
      if (phoneImg) {
        ctx.save();
        ctx.translate(145, 580);
        ctx.rotate(-0.15);
        ctx.drawImage(phoneImg, -65, -65, 130, 130);
        ctx.restore();
      }
      if (catImg) {
        ctx.drawImage(catImg, 515, 700, 155, 155 * (catImg.naturalHeight / catImg.naturalWidth));
      }
      const dataUrl = c.toDataURL("image/png");
      const caption = `${getLabel("top", look.top)} × ${getLabel("bottom", look.bottom)} ♡`;
      if (typeof hooks.onSavePolaroid === "function") {
        hooks.onSavePolaroid(dataUrl, caption);
      }
      hooks.showToast("📸 穿搭拍立得已存进 Photo Booth！可下载 PNG ♡");
    }

    document.getElementById("btnDressRandom")?.addEventListener("click", randomizeLook);
    document.getElementById("btnDressSave")?.addEventListener("click", saveLookPolaroid);
    document.getElementById("btnDressReset")?.addEventListener("click", resetLook);

    renderBackdrop();
    renderDoll(false);
    renderCategories();
    renderItems();

    return {
      refreshLang: () => {
        renderDoll(false);
        renderCategories();
        renderItems();
      }
    };
  };
})();
