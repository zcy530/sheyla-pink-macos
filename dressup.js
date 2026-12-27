(() => {
  "use strict";

  /* ========================================================================
     SHEYLA MINIMALIST DRESS-UP STUDIO (v5 — Calibrated Korean Chibi Anatomy)
     - Authentic 1.75-head Pop-Mart / Korean chibi proportion matching her
       2026-12-19 finalized IP sheet:
       * Big silky #DEF3F8 ice-mint crown volume, compact baby-cheek jaw
       * Low-set cute round glossy deep-navy eyes (~80% iris fill, zero bug-eyes)
       * Tiny dainty smile tucked right below eyes, short soft chin, tucked neck
       * Soft muted Korean pastel cloth palette (dusty rose, oat cream, washed denim)
     - Clean emoji-free minimalist UI matching 4-Cut Camera
     ======================================================================== */

  const STORAGE_KEY = "sheyla_pink_dressup_v5";
  const INK = "#415374";
  const INK_DARK = "#26324A";

  const BACKDROPS = [
    { id: "blush", label: "柔雾粉渐变", dot: "#ffb8dc", bg: "linear-gradient(180deg, #ffe7f3 0%, #ffd5ea 56%, #ffc3e1 100%)", cA: "#ffe7f3", cB: "#ffc3e1" },
    { id: "mint",  label: "冰雾绿渐变", dot: "#bcece4", bg: "linear-gradient(180deg, #eefdfa 0%, #d4f5ef 56%, #bcece4 100%)", cA: "#eefdfa", cB: "#bcece4" },
    { id: "blue",  label: "雾霾蓝渐变", dot: "#c2d9fc", bg: "linear-gradient(180deg, #f2f7ff 0%, #d8e7fe 56%, #c2d9fc 100%)", cA: "#f2f7ff", cB: "#c2d9fc" },
    { id: "lilac", label: "粉紫渐变",   dot: "#e2ccff", bg: "linear-gradient(180deg, #f8f1ff 0%, #eadbff 52%, #ffd8ee 100%)", cA: "#f8f1ff", cB: "#ffd8ee" }
  ];

  const CATEGORIES = [
    { id: "pose",   en: "Pose",   zh: "姿势" },
    { id: "hair",   en: "Hair",   zh: "发型" },
    { id: "top",    en: "Top",    zh: "上衣" },
    { id: "bottom", en: "Bottom", zh: "下装" },
    { id: "shoes",  en: "Shoes",  zh: "鞋子" },
    { id: "acc",    en: "Acc",    zh: "配饰" }
  ];

  const ITEMS = {
    pose: [
      { id: "peace",  en: "Peace",  zh: "比耶", swatch: "#d3e3fd" },
      { id: "hip",    en: "Relax",  zh: "叉腰", swatch: "#f5ccd9" },
      { id: "wave",   en: "Wave",   zh: "招手", swatch: "#d2efe9" },
      { id: "sweet",  en: "Sweet",  zh: "乖巧", swatch: "#f7e5d4" },
      { id: "point",  en: "Point",  zh: "展示", swatch: "#e4daf8" }
    ],
    hair: [
      { id: "straight",  en: "Long Straight", zh: "冰雾长直发", swatch: "#def3f8" },
      { id: "spaceBuns", en: "Space Buns",    zh: "双丸子长发", swatch: "#d2eff5" },
      { id: "twinTails", en: "Twin Tails",    zh: "长双马尾",   swatch: "#daf2f8" },
      { id: "himeLong",  en: "Hime Long",     zh: "公主切长发", swatch: "#e6f6fa" },
      { id: "softWaves", en: "Soft Waves",    zh: "长卷大波浪", swatch: "#cfecf4" },
      { id: "highPony",  en: "High Pony",     zh: "高马尾长发", swatch: "#ddf4f9" }
    ],
    top: [
      { id: "biker4c",   en: "4C Jacket",   zh: "4C 机车皮衣", swatch: "#384256" },
      { id: "pinkCardi", en: "Rose Cardi",  zh: "柔粉针织衫",  swatch: "#f2bdd2" },
      { id: "sailor",    en: "Haze Sailor", zh: "雾蓝水手服",  swatch: "#c7dbf8" },
      { id: "catHoodie", en: "Oat Hoodie",  zh: "奶油连帽衫",  swatch: "#f5ebe1" },
      { id: "ballet",    en: "Ballet Wrap", zh: "芭蕾丝带衫",  swatch: "#f6cedf" },
      { id: "babyTee",   en: "Baby Tee",    zh: "纯白短 T",    swatch: "#ffffff" }
    ],
    bottom: [
      { id: "jeans4c",    en: "4C Jeans",    zh: "4C 阔腿牛仔", swatch: "#bdd3f0" },
      { id: "blackSkirt", en: "Pleat Skirt", zh: "炭黑百褶裙",  swatch: "#3a4357" },
      { id: "pinkPlaid",  en: "Rose Plaid",  zh: "柔粉格纹裙",  swatch: "#f2bfd4" },
      { id: "creamCargo", en: "Oat Cargo",   zh: "燕麦工装裤",  swatch: "#f3eadf" },
      { id: "denimMini",  en: "Denim Mini",  zh: "浅蓝牛仔裙",  swatch: "#adc7ea" },
      { id: "cakeSkirt",  en: "Lace Skirt",  zh: "白蕾丝蓬裙",  swatch: "#ffffff" }
    ],
    shoes: [
      { id: "boots4c",     en: "4C Boots",    zh: "4C 厚底靴",   swatch: "#364054" },
      { id: "legWarmers",  en: "Leg Warmers", zh: "泡泡袜皮鞋",  swatch: "#ffffff" },
      { id: "pinkKicks",   en: "Pastel Kicks",zh: "柔粉老爹鞋",  swatch: "#f2bfd4" },
      { id: "balletFlats", en: "Ballet Flats",zh: "丝带芭蕾鞋",  swatch: "#f5cede" },
      { id: "furBoots",    en: "Snow Boots",  zh: "奶油雪地靴",  swatch: "#eef4fb" }
    ],
    acc: [
      { id: "ew:headShades",  group: "ew",  en: "Head Shades",  zh: "头顶墨镜", swatch: "#7695c7" },
      { id: "ew:wearShades",  group: "ew",  en: "Cool Shades",  zh: "戴雾蓝墨镜", swatch: "#3d5378" },
      { id: "ew:heartShades", group: "ew",  en: "Rose Glasses", zh: "浅粉圆框镜", swatch: "#f0acc8" },
      { id: "ew:none",        group: "ew",  en: "No Glasses",   zh: "无眼镜",   swatch: "#fff4ee" },
      { id: "tog:bows",       group: "tog", en: "Ribbon Bows",  zh: "粉蝴蝶结", swatch: "#f2b8d0" },
      { id: "tog:headphones", group: "tog", en: "Headphones",   zh: "头戴耳机", swatch: "#e7d8f5" },
      { id: "tog:stars",      group: "tog", en: "Star Clips",   zh: "银星发夹", swatch: "#d9e7fb" },
      { id: "tog:cat",        group: "tog", en: "Cool Cat",     zh: "墨镜白猫", swatch: "#ffffff" },
      { id: "tog:phone",      group: "tog", en: "Flip Phone",   zh: "粉翻盖机", swatch: "#f4b9d2" }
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
      phone: false
    },
    backdrop: "blush"
  };

  /* ========================================================================
     COMPACT 1.75-HEAD CHIBI RIG (viewBox="0 0 360 430", center x = 180)
     Head: y 46..218 | Torso: y 218..292 | Legs+Boots: y 288..406
     ======================================================================== */
  const POSE_RIGS = {
    peace: {
      headTilt: 2.2,
      lx: 162, rx: 198,
      lArm: {
        skin: "M154 228 C138 234 118 230 104 214 L96 204 C91 207 89 213 93 217 L106 232 C122 246 142 246 156 239 Z",
        long: "M156 225 C137 230 118 228 105 212 L97 202 C90 206 86 214 91 220 L106 238 C124 252 145 250 158 242 Z",
        short: "M156 225 C140 227 128 232 124 241 C130 249 142 251 151 245 L158 240 Z",
        cuff: "M96 205 Q92 213 96 219",
        hand: { x: 90, y: 201, kind: "peace", rot: -15 },
        fg: true
      },
      rArm: {
        skin: "M206 228 C217 239 222 258 220 280 L211 279 C212 260 208 245 203 237 Z",
        long: "M204 225 C220 236 228 258 224 282 L209 281 C211 261 207 245 202 237 Z",
        short: "M204 225 C217 231 224 242 222 251 C215 254 207 251 204 244 Z",
        cuff: "M210 278 Q217 281 223 278",
        hand: { x: 216, y: 286, kind: "relax", rot: 6 },
        fg: false
      }
    },
    hip: {
      headTilt: -2,
      lx: 162, rx: 198,
      lArm: {
        skin: "M154 228 C138 237 128 252 132 266 C136 275 145 278 154 277 L154 268 C147 268 143 265 142 260 C141 252 148 242 158 237 Z",
        long: "M156 225 C135 234 122 252 128 269 C132 279 143 282 154 280 L154 266 C147 266 144 262 145 257 C146 250 151 243 159 239 Z",
        short: "M156 225 C141 229 133 239 134 249 C142 252 151 250 157 242 Z",
        cuff: "M151 267 Q154 274 151 279",
        hand: { x: 156, y: 274, kind: "fist", rot: 0 },
        fg: false
      },
      rArm: {
        skin: "M206 228 C217 239 222 258 220 280 L211 279 C212 260 208 245 203 237 Z",
        long: "M204 225 C220 236 228 258 224 282 L209 281 C211 261 207 245 202 237 Z",
        short: "M204 225 C217 231 224 242 222 251 C215 254 207 251 204 244 Z",
        cuff: "M210 278 Q217 281 223 278",
        hand: { x: 216, y: 286, kind: "relax", rot: 6 },
        fg: false
      }
    },
    wave: {
      headTilt: -3,
      lx: 161, rx: 199,
      lArm: {
        skin: "M154 228 C136 232 116 224 102 206 L94 195 C89 198 87 204 91 209 L104 226 C120 241 140 244 156 238 Z",
        long: "M156 225 C135 228 116 222 103 204 L95 193 C88 197 84 205 89 211 L104 231 C122 246 142 248 158 240 Z",
        short: "M156 225 C140 226 128 231 124 240 C130 248 142 250 151 244 L158 239 Z",
        cuff: "M94 196 Q90 204 94 210",
        hand: { x: 88, y: 191, kind: "wave", rot: -20 },
        fg: true
      },
      rArm: {
        skin: "M206 228 C222 237 232 252 228 266 C224 275 215 278 206 277 L206 268 C213 268 217 265 218 260 C219 252 212 242 202 237 Z",
        long: "M204 225 C225 234 238 252 232 269 C228 279 217 282 206 280 L206 266 C213 266 216 262 215 257 C214 250 209 243 201 239 Z",
        short: "M204 225 C219 229 227 239 226 249 C218 252 209 250 203 242 Z",
        cuff: "M209 267 Q206 274 209 279",
        hand: { x: 204, y: 274, kind: "fist", rot: 0 },
        fg: false
      }
    },
    sweet: {
      headTilt: 3,
      lx: 164, rx: 196,
      lArm: {
        skin: "M154 228 C140 241 138 261 151 273 L166 278 L168 269 L156 264 C150 256 151 244 159 237 Z",
        long: "M156 225 C137 238 134 261 149 277 L166 282 L168 267 L157 262 C153 255 154 246 160 239 Z",
        short: "M156 225 C142 230 137 240 138 249 C145 253 153 250 158 242 Z",
        cuff: "M163 268 Q167 274 164 281",
        hand: { x: 171, y: 275, kind: "fist", rot: 0 },
        fg: true
      },
      rArm: {
        skin: "M206 228 C220 241 222 261 209 273 L194 278 L192 269 L204 264 C210 256 209 244 201 237 Z",
        long: "M204 225 C223 238 226 261 211 277 L194 282 L192 267 L203 262 C207 255 206 246 200 239 Z",
        short: "M204 225 C218 230 223 240 222 249 C215 253 207 250 202 242 Z",
        cuff: "M197 268 Q193 274 196 281",
        hand: { x: 189, y: 275, kind: "fist", rot: 0 },
        fg: true
      }
    },
    point: {
      headTilt: -3.2,
      lx: 159, rx: 202,
      lArm: {
        skin: "M154 228 C138 237 128 252 132 266 C136 275 145 278 154 277 L154 268 C147 268 143 265 142 260 C141 252 148 242 158 237 Z",
        long: "M156 225 C135 234 122 252 128 269 C132 279 143 282 154 280 L154 266 C147 266 144 262 145 257 C146 250 151 243 159 239 Z",
        short: "M156 225 C141 229 133 239 134 249 C142 252 151 250 157 242 Z",
        cuff: "M151 267 Q154 274 151 279",
        hand: { x: 156, y: 274, kind: "fist", rot: 0 },
        fg: false
      },
      rArm: {
        skin: "M206 228 C224 233 244 227 262 213 L269 208 C273 211 273 216 269 220 L254 232 C236 243 218 243 203 237 Z",
        long: "M204 225 C224 229 244 224 261 209 L269 205 C274 210 274 217 269 222 L254 237 C234 249 216 247 202 239 Z",
        short: "M204 225 C219 226 231 231 235 240 C228 248 217 250 209 244 L202 239 Z",
        cuff: "M263 208 Q268 215 266 221",
        hand: { x: 273, y: 208, kind: "point", rot: 12 },
        fg: true
      }
    }
  };

  function renderHand(hand, fill) {
    const { x, y, kind, rot = 0 } = hand;
    if (kind === "peace") {
      return `<g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-4 3 C-7 -1 -6 -6 -3 -7 L-7 -17 C-8 -20 -4 -21 -2 -18 L1 -6 L5 -19 C7 -22 11 -20 10 -16 L5 -1 C8 2 7 8 2 10 C-2 11 -6 8 -4 3 Z"/>
      </g>`;
    }
    if (kind === "wave") {
      return `<g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-6 4 C-9 -3 -9 -11 -5 -12 C-2 -12 -2 -6 -1 -5 C-1 -12 2 -14 4 -12 C6 -10 4 -5 5 -4 C7 -10 10 -10 10 -7 C10 -1 8 5 4 9 C0 11 -4 9 -6 4 Z"/>
      </g>`;
    }
    if (kind === "point") {
      return `<g transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-5 4 C-7 -1 -3 -5 1 -4 L13 -10 C17 -11 19 -7 15 -4 L4 2 C5 6 2 10 -2 8 C-5 7 -6 5 -5 4 Z"/>
      </g>`;
    }
    return `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="6.6" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
  }

  function renderArm(arm, style, isDarkGlove) {
    const handFill = isDarkGlove ? "url(#charcoalGrad)" : "url(#skinGrad)";
    const body = style.kind === "long"
      ? `<path d="${arm.long}" fill="${style.fill}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
         <path d="${arm.cuff}" fill="none" stroke="${style.cuffColor}" stroke-width="1.9" stroke-linecap="round"/>`
      : `<path d="${arm.skin}" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
         <path d="${arm.short}" fill="${style.fill}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`;
    return `<g>${body}${arm.fg ? "" : renderHand(arm.hand, handFill)}</g>`;
  }

  function renderHairBack(hairId) {
    if (hairId === "himeLong") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <!-- Ultra-long silky straight back hair with crisp hime cheek-length side locks -->
        <path d="M98 142 C94 78 130 46 180 46 C230 46 266 78 262 142 L274 342 C272 350 258 352 246 349 L114 349 C102 352 88 350 86 342 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M106 222 L254 222 L264 346 L96 346 Z" fill="url(#hairShadeGrad)" opacity="0.64"/>
        <!-- Crisp hime-cut layered side blocks -->
        <path d="M94 146 L90 226 L112 226 L115 162 Z M266 146 L270 226 L248 226 L245 162 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M108 232 L102 344 M252 232 L258 344" fill="none" stroke="#92C1D2" stroke-width="1.2"/>
      </g>`;
    }
    if (hairId === "highPony") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M196 58 C248 44 294 96 286 196 C282 246 268 296 248 326 C244 304 248 272 243 238 C239 262 233 288 224 306 C226 262 230 198 222 146 C215 114 205 92 192 80 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
        <ellipse cx="198" cy="61" rx="13" ry="8" transform="rotate(24 198 61)" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="1.9"/>
        <path d="M106 140 C102 82 134 48 180 48 C226 48 258 82 254 140 L248 214 L112 214 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
      </g>`;
    }
    if (hairId === "twinTails") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M106 98 C70 106 54 166 60 256 C63 296 74 328 90 342 C92 318 96 290 100 262 C104 282 108 302 114 318 C116 272 114 196 122 118 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M254 98 C290 106 306 166 300 256 C297 296 286 328 270 342 C268 318 264 290 260 262 C256 282 252 302 246 318 C244 272 246 196 238 118 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
        <g stroke="${INK}" stroke-width="1.8" fill="url(#roseClothGrad)">
          <path d="M104 97 L88 90 L92 106 Z M104 97 L114 88 L116 102 Z"/>
          <path d="M256 97 L272 90 L268 106 Z M256 97 L246 88 L244 102 Z"/>
        </g>
        <path d="M106 140 C102 82 134 48 180 48 C226 48 258 82 254 140 L248 214 L112 214 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
      </g>`;
    }
    if (hairId === "softWaves") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M98 138 C94 78 130 46 180 46 C230 46 266 78 262 138 C276 176 266 212 278 254 C288 292 274 334 252 346 C237 354 228 338 216 344 C198 350 162 350 144 344 C132 338 123 354 108 346 C86 334 72 292 82 254 C94 212 84 176 98 138 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M110 228 L250 228 L262 340 L98 340 Z" fill="url(#hairShadeGrad)" opacity="0.62"/>
        <path d="M102 186 Q116 234 100 282 Q114 314 106 338 M258 186 Q244 234 260 282 Q246 314 254 338" fill="none" stroke="#90C0D1" stroke-width="1.2"/>
      </g>`;
    }
    const buns = hairId === "spaceBuns"
      ? `<g stroke="${INK}" stroke-width="2.1">
           <circle cx="106" cy="76" r="23" fill="url(#hairIceGrad)"/>
           <path d="M94 67 Q106 59 118 68" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.88"/>
           <circle cx="254" cy="76" r="23" fill="url(#hairIceGrad)"/>
           <path d="M242 68 Q254 59 266 67" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.88"/>
         </g>`
      : "";
    // Lush sleek waist-to-hip long straight ice-mint hair curtain with soft tapered straight ends!
    return `${buns}<g stroke-linejoin="round" stroke-linecap="round">
      <path d="M98 142 C94 78 130 46 180 46 C230 46 266 78 262 142 L276 322 C275 336 266 344 256 338 C252 346 244 348 237 339 L226 344 L134 344 L123 339 C116 348 108 346 104 338 C94 344 85 336 84 322 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M108 220 L252 220 L264 340 L96 340 Z" fill="url(#hairShadeGrad)" opacity="0.65"/>
      <path d="M107 186 L96 332 M253 186 L264 332 M122 238 L116 336 M238 238 L244 336 M138 266 L135 338 M222 266 L225 338" fill="none" stroke="#92C1D2" stroke-width="1.2" opacity="0.78"/>
    </g>`;
  }

  function renderBody(rig) {
    const { lx, rx } = rig;
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <!-- Cute compact chibi legs -->
      <path d="M158 288 C156 320 ${lx - 11} 352 ${lx - 10} 378 L${lx + 10} 378 C${lx + 11} 352 175 322 176 292 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>
      <path d="M202 288 C204 320 ${rx + 11} 352 ${rx + 10} 378 L${rx - 10} 378 C${rx - 11} 352 185 322 184 292 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>
      <!-- Compact torso & tiny tucked neck -->
      <path d="M156 226 L204 226 C203 248 202 268 203 284 L203 295 L157 295 L157 284 C158 268 157 248 156 226 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>
      <rect x="172" y="210" width="16" height="19" rx="6" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>
      <path d="M173 215 Q180 222 187 215 L187 221 Q180 226 173 221 Z" fill="#EBB6AD" opacity="0.58"/>
    </g>`;
  }

  function renderShoes(shoesId, rig) {
    const { lx, rx } = rig;
    if (shoesId === "legWarmers") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M${lx - 12} 336 Q${lx - 19} 360 ${lx - 19} 382 L${lx + 16} 382 Q${lx + 16} 360 ${lx + 12} 336 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${lx - 16} 354 Q${lx - 1} 360 ${lx + 14} 353 M${lx - 18} 370 Q${lx - 1} 375 ${lx + 15} 369" fill="none" stroke="#CEC4D6" stroke-width="1.2"/>
        <path d="M${rx - 12} 336 Q${rx - 16} 360 ${rx - 16} 382 L${rx + 19} 382 Q${rx + 19} 360 ${rx + 12} 336 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${rx - 14} 353 Q${rx + 1} 360 ${rx + 16} 354 M${rx - 15} 369 Q${rx + 1} 375 ${rx + 18} 370" fill="none" stroke="#CEC4D6" stroke-width="1.2"/>
        <path d="M${lx - 16} 381 L${lx + 15} 381 L${lx + 17} 398 C${lx + 17} 406 ${lx + 6} 409 ${lx - 4} 409 C${lx - 16} 409 ${lx - 22} 404 ${lx - 20} 394 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${rx - 15} 381 L${rx + 16} 381 L${rx + 20} 394 C${rx + 22} 404 ${rx + 16} 409 ${rx + 4} 409 C${rx - 6} 409 ${rx - 17} 406 ${rx - 17} 398 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${lx - 15} 388 Q${lx} 391 ${lx + 13} 388 M${rx - 13} 388 Q${rx} 391 ${rx + 15} 388" fill="none" stroke="#F0B0CC" stroke-width="2.6"/>
      </g>`;
    }
    if (shoesId === "pinkKicks") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <rect x="${lx - 11}" y="352" width="22" height="22" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <rect x="${rx - 11}" y="352" width="22" height="22" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <path d="M${lx - 13} 370 L${lx + 13} 370 L${lx + 16} 396 C${lx + 16} 405 ${lx + 5} 409 ${lx - 5} 409 C${lx - 18} 409 ${lx - 23} 402 ${lx - 20} 391 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${rx - 13} 370 L${rx + 13} 370 L${rx + 20} 391 C${rx + 23} 402 ${rx + 18} 409 ${rx + 5} 409 C${rx - 5} 409 ${rx - 16} 405 ${rx - 16} 396 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${lx - 20} 397 Q${lx - 2} 400 ${lx + 16} 397 L${lx + 15} 407 Q${lx - 3} 410 ${lx - 18} 407 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>
        <path d="M${rx - 16} 397 Q${rx + 2} 400 ${rx + 20} 397 L${rx + 18} 407 Q${rx + 3} 410 ${rx - 15} 407 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>
      </g>`;
    }
    if (shoesId === "balletFlats") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M${lx - 9} 352 L${lx + 9} 368 M${lx + 9} 352 L${lx - 9} 368 M${rx - 9} 352 L${rx + 9} 368 M${rx + 9} 352 L${rx - 9} 368" stroke="#E89EBC" stroke-width="2"/>
        <path d="M${lx - 12} 381 Q${lx} 391 ${lx + 12} 381 L${lx + 14} 399 C${lx + 14} 407 ${lx + 4} 409 ${lx - 4} 409 C${lx - 15} 409 ${lx - 19} 403 ${lx - 17} 394 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${rx - 12} 381 Q${rx} 391 ${rx + 12} 381 L${rx + 17} 394 C${rx + 19} 403 ${rx + 15} 409 ${rx + 4} 409 C${rx - 4} 409 ${rx - 14} 407 ${rx - 14} 399 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
      </g>`;
    }
    if (shoesId === "furBoots") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M${lx - 16} 350 Q${lx} 343 ${lx + 15} 350 L${lx + 17} 396 C${lx + 17} 406 ${lx + 5} 409 ${lx - 5} 409 C${lx - 18} 409 ${lx - 23} 402 ${lx - 21} 391 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${rx - 15} 350 Q${rx} 343 ${rx + 16} 350 L${rx + 21} 391 C${rx + 23} 402 ${rx + 18} 409 ${rx + 5} 409 C${rx - 5} 409 ${rx - 17} 406 ${rx - 17} 396 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M${lx - 20} 398 L${lx + 16} 398 M${rx - 16} 398 L${rx + 20} 398" stroke="#C0D6F4" stroke-width="2.6"/>
      </g>`;
    }
    // 4C Chunky Dark Platform Boots
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <path d="M${lx - 13} 352 L${lx + 12} 352 L${lx + 15} 396 C${lx + 15} 406 ${lx + 5} 409 ${lx - 5} 409 C${lx - 18} 409 ${lx - 23} 402 ${lx - 20} 391 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2"/>
      <path d="M${rx - 12} 352 L${rx + 13} 352 L${rx + 20} 391 C${rx + 23} 402 ${rx + 18} 409 ${rx + 5} 409 C${rx - 5} 409 ${rx - 15} 406 ${rx - 15} 396 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2"/>
      <path d="M${lx - 19} 399 L${lx + 14} 399 M${rx - 14} 399 L${rx + 19} 399" stroke="#607394" stroke-width="1.8"/>
      <ellipse cx="${lx - 9}" cy="392" rx="5.5" ry="2" fill="#FFFFFF" opacity="0.22"/>
      <ellipse cx="${rx + 9}" cy="392" rx="5.5" ry="2" fill="#FFFFFF" opacity="0.22"/>
    </g>`;
  }

  function renderBottom(bottomId, rig) {
    const { lx, rx } = rig;
    if (bottomId === "blackSkirt") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M153 284 L207 284 L224 334 Q202 341 180 338 Q158 341 136 334 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M162 293 L154 335 M180 293 L180 338 M198 293 L206 335" stroke="#5A6C8B" stroke-width="1.3"/>
        <rect x="153" y="282" width="54" height="9" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <rect x="174" y="281" width="12" height="11" rx="2.5" fill="#F2CEDE" stroke="${INK}" stroke-width="1.6"/>
      </g>`;
    }
    if (bottomId === "pinkPlaid") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M153 284 L207 284 L225 335 Q202 342 180 339 Q158 342 135 335 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M162 286 L152 336 M174 286 L171 338 M186 286 L189 338 M198 286 L208 336" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>
        <path d="M148 304 L212 304 M142 320 L218 320" stroke="#FFFFFF" stroke-width="1.5" opacity="0.72"/>
        <path d="M146 309 L214 309 M140 325 L220 325" stroke="#D582A6" stroke-width="1.6" opacity="0.45"/>
        <rect x="153" y="282" width="54" height="8.5" rx="3" fill="#E9A8C3" stroke="${INK}" stroke-width="1.9"/>
      </g>`;
    }
    if (bottomId === "creamCargo") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M152 284 L208 284 Q223 328 ${rx + 21} 378 Q${rx + 3} 383 ${rx - 14} 377 L180 316 L${lx + 14} 377 Q${lx - 3} 383 ${lx - 21} 378 Q137 328 152 284 Z" fill="url(#oatGrad)" stroke="${INK}" stroke-width="2.1"/>
        <rect x="${lx - 19}" y="320" width="14" height="20" rx="3.5" fill="#EBE0D3" stroke="${INK}" stroke-width="1.6"/>
        <rect x="${rx + 5}" y="320" width="14" height="20" rx="3.5" fill="#EBE0D3" stroke="${INK}" stroke-width="1.6"/>
        <path d="M172 290 Q180 300 188 290" fill="none" stroke="#E5A2BE" stroke-width="2"/>
      </g>`;
    }
    if (bottomId === "denimMini") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M153 284 L207 284 L217 330 Q180 337 143 330 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2.1"/>
        <rect x="153" y="282" width="54" height="9" rx="3" fill="#D8E8FC" stroke="${INK}" stroke-width="1.9"/>
        <path d="M180 291 L180 333 M146 324 Q180 330 214 324" fill="none" stroke="#7A9BD0" stroke-width="1.3" stroke-dasharray="3 3"/>
      </g>`;
    }
    if (bottomId === "cakeSkirt") {
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M148 310 L212 310 L228 336 Q216 344 204 337 Q192 345 180 338 Q168 345 156 337 Q144 344 132 336 Z" fill="#FFF9FC" stroke="${INK}" stroke-width="2"/>
        <path d="M150 296 L210 296 L221 318 Q208 326 196 319 Q180 327 164 319 Q152 326 139 318 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <path d="M153 284 L207 284 L214 302 Q198 309 180 303 Q162 309 146 302 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <rect x="153" y="282" width="54" height="7.5" rx="3" fill="#F4C7DA" stroke="${INK}" stroke-width="1.8"/>
      </g>`;
    }
    // Signature 4C Baggy Hazy-Blue Low-Rise Jeans (asymmetric right boot tuck + loose left drape!)
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <rect x="155" y="278" width="50" height="9" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
      <path d="M151 285 L209 285 Q227 326 ${rx + 22} 360 Q${rx + 14} 370 ${rx - 13} 365 L180 318 L${lx + 17} 392 Q${lx - 4} 398 ${lx - 26} 388 Q132 334 151 285 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2.1"/>
      <path d="M161 300 Q${lx - 9} 340 ${lx - 11} 378 M198 300 Q${rx + 8} 328 ${rx + 6} 354" fill="none" stroke="#EFF5FF" stroke-width="5" opacity="0.58"/>
      <path d="M151 293 L209 293 M180 285 L180 314" stroke="#7697C9" stroke-width="1.4"/>
      <path d="M${lx - 17} 342 Q${lx - 2} 349 ${lx + 11} 342 M${rx - 9} 340 Q${rx + 4} 347 ${rx + 16} 340 M${lx - 20} 376 Q${lx - 2} 383 ${lx + 14} 377" fill="none" stroke="#7697C9" stroke-width="1.4"/>
    </g>`;
  }

  function renderTop(topId, rig) {
    let style = { kind: "long", fill: "url(#charcoalGrad)", cuffColor: "#7F94B8" };
    let darkGloves = false;
    let torso = "";

    if (topId === "pinkCardi") {
      style = { kind: "long", fill: "url(#roseClothGrad)", cuffColor: "#FFFFFF" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M158 228 L202 228 L203 280 L157 280 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <path d="M154 225 L173 227 L170 281 Q161 283 151 279 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M206 225 L187 227 L190 281 Q199 283 209 279 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2.1"/>
        <circle cx="167" cy="248" r="2.2" fill="#FFFFFF" stroke="${INK}" stroke-width="0.9"/>
        <circle cx="167" cy="264" r="2.2" fill="#FFFFFF" stroke="${INK}" stroke-width="0.9"/>
      </g>`;
    } else if (topId === "sailor") {
      style = { kind: "short", fill: "#FFFFFF" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M153 225 L207 225 L208 286 L152 286 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M152 224 L180 254 L208 224 L200 220 L180 241 L160 220 Z" fill="url(#denimGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M158 226 L180 249 L202 226" fill="none" stroke="#FFFFFF" stroke-width="1.9"/>
        <path d="M180 250 L166 243 Q163 250 168 258 Z M180 250 L194 243 Q197 250 192 258 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="1.7"/>
        <circle cx="180" cy="250" r="3.8" fill="#E397B8" stroke="${INK}" stroke-width="1.4"/>
      </g>`;
    } else if (topId === "catHoodie") {
      style = { kind: "long", fill: "url(#oatGrad)", cuffColor: "#FFFFFF" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M151 225 L209 225 L212 288 Q180 292 148 288 Z" fill="url(#oatGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M161 225 Q180 240 199 225" fill="none" stroke="${INK}" stroke-width="1.9"/>
        <path d="M170 236 L169 258 M190 236 L191 258" stroke="#FFFFFF" stroke-width="2.4"/>
        <path d="M162 266 L198 266 L201 288 L159 288 Z" fill="#EAE0D4" stroke="${INK}" stroke-width="1.5"/>
      </g>`;
    } else if (topId === "ballet") {
      style = { kind: "long", fill: "url(#roseClothGrad)", cuffColor: "#FFFFFF" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M156 227 L204 227 L203 280 L157 280 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
        <path d="M153 226 L172 226 L202 275 L156 279 Z" fill="#F8D6E4" stroke="${INK}" stroke-width="2"/>
        <path d="M207 226 L188 226 L158 275 L204 279 Z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
        <path d="M156 274 L204 274 L204 280 L156 280 Z" fill="#E69BBA" stroke="${INK}" stroke-width="1.5"/>
      </g>`;
    } else if (topId === "babyTee") {
      style = { kind: "short", fill: "#FFFFFF" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M154 225 L206 225 L204 276 Q180 280 156 276 Z" fill="url(#whiteKnitGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M168 225 Q180 234 192 225" fill="none" stroke="#E9A8C3" stroke-width="2.4"/>
        <path d="M180 262 C174 257 171 253 171 250 a4 4 0 0 1 9 -1.5 a4 4 0 0 1 9 1.5 c0 3-3 7-9 12z" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="1.4"/>
      </g>`;
    } else {
      // Exact 4C Open Charcoal Moto Jacket + Cream Crop Tank + 5-Petal Navy Flower Brooch
      darkGloves = true;
      style = { kind: "long", fill: "url(#charcoalGrad)", cuffColor: "#859BC0" };
      torso = `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M171 217 Q180 222 189 217" fill="none" stroke="${INK_DARK}" stroke-width="3"/>
        <path d="M162 226 L198 226 L199 275 Q180 278 161 275 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.9"/>
        <path d="M180 241 L180 273" stroke="#99AFCF" stroke-width="1.5" stroke-dasharray="2 3"/>
        <g transform="translate(180 241)" fill="#323D52" stroke="${INK}" stroke-width="0.9">
          <circle cx="0" cy="-3.6" r="2.6"/><circle cx="3.4" cy="-1.1" r="2.6"/><circle cx="2.1" cy="3" r="2.6"/>
          <circle cx="-2.1" cy="3" r="2.6"/><circle cx="-3.4" cy="-1.1" r="2.6"/>
          <circle cx="0" cy="0" r="1.7" fill="#D3E3FD" stroke="none"/>
        </g>
        <path d="M152 225 L171 227 L166 276 L149 272 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M208 225 L189 227 L194 276 L211 272 Z" fill="url(#charcoalGrad)" stroke="${INK}" stroke-width="2.1"/>
        <path d="M157 229 L168 241 L158 252 M203 229 L192 241 L202 252" fill="none" stroke="#859BC0" stroke-width="1.4"/>
      </g>`;
    }

    return {
      backArms: `<g>${renderArm(rig.lArm, style, darkGloves)}${renderArm(rig.rArm, style, darkGloves)}${torso}</g>`,
      fgHands: `${rig.lArm.fg ? renderHand(rig.lArm.hand, darkGloves ? "url(#charcoalGrad)" : "url(#skinGrad)") : ""}${rig.rArm.fg ? renderHand(rig.rArm.hand, darkGloves ? "url(#charcoalGrad)" : "url(#skinGrad)") : ""}`
    };
  }

  /* ========================================================================
     CALIBRATED ADORABLE CHIBI HEAD (Low-set glossy round eyes + short jaw!)
     ======================================================================== */
  function renderHead(look, rig) {
    const ew = look.eyewear;
    const tilt = rig.headTilt || 0;

    return `
      <g transform="rotate(${tilt} 180 202)">
        <!-- Subtle tiny ears tucked softly near hair -->
        <circle cx="111" cy="180" r="7.5" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>
        <circle cx="249" cy="180" r="7.5" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2"/>

        <!-- Compact baby-soft round chibi face (plump lower cheeks, short cute chin!) -->
        <path d="M112 162 C112 108 139 82 180 82 C221 82 248 108 248 162 C248 198 220 216 180 216 C140 216 112 198 112 162 Z" fill="url(#skinGrad)" stroke="${INK}" stroke-width="2.1"/>

        <!-- Soft subtle forehead shadow beneath crown hair -->
        <path d="M122 138 C134 118 156 108 180 106 C204 108 226 118 238 138 C224 124 204 115 180 113 C156 115 136 124 122 138 Z" fill="#F2CAC2" opacity="0.4"/>

        <!-- Soft airbrushed radial blush cheeks right below outer eyes -->
        <ellipse cx="130" cy="193" rx="14" ry="7.2" fill="url(#blushGrad)"/>
        <ellipse cx="230" cy="193" rx="14" ry="7.2" fill="url(#blushGrad)"/>

        <!-- Soft curved brows -->
        <path d="M138 152 Q151 147 162 152 M198 152 Q209 147 222 152" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>

        <!-- CALIBRATED ADORABLE POWERPUFF GLOSSY ROUND EYES (~80% dark-navy iris, low-set!) -->
        <g class="doll-eyes-blink">
          <!-- Left Eye -->
          <ellipse cx="149" cy="177" rx="19" ry="18.2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
          <ellipse cx="151.5" cy="177.5" rx="14.5" ry="14.4" fill="url(#irisGrad)"/>
          <ellipse cx="151.5" cy="177" rx="8.6" ry="9" fill="#172036"/>
          <path d="M143 185 Q151.5 191 160 185" fill="none" stroke="#A6CEF9" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
          <circle cx="145" cy="171" r="5" fill="#FFFFFF"/>
          <circle cx="157" cy="183" r="2.1" fill="#FFFFFF"/>
          <path d="M128 170 C135 156 160 156 169 169" fill="none" stroke="${INK_DARK}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M130 169 L123 163" stroke="${INK_DARK}" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Right Eye -->
          <ellipse cx="211" cy="177" rx="19" ry="18.2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.9"/>
          <ellipse cx="208.5" cy="177.5" rx="14.5" ry="14.4" fill="url(#irisGrad)"/>
          <ellipse cx="208.5" cy="177" rx="8.6" ry="9" fill="#172036"/>
          <path d="M200 185 Q208.5 191 217 185" fill="none" stroke="#A6CEF9" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
          <circle cx="203" cy="171" r="5" fill="#FFFFFF"/>
          <circle cx="215" cy="183" r="2.1" fill="#FFFFFF"/>
          <path d="M191 169 C200 156 225 156 232 170" fill="none" stroke="${INK_DARK}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M230 169 L237 163" stroke="${INK_DARK}" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- Microscopic cute dainty smile tucked right below eyes -->
        <path d="${ew === 'wearShades' ? 'M176 198 Q180 201 184 198' : 'M174 197 Q177 201 180 198 Q183 201 186 197'}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Big Silky Center-Parted Ice-Mint Front Hair (generous crown volume!) -->
        <g stroke-linejoin="round" stroke-linecap="round">
          <path d="M180 48 C130 48 94 84 91 148 C89 188 97 224 108 242 C115 232 117 214 116 192 C119 205 123 216 128 222 C124 198 120 174 120 150 C120 124 142 104 180 93 C218 104 240 124 240 150 C240 174 236 198 232 222 C237 216 241 205 244 192 C243 214 245 232 252 242 C263 224 271 188 269 148 C266 84 230 48 180 48 Z" fill="url(#hairIceGrad)" stroke="${INK}" stroke-width="2.1"/>
          <path d="M180 50 Q179 70 180 93" fill="none" stroke="${INK}" stroke-width="1.6"/>
          <path d="M107 142 Q104 184 109 226 M253 142 Q256 184 251 226" fill="none" stroke="#92C1D2" stroke-width="1.2" opacity="0.8"/>
          <path d="M122 82 Q144 65 166 70 M194 70 Q216 65 238 82" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.9"/>
        </g>

        ${renderEyewear(ew)}
        ${renderHeadAcc(look.toggles)}
      </g>`;
  }

  function renderEyewear(ew) {
    if (ew === "none") return "";
    if (ew === "headShades") {
      return `<g transform="translate(0 -66)" stroke="${INK_DARK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M170 166 Q180 161 190 166" fill="none" stroke-width="3.2"/>
        <ellipse cx="146" cy="168" rx="25" ry="12.5" transform="rotate(-7 146 168)" fill="url(#shadesGrad)"/>
        <ellipse cx="214" cy="168" rx="25" ry="12.5" transform="rotate(7 214 168)" fill="url(#shadesGrad)"/>
        <path d="M133 163 L145 174 M142 161 L150 169 M201 163 L213 174 M210 161 L218 169" stroke="#FFFFFF" stroke-width="2.3" opacity="0.88"/>
      </g>`;
    }
    if (ew === "wearShades") {
      return `<g stroke="${INK_DARK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M114 172 L123 175 M237 175 L246 172 M170 176 Q180 172 190 176" fill="none"/>
        <ellipse cx="146" cy="177" rx="25" ry="12.5" fill="url(#shadesGrad)"/>
        <ellipse cx="214" cy="177" rx="25" ry="12.5" fill="url(#shadesGrad)"/>
        <path d="M133 172 L145 183 M142 170 L150 178 M201 172 L213 183 M210 170 L218 178" stroke="#FFFFFF" stroke-width="2.3" opacity="0.88"/>
      </g>`;
    }
    // Rose sheer round Y2K glasses
    return `<g stroke="#CF7FA3" stroke-width="2.2" fill="rgba(246, 198, 220, 0.36)">
      <path d="M169 176 Q180 172 191 176" fill="none"/>
      <ellipse cx="148" cy="177" rx="22" ry="16"/>
      <ellipse cx="212" cy="177" rx="22" ry="16"/>
      <path d="M134 171 L141 178 M198 171 L205 178" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }

  function renderHeadAcc(toggles) {
    let html = "";
    if (toggles.headphones) {
      html += `<g stroke-linejoin="round" stroke-linecap="round">
        <path d="M97 166 C95 82 130 42 180 42 C230 42 265 82 263 166" fill="none" stroke="${INK}" stroke-width="10"/>
        <path d="M97 166 C95 82 130 42 180 42 C230 42 265 82 263 166" fill="none" stroke="#F4C4D8" stroke-width="6"/>
        <ellipse cx="96" cy="174" rx="10.5" ry="17" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="264" cy="174" rx="10.5" ry="17" fill="url(#roseClothGrad)" stroke="${INK}" stroke-width="2"/>
      </g>`;
    }
    if (toggles.bows) {
      html += `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
        <g transform="translate(110 120) rotate(-24)">
          <path d="M-2 2 L-7 16 M2 2 L7 16" stroke="#E094B5" stroke-width="2.4"/>
          <path d="M0 0 L-13 -9 Q-16 0 -11 9 Z M0 0 L13 -9 Q16 0 11 9 Z" fill="url(#roseClothGrad)"/>
          <circle cx="0" cy="0" r="3.5" fill="#DD89AE"/>
        </g>
        <g transform="translate(250 120) rotate(24)">
          <path d="M-2 2 L-7 16 M2 2 L7 16" stroke="#E094B5" stroke-width="2.4"/>
          <path d="M0 0 L-13 -9 Q-16 0 -11 9 Z M0 0 L13 -9 Q16 0 11 9 Z" fill="url(#roseClothGrad)"/>
          <circle cx="0" cy="0" r="3.5" fill="#DD89AE"/>
        </g>
      </g>`;
    }
    if (toggles.stars) {
      html += `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
        <path d="M119 106 l3 6 6.5 1 -4.7 4.6 1.1 6.4 -5.9 -3.1 -5.9 3.1 1.1 -6.4 -4.7 -4.6 6.5 -1z" fill="#EEF6FF"/>
        <path d="M241 112 l2.6 5.2 5.6 .8 -4 4 1 5.6 -5.2 -2.7 -5.2 2.7 1 -5.6 -4 -4 5.6 -.8z" fill="#F8D8E6"/>
      </g>`;
    }
    return html;
  }

  function buildDollSVG(look, includeBackdrop = false) {
    const rig = POSE_RIGS[look.pose] || POSE_RIGS.peace;
    const bd = BACKDROPS.find((b) => b.id === look.backdrop) || BACKDROPS[0];
    const topParts = renderTop(look.top, rig);

    const bgRect = includeBackdrop
      ? `<rect width="360" height="430" fill="url(#exportBgGrad)"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 430" class="dressup-doll-svg" role="img" aria-label="Sheyla chibi dress-up">
      <defs>
        <linearGradient id="exportBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bd.cA}"/><stop offset="100%" stop-color="${bd.cB}"/>
        </linearGradient>
        <linearGradient id="hairIceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F2FBFE"/><stop offset="48%" stop-color="#E0F4F8"/><stop offset="100%" stop-color="#C6E7F0"/>
        </linearGradient>
        <linearGradient id="hairShadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A8D3E1"/><stop offset="100%" stop-color="#C6E7F0" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF8F4"/><stop offset="100%" stop-color="#FDEBE3"/>
        </linearGradient>
        <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F9B4CB" stop-opacity="0.72"/>
          <stop offset="65%" stop-color="#FBC7D9" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FBC7D9" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="irisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1C2740"/><stop offset="56%" stop-color="#354E7A"/><stop offset="100%" stop-color="#7CA3D9"/>
        </linearGradient>
        <linearGradient id="shadesGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B8D4FA"/><stop offset="52%" stop-color="#6B8CC2"/><stop offset="100%" stop-color="#3C5380"/>
        </linearGradient>
        <linearGradient id="charcoalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#47536D"/><stop offset="55%" stop-color="#343F54"/><stop offset="100%" stop-color="#283042"/>
        </linearGradient>
        <linearGradient id="denimGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7E6FA"/><stop offset="58%" stop-color="#BDD3F0"/><stop offset="100%" stop-color="#A5BFE3"/>
        </linearGradient>
        <linearGradient id="roseClothGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F9D5E4"/><stop offset="58%" stop-color="#F2BDD2"/><stop offset="100%" stop-color="#E5A2BE"/>
        </linearGradient>
        <linearGradient id="whiteKnitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#F0F4FA"/>
        </linearGradient>
        <linearGradient id="oatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FDF9F3"/><stop offset="100%" stop-color="#ECE0D2"/>
        </linearGradient>
      </defs>
      ${bgRect}
      <ellipse cx="180" cy="410" rx="74" ry="8.5" fill="rgba(160, 92, 128, 0.14)"/>
      <g class="doll-breathe">
        <g transform="rotate(${rig.headTilt || 0} 180 202)">${renderHairBack(look.hair)}</g>
        ${renderBody(rig)}
        ${renderShoes(look.shoes, rig)}
        ${renderBottom(look.bottom, rig)}
        ${topParts.backArms}
        ${renderHead(look, rig)}
        ${topParts.fgHands}
      </g>
    </svg>`;
  }

  /* ========================================================================
     MINIMALIST STUDIO CONTROLLER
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
          dot.setAttribute("aria-label", b.label);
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
        ? `<img class="stage-real-cat" src="assets/cat-glider.png" alt="Cool white cat" />`
        : "";
      const phoneImg = look.toggles.phone
        ? `<img class="stage-real-phone" src="assets/phone-pink.png" alt="Pink flip phone" />`
        : "";

      dollMount.innerHTML = `<div class="doll-stage-inner">${phoneImg}${buildDollSVG(look, false)}${catImg}</div>`;

      if (pop) {
        dollMount.classList.remove("doll-pop");
        void dollMount.offsetWidth;
        dollMount.classList.add("doll-pop");
      }

      if (badgeEl) {
        badgeEl.textContent = `${getLabel("top", look.top)} · ${getLabel("bottom", look.bottom)}`;
      }
    }

    function renderCategories() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      catListEl.innerHTML = "";
      CATEGORIES.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `dressup-nav-btn${c.id === activeCat ? " selected" : ""}`;
        btn.dataset.cat = c.id;
        btn.textContent = lang === "zh" ? c.zh : c.en;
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
        btn.addEventListener("click", () => {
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
          renderDoll(true);
          renderItems();
        });
        itemsBar.appendChild(btn);
      });
    }

    function randomizeLook() {
      ["pose", "hair", "top", "bottom", "shoes"].forEach((k) => {
        const arr = ITEMS[k];
        look[k] = arr[Math.floor(Math.random() * arr.length)].id;
      });
      const ews = ["headShades", "wearShades", "heartShades", "none"];
      look.eyewear = ews[Math.floor(Math.random() * ews.length)];
      look.toggles = {
        bows: Math.random() > 0.55,
        headphones: Math.random() > 0.65,
        stars: Math.random() > 0.6,
        cat: Math.random() > 0.25,
        phone: Math.random() > 0.7
      };
      look.backdrop = BACKDROPS[Math.floor(Math.random() * BACKDROPS.length)].id;
      saveState();
      hooks.playTone("sparkle");
      renderBackdrop();
      renderDoll(true);
      renderItems();
    }

    function resetLook() {
      look = JSON.parse(JSON.stringify(DEFAULT_LOOK));
      saveState();
      hooks.playTone("click");
      renderBackdrop();
      renderDoll(true);
      renderItems();
    }

    function loadImg(src) {
      return new Promise((resolve) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = src;
      });
    }

    async function saveLookPolaroid() {
      hooks.playTone("sparkle");
      const svgStr = buildDollSVG(look, true);
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const [dollImg, catImg, phoneImg] = await Promise.all([
        loadImg(url),
        look.toggles.cat ? loadImg("assets/cat-glider.png") : Promise.resolve(null),
        look.toggles.phone ? loadImg("assets/phone-pink.png") : Promise.resolve(null)
      ]);
      URL.revokeObjectURL(url);
      if (!dollImg) return;
      const c = document.createElement("canvas");
      c.width = 720;
      c.height = 860;
      const ctx = c.getContext("2d");
      ctx.drawImage(dollImg, 0, 0, 720, 860);
      if (phoneImg) {
        ctx.save();
        ctx.translate(128, 560);
        ctx.rotate(-0.14);
        ctx.drawImage(phoneImg, -60, -60, 120, 120);
        ctx.restore();
      }
      if (catImg) {
        ctx.drawImage(catImg, 520, 675, 155, 155 * (catImg.naturalHeight / catImg.naturalWidth));
      }
      const dataUrl = c.toDataURL("image/png");
      const caption = `${getLabel("top", look.top)} · ${getLabel("bottom", look.bottom)}`;
      if (typeof hooks.onSavePolaroid === "function") {
        hooks.onSavePolaroid(dataUrl, caption);
      }
      hooks.showToast("已存入相册");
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
