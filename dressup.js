(() => {
  "use strict";

  /* ========================================================================
     SHEYLA Y2K DRESS-UP STUDIO (v4 — Picrew / Fine Chibi Illustration Grade)
     Upgraded fine-art rendering:
     - Multi-tier lineart (2.2px #3B4F74 exterior contour + 1.2px colored
       interior folds, hair strands, lace & stitches)
     - Sculpted organic tapered arms, sleeves, cuffs & delicate hands per pose
     - Multi-layer gemstone Powerpuff eyes with soft eyelid crease & bottom glow
     - Feathered multi-lock #DEF3F8 ice-mint hair with forehead cast shadow
     - Soft radial peach blushes, knit/denim/leather shading & lace scallops
     ======================================================================== */

  const STORAGE_KEY = "sheyla_pink_dressup_v3";
  const INK = "#3B4F74";
  const INK_DEEP = "#22304A";
  const INK_SOFT = "#637CA6";

  const BACKDROPS = [
    { id: "blush", label: "Blush Pink", dot: "#ffb8dc", bg: "linear-gradient(180deg, #ffe7f3 0%, #ffd5ea 56%, #ffc4e2 100%)", cA: "#ffe7f3", cB: "#ffc4e2" },
    { id: "mint", label: "Ice Mint", dot: "#b8ece4", bg: "linear-gradient(180deg, #eefdfa 0%, #d4f5ef 56%, #bdece4 100%)", cA: "#eefdfa", cB: "#bdece4" },
    { id: "haze", label: "Haze Blue", dot: "#bfd8fd", bg: "linear-gradient(180deg, #f2f7ff 0%, #d7e6fe 56%, #c2d9fc 100%)", cA: "#f2f7ff", cB: "#c2d9fc" },
    { id: "cream", label: "Strawberry Milk", dot: "#ffd0e4", bg: "radial-gradient(circle at 30% 25%, #fff9fc 0%, #ffe1f0 55%, #ffc7e2 100%)", cA: "#fff9fc", cB: "#ffc7e2" },
    { id: "lilac", label: "Dream Lilac", dot: "#dcc6ff", bg: "linear-gradient(180deg, #f8f2ff 0%, #eadbff 56%, #ffdcf0 100%)", cA: "#f8f2ff", cB: "#ffdcf0" }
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
      { id: "peace", en: "Peace ✌", zh: "比耶卖萌", swatch: "#D3E3FD" },
      { id: "hip", en: "Cool Hip", zh: "经典叉腰", swatch: "#FFD6EA" },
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
     SCULPTED ANATOMICAL ARM & SLEEVE POLYGONS PER POSE (ZERO SAUSAGE STROKES!)
     Each arm defines:
       - skin:     delicate tapered bare arm polygon
       - longSlv:  full tailored sleeve polygon with shoulder curve & elbow fold
       - shortSlv: cute puffed short sleeve polygon
       - cuffLine: wrist cuff accent path
       - foldLine: subtle elbow fabric crease
       - warmer:   optional Y2K knit forearm warmer polygon
       - hand:     exact wrist anchor + gesture kind
     ======================================================================== */
  const POSE_RIGS = {
    peace: {
      headTilt: 2.8,
      lLegShift: -2,
      rLegShift: 3,
      lArm: {
        skin: "M172 237 C156 244 134 244 114 231 L101 216 C97 219 95 224 98 228 L113 247 C134 259 158 258 175 249 Z",
        longSlv: "M174 234 C154 239 132 242 115 228 L104 215 C98 219 93 226 98 232 L114 252 C136 266 160 262 176 252 Z",
        shortSlv: "M174 234 C158 236 144 240 137 248 C142 257 154 261 164 257 L176 250 Z",
        warmer: "M132 243 L106 218 C101 221 97 227 101 232 L123 255 Z",
        cuffLine: "M104 217 Q100 226 104 232",
        foldLine: "M138 247 Q132 253 136 258",
        hand: { x: 95, y: 213, kind: "peace", rot: -16 },
        fg: true
      },
      rArm: {
        skin: "M228 238 C240 250 247 272 245 298 L234 297 C235 275 230 258 224 248 Z",
        longSlv: "M226 234 C244 246 254 270 250 300 L232 299 C234 276 230 258 223 248 Z",
        shortSlv: "M226 234 C240 240 248 252 247 262 C239 266 230 263 226 256 Z",
        warmer: "M234 266 L248 265 L249 298 L233 298 Z",
        cuffLine: "M233 295 Q241 298 249 295",
        foldLine: "M235 266 Q242 269 246 265",
        hand: { x: 240, y: 304, kind: "relax", rot: 8 },
        fg: false
      }
    },
    hip: {
      headTilt: -2.4,
      lLegShift: -1,
      rLegShift: 2,
      lArm: {
        skin: "M172 238 C154 248 140 266 144 282 C148 292 158 296 168 295 L168 285 C160 285 155 282 154 276 C153 266 162 254 176 248 Z",
        longSlv: "M174 234 C150 244 134 265 140 284 C144 296 156 300 168 298 L168 282 C160 282 157 278 158 272 C159 264 166 255 176 250 Z",
        shortSlv: "M174 234 C158 238 148 249 149 260 C158 264 168 262 175 253 Z",
        warmer: "M143 268 C140 280 146 293 166 296 L167 283 C156 282 153 277 155 268 Z",
        cuffLine: "M165 283 Q168 291 165 297",
        foldLine: "M143 274 Q151 273 155 278",
        hand: { x: 171, y: 291, kind: "fist", rot: 0 },
        fg: false
      },
      rArm: {
        skin: "M228 238 C240 250 246 272 243 298 L233 297 C234 275 230 258 224 248 Z",
        longSlv: "M226 234 C244 246 252 270 248 300 L231 299 C233 276 229 258 223 248 Z",
        shortSlv: "M226 234 C240 240 247 252 246 262 C238 266 230 263 226 256 Z",
        warmer: "M234 266 L247 265 L247 298 L232 298 Z",
        cuffLine: "M232 295 Q240 298 247 295",
        foldLine: "M234 266 Q241 269 245 265",
        hand: { x: 239, y: 304, kind: "relax", rot: 6 },
        fg: false
      }
    },
    wave: {
      headTilt: -3.5,
      lLegShift: -3,
      rLegShift: 4,
      lArm: {
        skin: "M172 237 C152 242 128 236 110 218 L98 202 C93 205 90 211 94 216 L108 235 C128 253 154 256 175 248 Z",
        longSlv: "M174 234 C150 238 128 234 111 216 L101 201 C94 205 89 213 94 219 L110 241 C132 259 156 260 176 250 Z",
        shortSlv: "M174 234 C158 234 144 238 138 248 C144 257 156 260 166 255 L176 249 Z",
        warmer: "M128 235 L103 204 C97 208 93 214 97 220 L120 246 Z",
        cuffLine: "M101 204 Q96 213 100 219",
        foldLine: "M134 240 Q129 247 134 252",
        hand: { x: 92, y: 199, kind: "wave", rot: -22 },
        fg: true
      },
      rArm: {
        skin: "M228 238 C246 248 260 266 256 282 C252 292 242 296 232 295 L232 285 C240 285 245 282 246 276 C247 266 238 254 224 248 Z",
        longSlv: "M226 234 C250 244 266 265 260 284 C256 296 244 300 232 298 L232 282 C240 282 243 278 242 272 C241 264 234 255 224 250 Z",
        shortSlv: "M226 234 C242 238 252 249 251 260 C242 264 232 262 225 253 Z",
        warmer: "M257 268 C260 280 254 293 234 296 L233 283 C244 282 247 277 245 268 Z",
        cuffLine: "M235 283 Q232 291 235 297",
        foldLine: "M257 274 Q249 273 245 278",
        hand: { x: 229, y: 291, kind: "fist", rot: 0 },
        fg: false
      }
    },
    sweet: {
      headTilt: 3.6,
      lLegShift: 3,
      rLegShift: -3,
      lArm: {
        skin: "M172 238 C156 252 152 274 166 289 L184 295 L186 285 L172 279 C165 270 167 256 177 248 Z",
        longSlv: "M174 234 C152 248 147 274 164 293 L184 299 L186 283 L173 277 C169 269 170 258 178 250 Z",
        shortSlv: "M174 234 C159 240 152 251 153 261 C161 265 170 262 176 254 Z",
        warmer: "M156 268 C154 280 162 292 183 297 L185 284 C172 280 168 274 168 267 Z",
        cuffLine: "M181 284 Q185 291 182 298",
        foldLine: "M156 274 Q164 273 168 278",
        hand: { x: 189, y: 292, kind: "fist", rot: 0 },
        fg: true
      },
      rArm: {
        skin: "M228 238 C244 252 248 274 234 289 L216 295 L214 285 L228 279 C235 270 233 256 223 248 Z",
        longSlv: "M226 234 C248 248 253 274 236 293 L216 299 L214 283 L227 277 C231 269 230 258 222 250 Z",
        shortSlv: "M226 234 C241 240 248 251 247 261 C239 265 230 262 224 254 Z",
        warmer: "M244 268 C246 280 238 292 217 297 L215 284 C228 280 232 274 232 267 Z",
        cuffLine: "M219 284 Q215 291 218 298",
        foldLine: "M244 274 Q236 273 232 278",
        hand: { x: 211, y: 292, kind: "fist", rot: 0 },
        fg: true
      }
    },
    runway: {
      headTilt: -4.2,
      lLegShift: -5,
      rLegShift: 7,
      lArm: {
        skin: "M172 238 C154 248 140 266 144 282 C148 292 158 296 168 295 L168 285 C160 285 155 282 154 276 C153 266 162 254 176 248 Z",
        longSlv: "M174 234 C150 244 134 265 140 284 C144 296 156 300 168 298 L168 282 C160 282 157 278 158 272 C159 264 166 255 176 250 Z",
        shortSlv: "M174 234 C158 238 148 249 149 260 C158 264 168 262 175 253 Z",
        warmer: "M143 268 C140 280 146 293 166 296 L167 283 C156 282 153 277 155 268 Z",
        cuffLine: "M165 283 Q168 291 165 297",
        foldLine: "M143 274 Q151 273 155 278",
        hand: { x: 171, y: 291, kind: "fist", rot: 0 },
        fg: false
      },
      rArm: {
        skin: "M228 237 C248 243 270 238 290 222 L298 216 C302 220 302 225 298 229 L282 243 C262 255 242 254 225 248 Z",
        longSlv: "M226 234 C248 238 270 234 289 218 L298 214 C303 219 304 226 299 231 L282 248 C260 262 240 258 224 250 Z",
        shortSlv: "M226 234 C242 234 256 239 261 249 C254 257 242 260 233 255 L224 249 Z",
        warmer: "M264 239 L295 216 C300 220 301 226 296 231 L272 250 Z",
        cuffLine: "M291 217 Q297 224 294 231",
        foldLine: "M262 244 Q267 251 263 255",
        hand: { x: 302, y: 217, kind: "point", rot: 14 },
        fg: true
      }
    }
  };

  /* ========================================================================
     FINE ILLUSTRATED LAYER RENDERERS
     ======================================================================== */
  function renderHand(hand, fill) {
    const { x, y, kind, rot = 0 } = hand;
    if (kind === "peace") {
      return `
        <g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-5 3 C-8 -1 -7 -7 -4 -8 L-9 -19 C-10 -23 -5 -24 -3 -20 L1 -7 L5 -21 C7 -25 12 -23 11 -18 L6 -1 C9 2 8 9 3 11 C-2 13 -7 9 -5 3 Z"/>
          <path d="M-3 3 Q1 0 5 4" fill="none" stroke="${INK}" stroke-width="1.4" opacity="0.72"/>
          <path d="M13 -16 l1.8 3.6 3.6 1.8 -3.6 1.8 -1.8 3.6 -1.8 -3.6 -3.6 -1.8 3.6 -1.8z" fill="#FFFFFF" stroke="${INK_SOFT}" stroke-width="1.1"/>
        </g>`;
    }
    if (kind === "wave") {
      return `
        <g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-7 4 C-10 -3 -10 -12 -6 -13 C-3 -13 -3 -7 -2 -6 C-2 -14 2 -16 4 -14 C6 -12 5 -6 5 -5 C7 -12 11 -12 11 -8 C11 -2 9 6 5 10 C0 13 -5 10 -7 4 Z"/>
          <path d="M-16 -10 Q-20 -16 -15 -22 M-22 -4 Q-25 -10 -21 -15" fill="none" stroke="${INK_SOFT}" stroke-width="1.6" opacity="0.75"/>
        </g>`;
    }
    if (kind === "point") {
      return `
        <g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-6 4 C-8 -1 -4 -6 1 -5 L15 -11 C19 -13 21 -8 17 -5 L5 2 C6 7 2 11 -3 9 C-6 8 -7 6 -6 4 Z"/>
          <path d="M22 -14 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#FFFFFF" stroke="${INK_SOFT}" stroke-width="1.1"/>
        </g>`;
    }
    return `
      <g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round">
        <path d="M-7 -2 C-8 -6 -3 -9 2 -8 C7 -7 9 -2 8 3 C7 8 1 9 -4 8 C-8 6 -9 2 -7 -2 Z"/>
      </g>`;
  }

  function renderSculptedArm(arm, style, isDarkGlove) {
    const handFill = isDarkGlove ? "url(#charcoalGrad)" : "url(#skinGrad)";
    let body = "";
    if (style.kind === "long") {
      body = `
        <path d="${arm.longSlv}" fill="${style.fill}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="${arm.foldLine}" fill="none" stroke="${style.foldColor}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>
        <path d="${arm.cuffLine}" fill="none" stroke="${style.cuffColor}" stroke-width="2.2" stroke-linecap="round"/>
      `;
    } else {
      body = `
        <path d="${arm.skin}" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
        ${style.warmerFill ? `<path d="${arm.warmer}" fill="${style.warmerFill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` : ""}
        <path d="${arm.shortSlv}" fill="${style.fill}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    }
    return `<g>${body}${arm.fg ? "" : renderHand(arm.hand, handFill)}</g>`;
  }

  /* ========================================================================
     HAIR BACK — Feathered multi-lock #DEF3F8 ice-mint chibi hair
     ======================================================================== */
  function renderHairBack(hairId) {
    if (hairId === "sleekBob") {
      return `
        <g id="hair-back" stroke-linejoin="round" stroke-linecap="round">
          <path d="M120 146 C116 86 150 56 200 56 C250 56 284 86 280 146 L286 226 C281 238 264 242 250 236 L240 242 L160 242 L150 236 C136 242 119 238 114 226 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <path d="M132 198 L268 198 L274 235 L126 235 Z" fill="url(#hairShadeGrad)" opacity="0.75"/>
          <path d="M134 188 L128 232 M266 188 L272 232 M154 206 L150 238 M246 206 L250 238" fill="none" stroke="#8EBED0" stroke-width="1.3"/>
        </g>`;
    }
    if (hairId === "highPony") {
      return `
        <g id="hair-back" stroke-linejoin="round" stroke-linecap="round">
          <!-- Cascading feathered high ponytail -->
          <path d="M214 66 C264 52 308 98 302 184 C299 224 287 264 270 286 C264 268 268 242 263 212 C259 232 253 254 244 268 C245 232 250 186 242 146 C235 118 225 98 210 88 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <path d="M258 92 C282 128 288 188 274 264 M276 116 C293 152 294 204 284 252" fill="none" stroke="#90C0D1" stroke-width="1.35"/>
          <!-- Fluffy pastel pink silk scrunchie -->
          <path d="M204 68 C210 56 226 58 230 70 C232 78 220 84 210 80 C203 78 201 73 204 68 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2"/>
          <path d="M126 144 C122 90 152 58 200 58 C248 58 278 90 274 144 L269 218 L131 218 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
        </g>`;
    }
    if (hairId === "twinTails") {
      return `
        <g id="hair-back" stroke-linejoin="round" stroke-linecap="round">
          <!-- Left feathered twin tail -->
          <path d="M124 104 C88 110 70 162 76 238 C79 272 90 298 106 310 C107 288 112 266 116 242 C119 258 122 276 128 288 C130 250 128 188 138 124 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <path d="M96 144 Q84 208 98 292 M110 156 Q104 214 114 268" fill="none" stroke="#8EBED0" stroke-width="1.3"/>
          <!-- Right feathered twin tail -->
          <path d="M276 104 C312 110 330 162 324 238 C321 272 310 298 294 310 C293 288 288 266 284 242 C281 258 278 276 272 288 C270 250 272 188 262 124 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <path d="M304 144 Q316 208 302 292 M290 156 Q296 214 286 268" fill="none" stroke="#8EBED0" stroke-width="1.3"/>
          <!-- Cute silk bow ties -->
          <g stroke="${INK}" stroke-width="1.9" fill="url(#pinkClothGrad)">
            <path d="M122 103 L105 95 L109 113 Z M122 103 L133 93 L135 109 Z"/>
            <path d="M278 103 L295 95 L291 113 Z M278 103 L267 93 L265 109 Z"/>
          </g>
          <path d="M126 144 C122 88 152 58 200 58 C248 58 278 88 274 144 L268 220 L132 220 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
        </g>`;
    }
    if (hairId === "softWaves") {
      return `
        <g id="hair-back" stroke-linejoin="round" stroke-linecap="round">
          <path d="M118 140 C114 84 148 56 200 56 C252 56 286 84 282 140 C296 172 284 202 296 238 C306 268 292 302 272 314 C256 322 246 308 236 314 C218 320 182 320 164 314 C154 308 144 322 128 314 C108 302 94 268 104 238 C116 202 104 172 118 140 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <path d="M132 228 L268 228 L278 308 L122 308 Z" fill="url(#hairShadeGrad)" opacity="0.65"/>
          <path d="M120 186 Q136 226 120 264 Q134 288 128 308 M280 186 Q264 226 280 264 Q266 288 272 308 M148 242 Q158 274 146 304 M252 242 Q242 274 254 304" fill="none" stroke="#8EBED0" stroke-width="1.35"/>
        </g>`;
    }
    const buns = hairId === "spaceBuns"
      ? `<g stroke="${INK}" stroke-width="2.3" stroke-linejoin="round">
           <circle cx="126" cy="84" r="25" fill="url(#hairIceGrad)"/>
           <path d="M112 74 Q126 65 140 76" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.88"/>
           <path d="M118 96 Q128 101 138 94" fill="none" stroke="#90C0D1" stroke-width="1.3"/>
           <circle cx="274" cy="84" r="25" fill="url(#hairIceGrad)"/>
           <path d="M260 76 Q274 65 288 74" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.88"/>
           <path d="M262 94 Q272 101 282 96" fill="none" stroke="#90C0D1" stroke-width="1.3"/>
           <path d="M132 106 Q120 120 116 138 M268 106 Q280 120 284 138" fill="none" stroke="#FF8AC6" stroke-width="3.2" stroke-linecap="round"/>
         </g>`
      : "";
    // Signature straight ice-mint long back hair with multi-lock tapered tips & delicate inner shading
    return `
      ${buns}
      <g id="hair-back" stroke-linejoin="round" stroke-linecap="round">
        <path d="M118 144 C114 86 149 56 200 56 C251 56 286 86 282 144 L293 286 C291 299 280 308 269 301 C264 312 252 311 245 300 L236 306 L164 306 L155 300 C148 311 136 312 131 301 C120 308 109 299 107 286 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
        <path d="M130 226 L270 226 L280 302 L120 302 Z" fill="url(#hairShadeGrad)" opacity="0.72"/>
        <path d="M128 192 L120 296 M272 192 L280 296 M142 238 L138 300 M258 238 L262 300 M158 256 L156 302 M242 256 L244 302" fill="none" stroke="#8EBED0" stroke-width="1.3" opacity="0.82"/>
      </g>`;
  }

  function renderLegsAndTorsoBase(rig) {
    const lx = 179 + rig.lLegShift;
    const rx = 221 + rig.rLegShift;
    return `
      <g id="body-skin" stroke-linejoin="round" stroke-linecap="round">
        <!-- Sculpted dainty chibi legs with soft inner contour -->
        <path d="M174 304 C172 340 ${lx - 13} 388 ${lx - 11} 428 L${lx + 11} 428 C${lx + 13} 388 194 342 195 308 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M226 304 C228 340 ${rx + 13} 388 ${rx + 11} 428 L${rx - 11} 428 C${rx - 13} 388 206 342 205 308 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.2"/>
        <!-- Soft warm inner-thigh & kneecap blush -->
        <ellipse cx="${lx}" cy="368" rx="6" ry="3.2" fill="url(#blushGrad)" opacity="0.72"/>
        <ellipse cx="${rx}" cy="368" rx="6" ry="3.2" fill="url(#blushGrad)" opacity="0.72"/>
        <!-- Petite dainty torso -->
        <path d="M173 233 L227 233 C226 258 224 278 225 294 C226 304 228 310 226 316 L174 316 C172 310 174 304 175 294 C176 278 174 258 173 233 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.2"/>
        <!-- Delicate clavicle hint -->
        <path d="M188 242 Q195 245 198 243 M212 242 Q205 245 202 243" fill="none" stroke="#E4B3AB" stroke-width="1.2" opacity="0.8"/>
        <!-- Slim neck + soft chin ambient cast shadow -->
        <rect x="191.5" y="208" width="17" height="27" rx="7" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M192.5 215 Q200 224 207.5 215 L207.5 222 Q200 229 192.5 222 Z" fill="#EBB4AB" opacity="0.62"/>
      </g>`;
  }

  /* ========================================================================
     SHOES — Detailed sculpted platform soles, sheen, laces, buckles & knit!
     ======================================================================== */
  function renderShoes(shoesId, rig) {
    const lx = 179 + rig.lLegShift;
    const rx = 221 + rig.rLegShift;
    if (shoesId === "legWarmers") {
      return `
        <g id="shoes-layer" stroke-linejoin="round" stroke-linecap="round">
          <!-- Slouchy ribbed knit Y2K leg warmers with folded volume & shadow -->
          <path d="M${lx - 14} 372 Q${lx - 21} 396 ${lx - 23} 418 Q${lx - 25} 428 ${lx - 20} 435 L${lx + 19} 435 Q${lx + 21} 426 ${lx + 19} 416 Q${lx + 17} 396 ${lx + 13} 372 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${lx - 18} 392 Q${lx - 1} 399 ${lx + 16} 391 M${lx - 21} 411 Q${lx - 1} 418 ${lx + 18} 410 M${lx - 21} 425 Q${lx - 1} 431 ${lx + 19} 424" fill="none" stroke="#C8BDD4" stroke-width="1.35"/>
          <path d="M${rx - 13} 372 Q${rx - 17} 396 ${rx - 19} 416 Q${rx - 21} 426 ${rx - 19} 435 L${rx + 20} 435 Q${rx + 25} 428 ${rx + 23} 418 Q${rx + 21} 396 ${rx + 14} 372 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${rx - 16} 391 Q${rx + 1} 399 ${rx + 18} 392 M${rx - 18} 410 Q${rx + 1} 418 ${rx + 21} 411 M${rx - 19} 424 Q${rx + 1} 431 ${rx + 21} 425" fill="none" stroke="#C8BDD4" stroke-width="1.35"/>
          <!-- Glossy platform Mary Janes with pink strap & silver buckle -->
          <path d="M${lx - 19} 434 L${lx + 17} 434 L${lx + 19} 454 C${lx + 19} 464 ${lx + 7} 468 ${lx - 4} 468 C${lx - 18} 468 ${lx - 25} 462 ${lx - 23} 450 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${rx - 17} 434 L${rx + 19} 434 L${rx + 23} 450 C${rx + 25} 462 ${rx + 18} 468 ${rx + 4} 468 C${rx - 7} 468 ${rx - 19} 464 ${rx - 19} 454 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${lx - 17} 441 Q${lx - 1} 445 ${lx + 15} 441 M${rx - 15} 441 Q${rx + 1} 445 ${rx + 17} 441" fill="none" stroke="#FF9BCE" stroke-width="3.2"/>
          <circle cx="${lx - 13}" cy="441" r="2.2" fill="#FFFFFF" stroke="${INK}" stroke-width="1"/>
          <circle cx="${rx + 13}" cy="441" r="2.2" fill="#FFFFFF" stroke="${INK}" stroke-width="1"/>
          <path d="M${lx - 22} 458 L${lx + 18} 458 M${rx - 18} 458 L${rx + 22} 458" stroke="#62779C" stroke-width="1.8"/>
          <ellipse cx="${lx - 10}" cy="451" rx="6" ry="2.2" fill="#FFFFFF" opacity="0.32"/>
          <ellipse cx="${rx + 10}" cy="451" rx="6" ry="2.2" fill="#FFFFFF" opacity="0.32"/>
        </g>`;
    }
    if (shoesId === "pinkKicks") {
      return `
        <g id="shoes-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M${lx - 12} 396 L${lx + 12} 396 L${lx + 13} 422 L${lx - 13} 422 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M${rx - 12} 396 L${rx + 12} 396 L${rx + 13} 422 L${rx - 13} 422 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M${lx - 12} 404 L${lx + 12} 404 M${rx - 12} 404 L${rx + 12} 404" stroke="#FFB4DA" stroke-width="2"/>
          <path d="M${lx - 15} 418 L${lx + 15} 418 L${lx + 19} 452 C${lx + 19} 463 ${lx + 6} 468 ${lx - 5} 468 C${lx - 20} 468 ${lx - 26} 460 ${lx - 23} 446 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${rx - 15} 418 L${rx + 15} 418 L${rx + 23} 446 C${rx + 26} 460 ${rx + 20} 468 ${rx + 5} 468 C${rx - 6} 468 ${rx - 19} 463 ${rx - 19} 452 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${lx - 23} 453 Q${lx - 2} 456 ${lx + 18} 453 L${lx + 17} 466 Q${lx - 3} 469 ${lx - 20} 465 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M${rx - 18} 453 Q${rx + 2} 456 ${rx + 23} 453 L${rx + 20} 465 Q${rx + 3} 469 ${rx - 17} 466 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M${lx - 8} 433 L${lx + 7} 433 M${lx - 9} 440 L${lx + 8} 440 M${lx - 10} 447 L${lx + 8} 447 M${rx - 7} 433 L${rx + 8} 433 M${rx - 8} 440 L${rx + 9} 440 M${rx - 8} 447 L${rx + 10} 447" stroke="#FFFFFF" stroke-width="2.2"/>
        </g>`;
    }
    if (shoesId === "balletFlats") {
      return `
        <g id="shoes-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M${lx - 11} 390 L${lx + 11} 406 M${lx + 11} 390 L${lx - 11} 406 M${lx - 11} 408 L${lx + 11} 424 M${lx + 11} 408 L${lx - 11} 424" stroke="#FF82C2" stroke-width="2.2"/>
          <path d="M${rx - 11} 390 L${rx + 11} 406 M${rx + 11} 390 L${rx - 11} 406 M${rx - 11} 408 L${rx + 11} 424 M${rx + 11} 408 L${rx - 11} 424" stroke="#FF82C2" stroke-width="2.2"/>
          <path d="M${lx - 14} 434 Q${lx} 446 ${lx + 14} 434 L${lx + 17} 456 C${lx + 17} 465 ${lx + 5} 468 ${lx - 4} 468 C${lx - 17} 468 ${lx - 22} 461 ${lx - 20} 450 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.1"/>
          <path d="M${rx - 14} 434 Q${rx} 446 ${rx + 14} 434 L${rx + 20} 450 C${rx + 22} 461 ${rx + 17} 468 ${rx + 4} 468 C${rx - 5} 468 ${rx - 17} 465 ${rx - 17} 456 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.1"/>
          <path d="M${lx - 2} 445 L${lx - 8} 441 L${lx - 7} 449 Z M${lx - 2} 445 L${lx + 4} 441 L${lx + 3} 449 Z" fill="#FF60B0" stroke="${INK}" stroke-width="1.1"/>
          <path d="M${rx + 2} 445 L${rx - 4} 441 L${rx - 3} 449 Z M${rx + 2} 445 L${rx + 8} 441 L${rx + 7} 449 Z" fill="#FF60B0" stroke="${INK}" stroke-width="1.1"/>
          <ellipse cx="${lx - 9}" cy="457" rx="5" ry="2" fill="#FFFFFF" opacity="0.5"/>
          <ellipse cx="${rx + 9}" cy="457" rx="5" ry="2" fill="#FFFFFF" opacity="0.5"/>
        </g>`;
    }
    if (shoesId === "furBoots") {
      return `
        <g id="shoes-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M${lx - 19} 394 Q${lx - 10} 386 ${lx} 392 Q${lx + 10} 386 ${lx + 17} 394 L${lx + 20} 452 C${lx + 20} 464 ${lx + 7} 468 ${lx - 5} 468 C${lx - 21} 468 ${lx - 26} 459 ${lx - 24} 445 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${rx - 17} 394 Q${rx - 10} 386 ${rx} 392 Q${rx + 10} 386 ${rx + 19} 394 L${rx + 24} 445 C${rx + 26} 459 ${rx + 21} 468 ${rx + 5} 468 C${rx - 7} 468 ${rx - 20} 464 ${rx - 20} 452 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M${lx - 22} 455 L${lx + 19} 455 M${rx - 19} 455 L${rx + 22} 455" stroke="#B6D2F7" stroke-width="3.2"/>
          <path d="M${lx - 18} 409 Q${lx - 8} 415 ${lx} 409 Q${lx + 8} 415 ${lx + 16} 409 M${rx - 16} 409 Q${rx - 8} 415 ${rx} 409 Q${rx + 8} 415 ${rx + 18} 409" fill="none" stroke="#C0D8F5" stroke-width="1.8"/>
        </g>`;
    }
    // Default: 4C chunky dark slate-navy platform combat boots with toe sheen & welt ridge
    return `
      <g id="shoes-layer" stroke-linejoin="round" stroke-linecap="round">
        <path d="M${lx - 15} 398 L${lx + 14} 398 L${lx + 18} 452 C${lx + 18} 463 ${lx + 6} 468 ${lx - 5} 468 C${lx - 20} 468 ${lx - 26} 460 ${lx - 23} 446 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M${rx - 14} 398 L${rx + 15} 398 L${rx + 23} 446 C${rx + 26} 460 ${rx + 20} 468 ${rx + 5} 468 C${rx - 6} 468 ${rx - 18} 463 ${rx - 18} 452 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M${lx - 22} 456 L${lx + 17} 456 M${rx - 17} 456 L${rx + 22} 456" stroke="#62779C" stroke-width="2"/>
        <path d="M${lx - 7} 413 L${lx + 5} 413 M${lx - 7} 422 L${lx + 5} 422 M${lx - 7} 431 L${lx + 5} 431 M${rx - 5} 413 L${rx + 7} 413 M${rx - 5} 422 L${rx + 7} 422 M${rx - 5} 431 L${rx + 7} 431" stroke="#8097BC" stroke-width="1.5"/>
        <ellipse cx="${lx - 10}" cy="447" rx="6.5" ry="2.4" fill="#FFFFFF" opacity="0.24"/>
        <ellipse cx="${rx + 10}" cy="447" rx="6.5" ry="2.4" fill="#FFFFFF" opacity="0.24"/>
      </g>`;
  }

  /* ========================================================================
     BOTTOMS — Sculpted pleats, lace scallops, denim folds & belt hardware!
     ======================================================================== */
  function renderBottom(bottomId, rig) {
    const lx = 179 + rig.lLegShift;
    const rx = 221 + rig.rLegShift;
    if (bottomId === "blackSkirt") {
      return `
        <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M169 302 L231 302 L252 362 Q232 371 215 366 Q200 373 185 366 Q168 371 148 362 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
          <!-- Sculpted pleated valleys & specular faces -->
          <path d="M180 312 L171 365 L178 367 L186 312 Z M200 312 L197 368 L203 368 L206 312 Z M220 312 L222 367 L229 365 L224 312 Z" fill="#1C2433" opacity="0.45"/>
          <path d="M178 313 L169 364 M194 313 L192 367 M208 313 L210 367 M223 313 L232 364" stroke="#5A6D8E" stroke-width="1.3"/>
          <!-- Crisp white Y2K studded leather belt + silver buckle -->
          <rect x="169" y="299" width="62" height="10.5" rx="3.5" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <rect x="193" y="298" width="14" height="12.5" rx="2.8" fill="#FFD1E8" stroke="${INK}" stroke-width="1.8"/>
          <circle cx="177" cy="304.2" r="1.6" fill="#95A8C7"/><circle cx="185" cy="304.2" r="1.6" fill="#95A8C7"/>
          <circle cx="215" cy="304.2" r="1.6" fill="#95A8C7"/><circle cx="223" cy="304.2" r="1.6" fill="#95A8C7"/>
          <!-- Dangling Y2K silver waist chain -->
          <path d="M210 310 Q222 326 236 316" fill="none" stroke="#DCE8FA" stroke-width="2" stroke-dasharray="2 3"/>
        </g>`;
    }
    if (bottomId === "pinkPlaid") {
      return `
        <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M169 302 L231 302 L254 364 Q234 373 216 368 Q200 375 184 368 Q166 373 146 364 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <!-- Tartan criss-cross weave + soft pleat shadow -->
          <path d="M180 304 L169 366 M194 304 L190 369 M208 304 L211 369 M222 304 L233 366" stroke="#FFFFFF" stroke-width="2.4" opacity="0.82"/>
          <path d="M163 324 L237 324 M156 344 L244 344 M151 358 L249 358" stroke="#FFFFFF" stroke-width="1.6" opacity="0.72"/>
          <path d="M161 329 L239 329 M154 349 L246 349" stroke="#EB5AA3" stroke-width="2" opacity="0.42"/>
          <path d="M177 311 L166 365 M199 311 L199 370 M221 311 L234 365" stroke="#D15896" stroke-width="1.3" opacity="0.65"/>
          <rect x="169" y="299" width="62" height="10" rx="3.2" fill="#FF8AC4" stroke="${INK}" stroke-width="2"/>
          <!-- Cute bow at waist -->
          <path d="M200 305 L191 300 L193 309 Z M200 305 L209 300 L207 309 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.3"/>
        </g>`;
    }
    if (bottomId === "creamCargo") {
      return `
        <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M168 302 L232 302 Q249 358 ${rx + 25} 428 Q${rx + 4} 433 ${rx - 17} 427 L200 340 L${lx + 17} 427 Q${lx - 4} 433 ${lx - 25} 428 Q151 358 168 302 Z" fill="url(#creamCargoGrad)" stroke="${INK}" stroke-width="2.2"/>
          <!-- Side 3D cargo pockets with flaps & pastel ribbon ties -->
          <path d="M${lx - 22} 348 L${lx - 4} 348 L${lx - 5} 376 L${lx - 23} 376 Z" fill="#EFE4D6" stroke="${INK}" stroke-width="1.8"/>
          <path d="M${lx - 22} 355 L${lx - 4} 355" stroke="${INK}" stroke-width="1.5"/>
          <path d="M${rx + 4} 348 L${rx + 22} 348 L${rx + 23} 376 L${rx + 5} 376 Z" fill="#EFE4D6" stroke="${INK}" stroke-width="1.8"/>
          <path d="M${rx + 4} 355 L${rx + 22} 355" stroke="${INK}" stroke-width="1.5"/>
          <path d="M190 308 Q200 321 210 308" fill="none" stroke="#FF8EC7" stroke-width="2.2"/>
          <path d="M${lx - 18} 392 Q${lx - 2} 399 ${lx + 13} 390 M${rx - 13} 390 Q${rx + 2} 399 ${rx + 18} 392 M${lx - 21} 418 Q${lx - 3} 424 ${lx + 15} 418 M${rx - 15} 418 Q${rx + 3} 424 ${rx + 21} 418" fill="none" stroke="#C8B7A4" stroke-width="1.5"/>
        </g>`;
    }
    if (bottomId === "denimMini") {
      return `
        <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
          <path d="M169 302 L231 302 L243 358 Q200 366 157 358 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2.2"/>
          <rect x="169" y="299" width="62" height="10.5" rx="3" fill="#D8E8FC" stroke="${INK}" stroke-width="2"/>
          <path d="M200 310 L200 360" stroke="#7A9BD0" stroke-width="1.5"/>
          <path d="M160 352 Q200 359 240 352" fill="none" stroke="#7A9BD0" stroke-width="1.3" stroke-dasharray="3 3"/>
          <path d="M174 316 Q180 329 191 327 M226 316 Q220 329 209 327" fill="none" stroke="#7A9BD0" stroke-width="1.4"/>
          <circle cx="200" cy="304.2" r="2.2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.2"/>
          <path d="M224 333 l2.5 5 5.5 .8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8z" fill="#FF92C8" stroke="${INK}" stroke-width="1.5"/>
        </g>`;
    }
    if (bottomId === "cakeSkirt") {
      return `
        <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
          <!-- Tier 3 bottom scalloped tulle -->
          <path d="M164 334 L236 334 L256 364 Q244 374 232 366 Q220 375 208 367 Q200 375 192 367 Q180 375 168 366 Q156 374 144 364 Z" fill="#FFF8FC" stroke="${INK}" stroke-width="2.1"/>
          <!-- Tier 2 middle scalloped tulle with pink ribbon trim -->
          <path d="M166 318 L234 318 L249 344 Q236 353 224 345 Q212 354 200 346 Q188 354 176 345 Q164 353 151 344 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M155 340 Q176 349 200 341 Q224 349 245 340" fill="none" stroke="#FFB2D8" stroke-width="2.2"/>
          <!-- Tier 1 top ruffle -->
          <path d="M169 302 L231 302 L241 324 Q226 332 214 325 Q200 333 186 325 Q174 332 159 324 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <rect x="169" y="299" width="62" height="8.5" rx="3.5" fill="#FFD4EA" stroke="${INK}" stroke-width="1.9"/>
          <circle cx="200" cy="303.5" r="3" fill="#FF74BA"/>
        </g>`;
    }
    // Default: Exact 4C washed hazy-blue slouchy baggy jeans with real denim wash highlights, pockets & ankle pooling!
    return `
      <g id="bottom-layer" stroke-linejoin="round" stroke-linecap="round">
        <rect x="171" y="294" width="58" height="10" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
        <!-- Slouchy wide baggy Y2K jeans silhouette (asymmetric right-boot tuck & left loose drape!) -->
        <path d="M167 302 L233 302 Q253 356 ${rx + 26} 404 Q${rx + 18} 416 ${rx - 15} 411 L200 342 L${lx + 21} 446 Q${lx - 4} 454 ${lx - 32} 442 Q144 368 167 302 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2.3"/>
        <!-- Soft thigh wash highlight + inner leg shadow -->
        <path d="M178 320 Q${lx - 11} 370 ${lx - 13} 430 M221 320 Q${rx + 10} 356 ${rx + 8} 396" fill="none" stroke="#F0F6FF" stroke-width="6" opacity="0.58"/>
        <path d="M199 342 L${lx + 19} 444 L${lx + 11} 446 L195 344 Z" fill="#8BA8D4" opacity="0.34"/>
        <!-- Waistband, pocket arcs, belt loops & organic pooling fold lines -->
        <path d="M167 311 L233 311 M200 302 L200 338" stroke="#6E90C4" stroke-width="1.5"/>
        <path d="M172 315 Q179 327 190 326 M228 315 Q221 327 210 326" fill="none" stroke="#6E90C4" stroke-width="1.4"/>
        <path d="M${lx - 20} 372 Q${lx - 3} 381 ${lx + 14} 372 M${rx - 10} 370 Q${rx + 5} 379 ${rx + 19} 370 M${lx - 25} 426 Q${lx - 3} 435 ${lx + 18} 427 M${lx - 20} 436 Q${lx - 2} 442 ${lx + 15} 436" fill="none" stroke="#6E90C4" stroke-width="1.5"/>
      </g>`;
  }

  /* ========================================================================
     TOPS & SCULPTED ARMS
     ======================================================================== */
  function renderTopAndArms(topId, rig) {
    let style = { kind: "long", fill: "url(#charcoalGrad)", foldColor: "#6B80A6", cuffColor: "#7E94BA" };
    let darkGloves = false;
    let torsoHtml = "";

    if (topId === "pinkCardi") {
      style = { kind: "long", fill: "url(#pinkClothGrad)", foldColor: "#E069A6", cuffColor: "#FFFFFF" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <!-- Lace-trimmed cream camisole underneath -->
          <path d="M175 236 L225 236 L226 296 L174 296 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M180 245 Q190 250 200 245 Q210 250 220 245" fill="none" stroke="#FFB2D8" stroke-width="1.6"/>
          <!-- Fluffy pastel-pink cardigan left & right panels + pearl buttons -->
          <path d="M170 232 L192 234 L189 296 Q178 298 167 294 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M230 232 L208 234 L211 296 Q222 298 233 294 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <circle cx="185" cy="256" r="2.6" fill="#FFFFFF" stroke="${INK_SOFT}" stroke-width="1"/>
          <circle cx="185" cy="272" r="2.6" fill="#FFFFFF" stroke="${INK_SOFT}" stroke-width="1"/>
          <circle cx="185" cy="286" r="2.6" fill="#FFFFFF" stroke="${INK_SOFT}" stroke-width="1"/>
          <!-- Tiny ruby-pink heart locket -->
          <path d="M191 236 Q200 250 209 236" fill="none" stroke="#D9A8C2" stroke-width="1.3"/>
          <path d="M200 258 C195 254 192 250 192 247 a4 4 0 0 1 8 -1.8 a4 4 0 0 1 8 1.8 c0 3-3 7-8 11z" fill="#FF66B2" stroke="${INK}" stroke-width="1.4"/>
        </g>`;
    } else if (topId === "sailor") {
      style = { kind: "short", fill: "#FFFFFF" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <path d="M169 232 L231 232 L233 302 L167 302 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <!-- Subtle shadow under sailor collar -->
          <path d="M170 236 L200 268 L230 236" fill="none" stroke="#C7D6EE" stroke-width="4" opacity="0.55"/>
          <!-- Haze-blue sailor collar with crisp double white stripes -->
          <path d="M168 231 L200 265 L232 231 L223 227 L200 251 L177 227 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2.1"/>
          <path d="M174 233 L200 260 L226 233" fill="none" stroke="#FFFFFF" stroke-width="2.1"/>
          <!-- Layered silky pink ribbon bow -->
          <path d="M198 263 L190 284 L196 286 L200 266 L204 286 L210 284 L202 263 Z" fill="#FF79BD" stroke="${INK}" stroke-width="1.5"/>
          <path d="M200 260 L183 251 Q180 260 186 270 Z M200 260 L217 251 Q220 260 214 270 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="1.8"/>
          <circle cx="200" cy="260" r="4.5" fill="#FF5CAB" stroke="${INK}" stroke-width="1.6"/>
        </g>`;
    } else if (topId === "catHoodie") {
      style = { kind: "long", fill: "url(#pinkClothGrad)", foldColor: "#E069A6", cuffColor: "#FFFFFF" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <!-- Relaxed cat-ear hood collar draping on shoulders -->
          <path d="M172 228 Q200 248 228 228 L234 242 Q200 258 166 242 Z" fill="#FFB2D8" stroke="${INK}" stroke-width="2"/>
          <path d="M167 232 L233 232 L236 304 Q200 308 164 304 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <line x1="200" y1="244" x2="200" y2="305" stroke="#DF6CA7" stroke-width="1.5" stroke-dasharray="3 3"/>
          <path d="M189 243 Q187 258 188 271 M211 243 Q213 258 212 271" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
          <circle cx="188" cy="273" r="3.4" fill="#FFF3B8" stroke="${INK}" stroke-width="1.2"/>
          <circle cx="212" cy="273" r="3.4" fill="#FFF3B8" stroke="${INK}" stroke-width="1.2"/>
          <path d="M179 281 L221 281 L225 304 L175 304 Z" fill="#FF9ED0" stroke="${INK}" stroke-width="1.6"/>
        </g>`;
    } else if (topId === "ballet") {
      style = { kind: "long", fill: "#FFC4E2", foldColor: "#E57EB2", cuffColor: "#FFFFFF" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <path d="M172 234 L228 234 L227 296 L173 296 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>
          <path d="M169 234 L190 234 L225 289 L173 295 Z" fill="#FFD1E8" stroke="${INK}" stroke-width="2.1"/>
          <path d="M231 234 L210 234 L175 289 L227 295 Z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.1"/>
          <!-- Delicate waist satin ribbon wrap & side bow -->
          <path d="M172 288 L228 288 L228 295 L172 295 Z" fill="#FF7EC0" stroke="${INK}" stroke-width="1.6"/>
          <path d="M222 291 L234 285 L232 296 Z M222 291 L228 304" fill="#FF9BCE" stroke="${INK}" stroke-width="1.4"/>
        </g>`;
    } else if (topId === "babyTee") {
      style = { kind: "short", fill: "#FFFFFF", warmerFill: "#E1CDFF" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <path d="M169 232 L231 232 L228 289 Q200 293 172 289 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M185 232 Q200 243 215 232" fill="none" stroke="#C5A6FF" stroke-width="3"/>
          <!-- Cute embroidered pixel-heart Y2K emblem -->
          <path d="M200 273 C192 266 188 261 188 257 a5 5 0 0 1 12 -2 a5 5 0 0 1 12 2 c0 4-4 9-12 16z" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="1.6"/>
          <circle cx="195" cy="257" r="1.8" fill="#FFFFFF"/>
        </g>`;
    } else {
      // Signature 4C Open Charcoal Moto Jacket + Cream Tank + 5-Petal Flower Brooch + Silver Chain + Choker!
      darkGloves = true;
      style = { kind: "long", fill: "url(#charcoalGrad)", foldColor: "#6B80A6", cuffColor: "#859CC4" };
      torsoHtml = `
        <g stroke-linejoin="round" stroke-linecap="round">
          <!-- Thin dark choker -->
          <path d="M190 223 Q200 228 210 223" fill="none" stroke="${INK_DEEP}" stroke-width="3.2"/>
          <!-- Clean cream cropped tank -->
          <path d="M179 233 L221 233 L222 286 Q200 289 178 286 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
          <!-- Silver bead chain & 5-petal navy flower brooch (zero brand logos!) -->
          <path d="M200 250 L200 284" stroke="#99AFCF" stroke-width="1.7" stroke-dasharray="2 3"/>
          <g transform="translate(200 250)" fill="#2F3B4F" stroke="${INK}" stroke-width="1">
            <circle cx="0" cy="-4.2" r="3"/><circle cx="4" cy="-1.2" r="3"/><circle cx="2.5" cy="3.5" r="3"/>
            <circle cx="-2.5" cy="3.5" r="3"/><circle cx="-4" cy="-1.2" r="3"/>
            <circle cx="0" cy="0" r="2" fill="#D3E3FD" stroke="none"/>
          </g>
          <!-- Open cropped moto jacket flaps with crisp lapels & zipper teeth -->
          <path d="M168 232 L189 234 L183 289 L165 284 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M232 232 L211 234 L217 289 L235 284 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M174 236 L186 249 L175 262 M226 236 L214 249 L225 262" fill="none" stroke="#859CC4" stroke-width="1.6"/>
          <!-- Subtle silver snap studs & waist tab -->
          <circle cx="177" cy="242" r="1.4" fill="#B8CBE6"/><circle cx="223" cy="242" r="1.4" fill="#B8CBE6"/>
          <path d="M166 283 L159 296" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M166 283 L159 296" stroke="#4F607D" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
    }

    return {
      backArms: `<g id="top-and-arms">${renderSculptedArm(rig.lArm, style, darkGloves)}${renderSculptedArm(rig.rArm, style, darkGloves)}${torsoHtml}</g>`,
      fgHands: `
        ${rig.lArm.fg ? renderHand(rig.lArm.hand, darkGloves ? "url(#charcoalGrad)" : "url(#skinGrad)") : ""}
        ${rig.rArm.fg ? renderHand(rig.rArm.hand, darkGloves ? "url(#charcoalGrad)" : "url(#skinGrad)") : ""}
      `
    };
  }

  /* ========================================================================
     HEAD, FINE GEMSTONE EYES & MULTI-STRAND ICE-MINT FRONT HAIR
     ======================================================================== */
  function renderHead(look, rig) {
    const ew = look.eyewear;
    const hideEyes = ew === "wearShades";
    const tilt = rig.headTilt || 0;

    return `
      <g id="head-group" transform="rotate(${tilt} 200 206)">
        <!-- Soft rounded ears with inner ear detail -->
        <g stroke="${INK}" stroke-width="2.2" fill="url(#skinGrad)">
          <circle cx="122" cy="167" r="10.5"/>
          <path d="M120 164 Q124 167 121 171" fill="none" stroke="#E5B2AA" stroke-width="1.4"/>
          <circle cx="278" cy="167" r="10.5"/>
          <path d="M280 164 Q276 167 279 171" fill="none" stroke="#E5B2AA" stroke-width="1.4"/>
        </g>

        <!-- Sculpted soft baby-cheek anime-chibi face -->
        <path d="M122 150 C122 98 153 74 200 74 C247 74 278 98 278 150 C278 195 246 217 200 217 C154 217 122 195 122 150 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.3"/>

        <!-- Subtle soft hair cast shadow on forehead & temples -->
        <path d="M132 128 C144 106 168 96 200 94 C232 96 256 106 268 128 C254 114 230 105 200 103 C170 105 146 114 132 128 Z" fill="#F2C9C2" opacity="0.45"/>

        <!-- Soft airbrushed radial blush cheeks -->
        <ellipse cx="143" cy="187" rx="16" ry="8.5" fill="url(#blushGrad)"/>
        <ellipse cx="257" cy="187" rx="16" ry="8.5" fill="url(#blushGrad)"/>

        <!-- Delicate double-eyelid creases & expressive eyebrows -->
        <path d="M148 133 Q164 127 178 133 M222 133 Q236 127 252 133" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M150 140 Q165 135 179 141 M221 141 Q235 135 250 140" fill="none" stroke="#C5989A" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>

        <!-- Signature HUGE Powerpuff Deep-Navy Gemstone Round Eyes -->
        <g class="doll-eyes-blink">
          <!-- Left Eye -->
          <ellipse cx="165" cy="166" rx="22.5" ry="25" fill="#FFFFFF" stroke="${INK}" stroke-width="2.1"/>
          <!-- Soft upper sclera shadow -->
          <path d="M144 157 C150 144 180 144 186 157 C176 151 154 151 144 157 Z" fill="#D8E5F8" opacity="0.72"/>
          <ellipse cx="168" cy="167" rx="17" ry="19.2" fill="url(#irisGrad)"/>
          <ellipse cx="168" cy="166" rx="9.5" ry="11.2" fill="#162038"/>
          <!-- Luminous bottom inner-iris crescent reflection -->
          <path d="M157 177 Q168 186 179 177" fill="none" stroke="#A6CEF9" stroke-width="3.2" stroke-linecap="round" opacity="0.82"/>
          <!-- Crisp twin glossy catchlights -->
          <ellipse cx="158" cy="157" rx="6.4" ry="5.6" transform="rotate(-16 158 157)" fill="#FFFFFF"/>
          <circle cx="175" cy="175" r="2.7" fill="#FFFFFF"/>
          <circle cx="166" cy="151" r="1.6" fill="#FFFFFF" opacity="0.85"/>
          <!-- Sculpted tapered upper eyelash arch + outer double-lash wings -->
          <path d="M140 155 C148 137 177 137 188 153 C178 143 151 143 140 155 Z" fill="${INK_DEEP}"/>
          <path d="M140 155 C148 138 177 138 188 153" fill="none" stroke="${INK_DEEP}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M142 153 L133 145 M144 157 L136 153" stroke="${INK_DEEP}" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Right Eye -->
          <ellipse cx="235" cy="166" rx="22.5" ry="25" fill="#FFFFFF" stroke="${INK}" stroke-width="2.1"/>
          <path d="M214 157 C220 144 250 144 256 157 C246 151 224 151 214 157 Z" fill="#D8E5F8" opacity="0.72"/>
          <ellipse cx="232" cy="167" rx="17" ry="19.2" fill="url(#irisGrad)"/>
          <ellipse cx="232" cy="166" rx="9.5" ry="11.2" fill="#162038"/>
          <path d="M221 177 Q232 186 243 177" fill="none" stroke="#A6CEF9" stroke-width="3.2" stroke-linecap="round" opacity="0.82"/>
          <ellipse cx="222" cy="157" rx="6.4" ry="5.6" transform="rotate(-16 222 157)" fill="#FFFFFF"/>
          <circle cx="239" cy="175" r="2.7" fill="#FFFFFF"/>
          <circle cx="230" cy="151" r="1.6" fill="#FFFFFF" opacity="0.85"/>
          <path d="M212 153 C223 137 252 137 260 155 C249 143 222 143 212 153 Z" fill="${INK_DEEP}"/>
          <path d="M212 153 C223 138 252 138 260 155" fill="none" stroke="${INK_DEEP}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M258 153 L267 145 M256 157 L264 153" stroke="${INK_DEEP}" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- Dainty cute cat mouth & micro nose highlight -->
        <circle cx="200" cy="183" r="1.3" fill="#E3B3AA" opacity="0.75"/>
        <path d="${hideEyes ? 'M195 196 Q201 200 206 195' : 'M192 195 Q196 200 200 196 Q204 200 208 195'}" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Multi-Lock Feathered Ice-Mint Front Hair (with delicate cheek wisps & silky angel-ring sheen!) -->
        <g id="hair-front" stroke-linejoin="round" stroke-linecap="round">
          <path d="M200 58 C150 58 114 92 111 152 C108 192 116 228 128 248 C134 238 136 220 135 196 C138 210 142 222 147 229 C143 204 139 178 138 152 C137 124 158 100 200 88 C242 100 263 124 262 152 C261 178 257 204 253 229 C258 222 262 210 265 196 C264 220 266 238 272 248 C284 228 292 192 289 152 C286 92 250 58 200 58 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.3"/>
          <!-- Delicate center-part hairline & fine inner strand lines -->
          <path d="M200 60 Q198.5 74 200 88" fill="none" stroke="${INK}" stroke-width="1.8"/>
          <path d="M126 144 Q123 188 128 232 M274 144 Q277 188 272 232 M136 122 Q132 156 135 190 M264 122 Q268 156 265 190" fill="none" stroke="#8FBED0" stroke-width="1.25" opacity="0.82"/>
          <!-- Broken silky white anime hair halo highlights -->
          <path d="M140 90 Q162 74 184 78 M190 80 L195 81 M205 81 L210 80 M216 78 Q238 74 260 90" fill="none" stroke="#FFFFFF" stroke-width="4.2" opacity="0.9"/>
          <!-- Cute tiny floating ahoge wisp at crown -->
          <path d="M200 58 Q206 47 215 50" fill="none" stroke="${INK}" stroke-width="1.8"/>
        </g>

        ${renderEyewear(ew)}
        ${renderHeadAcc(look.toggles)}
      </g>`;
  }

  function renderEyewear(ew) {
    if (ew === "none") return "";
    if (ew === "headShades") {
      return `
        <g transform="translate(0 -54)" stroke="${INK_DEEP}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <path d="M190 158 Q200 153 210 158" fill="none" stroke-width="3.4"/>
          <ellipse cx="164" cy="160" rx="26.5" ry="13.5" transform="rotate(-7 164 160)" fill="url(#shadesGrad)"/>
          <ellipse cx="236" cy="160" rx="26.5" ry="13.5" transform="rotate(7 236 160)" fill="url(#shadesGrad)"/>
          <path d="M150 154 L163 166 M160 152 L169 161 M222 154 L235 166 M232 152 L241 161" stroke="#FFFFFF" stroke-width="2.5" opacity="0.88"/>
        </g>`;
    }
    if (ew === "wearShades") {
      return `
        <g stroke="${INK_DEEP}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <path d="M126 158 L137 161 M263 161 L274 158 M190 163 Q200 159 210 163" fill="none"/>
          <ellipse cx="164" cy="164" rx="26.5" ry="13.5" fill="url(#shadesGrad)"/>
          <ellipse cx="236" cy="164" rx="26.5" ry="13.5" fill="url(#shadesGrad)"/>
          <path d="M150 158 L163 170 M160 156 L169 165 M222 158 L235 170 M232 156 L241 165" stroke="#FFFFFF" stroke-width="2.5" opacity="0.88"/>
        </g>`;
    }
    if (ew === "heartShades") {
      return `
        <g stroke="#D94592" stroke-width="2.6" stroke-linejoin="round">
          <path d="M190 162 Q200 158 210 162" fill="none"/>
          <path d="M165 182 C148 171 141 163 141 156 a12 12 0 0 1 24 -4 a12 12 0 0 1 24 4 c0 7-7 15-24 26z" fill="#FF8AC6" fill-opacity="0.58"/>
          <path d="M235 182 C218 171 211 163 211 156 a12 12 0 0 1 24 -4 a12 12 0 0 1 24 4 c0 7-7 15-24 26z" fill="#FF8AC6" fill-opacity="0.58"/>
          <path d="M150 155 L157 162 M220 155 L227 162" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        </g>`;
    }
    return "";
  }

  function renderHeadAcc(toggles) {
    let html = "";
    if (toggles.headphones) {
      html += `
        <g stroke-linejoin="round" stroke-linecap="round">
          <path d="M117 158 C115 84 150 50 200 50 C250 50 285 84 283 158" fill="none" stroke="${INK}" stroke-width="11"/>
          <path d="M117 158 C115 84 150 50 200 50 C250 50 285 84 283 158" fill="none" stroke="#FFB6DC" stroke-width="6.6"/>
          <path d="M126 110 C144 66 170 53 200 53" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.86"/>
          <ellipse cx="116" cy="166" rx="11.5" ry="18.5" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <ellipse cx="284" cy="166" rx="11.5" ry="18.5" fill="url(#pinkClothGrad)" stroke="${INK}" stroke-width="2.2"/>
          <ellipse cx="114" cy="161" rx="3.4" ry="6.2" fill="#FFFFFF" opacity="0.72"/>
          <ellipse cx="286" cy="161" rx="3.4" ry="6.2" fill="#FFFFFF" opacity="0.72"/>
        </g>`;
    }
    if (toggles.bows) {
      html += `
        <g stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">
          <g transform="translate(131 124) rotate(-24)">
            <path d="M-2 2 L-8 19 M2 2 L8 19" stroke="#FF74BA" stroke-width="2.8"/>
            <path d="M0 0 L-15 -10 Q-19 0 -13 10 Z M0 0 L15 -10 Q19 0 13 10 Z" fill="url(#pinkClothGrad)"/>
            <circle cx="0" cy="0" r="4" fill="#FF5CAB"/>
          </g>
          <g transform="translate(269 124) rotate(24)">
            <path d="M-2 2 L-8 19 M2 2 L8 19" stroke="#FF74BA" stroke-width="2.8"/>
            <path d="M0 0 L-15 -10 Q-19 0 -13 10 Z M0 0 L15 -10 Q19 0 13 10 Z" fill="url(#pinkClothGrad)"/>
            <circle cx="0" cy="0" r="4" fill="#FF5CAB"/>
          </g>
        </g>`;
    }
    if (toggles.stars) {
      html += `
        <g stroke="${INK}" stroke-width="1.7" stroke-linejoin="round">
          <path d="M138 110 l3.2 6.5 7 1 -5 5 1.2 7 -6.4 -3.4 -6.4 3.4 1.2 -7 -5 -5 7 -1z" fill="#EEF6FF"/>
          <path d="M262 116 l2.8 5.6 6 .8 -4.4 4.3 1 6 -5.4 -2.9 -5.4 2.9 1 -6 -4.4 -4.3 6 -.8z" fill="#FFD1E8"/>
          <circle cx="152" cy="102" r="3" fill="#FFFFFF"/>
        </g>`;
    }
    return html;
  }

  function renderProps(toggles) {
    if (!toggles.latte) return "";
    return `
      <g transform="translate(64 282) rotate(-10)" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <line x1="20" y1="-15" x2="17" y2="10" stroke="#FF82C2" stroke-width="3.4"/>
        <path d="M5 10 Q18 -3 31 10 Z" fill="#FFFFFF" opacity="0.92"/>
        <path d="M6 10 L30 10 L26 48 L10 48 Z" fill="#EED0B0"/>
        <path d="M8 24 Q18 29 28 24 L26 48 L10 48 Z" fill="#FFF9F0" stroke="none" opacity="0.76"/>
        <rect x="7" y="25" width="22" height="11" rx="2" fill="#FFB8DC"/>
        <path d="M6 10 L30 10 L26 48 L10 48 Z" fill="none"/>
      </g>`;
  }

  function buildDollSVG(look, includeBackdrop = false) {
    const rig = POSE_RIGS[look.pose] || POSE_RIGS.peace;
    const bd = BACKDROPS.find((b) => b.id === look.backdrop) || BACKDROPS[0];
    const armsAndTop = renderTopAndArms(look.top, rig);

    const bgRect = includeBackdrop
      ? `<rect x="24" y="22" width="352" height="464" fill="url(#exportBgGrad)"/>
         <circle cx="200" cy="245" r="165" fill="#ffffff" opacity="0.48"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 22 352 464" class="dressup-doll-svg" role="img" aria-label="Dress up Sheyla paper doll">
      <defs>
        <linearGradient id="exportBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bd.cA}"/><stop offset="100%" stop-color="${bd.cB}"/>
        </linearGradient>
        <linearGradient id="hairIceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F1FBFE"/><stop offset="48%" stop-color="#DFF5F9"/><stop offset="100%" stop-color="#C5E6EF"/>
        </linearGradient>
        <linearGradient id="hairShadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A8D3E1"/><stop offset="100%" stop-color="#C5E6EF" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF7F3"/><stop offset="100%" stop-color="#FDE9E0"/>
        </linearGradient>
        <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFAEC9" stop-opacity="0.78"/>
          <stop offset="65%" stop-color="#FFC4D8" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#FFC4D8" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="irisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1C2944"/><stop offset="56%" stop-color="#354F7E"/><stop offset="100%" stop-color="#7BA4DC"/>
        </linearGradient>
        <linearGradient id="shadesGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B6D3FA"/><stop offset="52%" stop-color="#6A8CC4"/><stop offset="100%" stop-color="#3B5382"/>
        </linearGradient>
        <linearGradient id="charcoalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#44526D"/><stop offset="55%" stop-color="#313C52"/><stop offset="100%" stop-color="#252E40"/>
        </linearGradient>
        <linearGradient id="denimGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D6E5F9"/><stop offset="58%" stop-color="#B9D0EF"/><stop offset="100%" stop-color="#A1BCE2"/>
        </linearGradient>
        <linearGradient id="pinkClothGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFCCE6"/><stop offset="58%" stop-color="#FFA6D3"/><stop offset="100%" stop-color="#F689C0"/>
        </linearGradient>
        <linearGradient id="whiteKnitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#EEF3FB"/>
        </linearGradient>
        <linearGradient id="creamCargoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFDF9"/><stop offset="100%" stop-color="#EDE1D3"/>
        </linearGradient>
      </defs>
      ${bgRect}
      <!-- Soft pastel floor shadow -->
      <ellipse cx="202" cy="469" rx="90" ry="10.5" fill="rgba(186, 74, 132, 0.2)"/>
      <g class="doll-breathe">
        <g transform="rotate(${rig.headTilt || 0} 200 206)">${renderHairBack(look.hair)}</g>
        ${renderLegsAndTorsoBase(rig)}
        ${renderShoes(look.shoes, rig)}
        ${renderBottom(look.bottom, rig)}
        ${armsAndTop.backArms}
        ${renderHead(look, rig)}
        ${renderProps(look.toggles)}
        ${armsAndTop.fgHands}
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
    const bgDotsEl = document.getElementById("dressupBgDots");
    const badgeEl = document.getElementById("charBadge");

    if (!catListEl || !dollMount || !itemsBar) return;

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
        badgeEl.textContent = `${getLabel("top", look.top)} × ${getLabel("bottom", look.bottom)}`;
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
      c.width = 704;
      c.height = 928;
      const ctx = c.getContext("2d");
      ctx.drawImage(dollImg, 0, 0, 704, 928);
      if (phoneImg) {
        ctx.save();
        ctx.translate(130, 610);
        ctx.rotate(-0.15);
        ctx.drawImage(phoneImg, -65, -65, 130, 130);
        ctx.restore();
      }
      if (catImg) {
        ctx.drawImage(catImg, 505, 725, 155, 155 * (catImg.naturalHeight / catImg.naturalWidth));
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
