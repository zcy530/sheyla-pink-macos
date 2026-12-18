(() => {
  "use strict";

  /* ========================================================================
     SHEYLA Y2K DRESS-UP MINI-GAME — Layered Chibi Paper-Doll Engine
     Faithful to 2026-12-19 IP Bible: Ice-Mint Straight Hair + Powerpuff Big
     Round Deep-Navy Eyes + 4C Biker Chic Default + Cool Sunglasses White Cat
     ======================================================================== */

  const STORAGE_KEY = "sheyla_pink_dressup_v1";

  const BACKDROPS = [
    { id: "blush", label: "Blush Pink", dot: "#ffb8dc", bg: "linear-gradient(180deg, #ffe2f0 0%, #ffd0e7 55%, #ffc0df 100%)", canvasA: "#ffe2f0", canvasB: "#ffc0df" },
    { id: "mint", label: "Ice Mint", dot: "#b8ece4", bg: "linear-gradient(180deg, #e8fbf7 0%, #cdf3ec 55%, #b6ebe2 100%)", canvasA: "#e8fbf7", canvasB: "#b6ebe2" },
    { id: "haze", label: "Haze Blue", dot: "#bfd8fd", bg: "linear-gradient(180deg, #eef5ff 0%, #d3e3fd 58%, #bed6fc 100%)", canvasA: "#eef5ff", canvasB: "#bed6fc" },
    { id: "berry", label: "Strawberry", dot: "#ff99c8", bg: "radial-gradient(circle at 20% 20%, #fff2f8 0%, #ffd2e8 50%, #ffadd6 100%)", canvasA: "#fff2f8", canvasB: "#ffadd6" },
    { id: "lilac", label: "Dream Lilac", dot: "#dcc6ff", bg: "linear-gradient(180deg, #f6eeff 0%, #e7d6ff 55%, #ffd6ee 100%)", canvasA: "#f6eeff", canvasB: "#ffd6ee" }
  ];

  const WARDROBE = {
    top: {
      icon: "👗",
      en: "Tops",
      zh: "上衣",
      items: [
        { id: "biker4c", name: "4C Biker", zh: "4C 机车夹克", swatch: "#2E3A4D" },
        { id: "pinkCardi", name: "Pink Cardi", zh: "粉嫩针织开衫", swatch: "#FF9FCE" },
        { id: "sailor", name: "Haze Sailor", zh: "雾蓝水手服", swatch: "#BDD6FC" },
        { id: "mintHoodie", name: "Cat Hoodie", zh: "薄荷猫耳卫衣", swatch: "#BCECE3" },
        { id: "ballet", name: "Ballet Wrap", zh: "芭蕾丝带上衣", swatch: "#FFC4DF" },
        { id: "cyberTee", name: "Y2K BabyTee", zh: "千禧像素短T", swatch: "#E2D0FF" }
      ]
    },
    bottom: {
      icon: "👖",
      en: "Bottoms",
      zh: "下装",
      items: [
        { id: "baggy4c", name: "4C Jeans", zh: "4C 雾蓝阔腿裤", swatch: "#B8D2F8" },
        { id: "microSkirt", name: "Y2K Skirt", zh: "黑皮百褶短裙", swatch: "#363E4F" },
        { id: "pinkPlaid", name: "Pink Plaid", zh: "草莓格纹短裙", swatch: "#FFAACF" },
        { id: "cargo", name: "Cream Cargo", zh: "奶油降落伞裤", swatch: "#F5ECE3" },
        { id: "denimMini", name: "Denim Mini", zh: "牛仔星星短裙", swatch: "#9EC2F5" },
        { id: "fairyRuffle", name: "Fairy Skirt", zh: "白色蛋糕蓬裙", swatch: "#FFF7FB" }
      ]
    },
    eyewear: {
      icon: "🕶️",
      en: "Eyes",
      zh: "墨镜眼神",
      items: [
        { id: "headShades", name: "Head Shades", zh: "墨镜架头顶", swatch: "#6E8EC2" },
        { id: "wearShades", name: "Cool Shades", zh: "酷戴雾蓝墨镜", swatch: "#3C557D" },
        { id: "peekShades", name: "Peek Over", zh: "推下墨镜偷看", swatch: "#89A9D9" },
        { id: "pinkHeart", name: "Heart Shades", zh: "甜粉爱心墨镜", swatch: "#FF7BBE" },
        { id: "cyberRim", name: "Y2K Glasses", zh: "千禧银框眼镜", swatch: "#C8D7EC" },
        { id: "pureSparkle", name: "Star Eyes", zh: "纯享大圆眼", swatch: "#4B6EA8" }
      ]
    },
    hair: {
      icon: "🎀",
      en: "Hair",
      zh: "发型发饰",
      items: [
        { id: "mintPure", name: "Ice-Mint", zh: "冰雾绿直发", swatch: "#D8F4EE" },
        { id: "mintBows", name: "Pink Bows", zh: "粉红蝴蝶结", swatch: "#FFA4D0" },
        { id: "mintStars", name: "Star Clips", zh: "银色星星发夹", swatch: "#D2E5FC" },
        { id: "mintBeanie", name: "Cat Beanie", zh: "粉猫耳毛线帽", swatch: "#FF92C6" },
        { id: "mintBuns", name: "Space Buns", zh: "薄荷双丸子", swatch: "#BDEEE4" },
        { id: "mintOmbre", name: "Pink Tips", zh: "绿粉渐变挑染", swatch: "#F8B9DC" }
      ]
    },
    shoes: {
      icon: "👟",
      en: "Shoes",
      zh: "鞋子",
      items: [
        { id: "boots4c", name: "4C Boots", zh: "4C 厚底短靴", swatch: "#2E3A4D" },
        { id: "maryJanes", name: "Leg Warmers", zh: "泡泡袜玛丽珍", swatch: "#FFFFFF" },
        { id: "pinkSneaker", name: "Jelly Kicks", zh: "糖果粉厚底鞋", swatch: "#FF94C8" },
        { id: "balletFlats", name: "Ribbon Flats", zh: "绑带芭蕾舞鞋", swatch: "#FFC0DE" },
        { id: "furBoots", name: "Cloud Boots", zh: "毛绒雪地靴", swatch: "#EEF6FF" }
      ]
    },
    prop: {
      icon: "🐱",
      en: "Cat & Props",
      zh: "小猫与道具",
      items: [
        { id: "catSide", name: "Cool Cat", zh: "墨镜小白猫", swatch: "#FFFFFF" },
        { id: "flipPhone", name: "Flip Phone", zh: "粉红翻盖机", swatch: "#FF8BC6" },
        { id: "icedLatte", name: "Iced Latte", zh: "冰燕麦拿铁", swatch: "#E8C39E" },
        { id: "laptop", name: "Vibe Laptop", zh: "敲代码电脑", swatch: "#C4D8F8" },
        { id: "catOnHead", name: "Head Cat!", zh: "头顶小猫", swatch: "#DDF6F0" },
        { id: "heartAura", name: "Pink Hearts", zh: "漂浮粉爱心", swatch: "#FF6EB4" }
      ]
    }
  };

  const DEFAULT_LOOK = {
    top: "biker4c",
    bottom: "baggy4c",
    eyewear: "headShades",
    hair: "mintPure",
    shoes: "boots4c",
    prop: "catSide",
    backdrop: "blush"
  };

  const LINE = "#3C557D";

  /* ========================================================================
     SVG LAYER BUILDERS — Hand-crafted Bold-Outline 2D Chibi Art
     ======================================================================== */
  function buildHairBack(hairId) {
    const baseFill = hairId === "mintOmbre" ? "url(#hairOmbreGrad)" : "#DDF5F0";
    const shadeFill = hairId === "mintOmbre" ? "#F5B8DA" : "#BFE7E0";

    let extras = "";
    if (hairId === "mintBuns") {
      extras = `
        <g stroke="${LINE}" stroke-width="4.4" stroke-linejoin="round">
          <circle cx="98" cy="92" r="28" fill="#DDF5F0"/>
          <path d="M84 80 Q98 72 112 82" fill="none" stroke="#F6FFFD" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="262" cy="92" r="28" fill="#DDF5F0"/>
          <path d="M248 82 Q262 72 276 80" fill="none" stroke="#F6FFFD" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M102 116 Q90 132 86 148" fill="none" stroke="#FF7BBE" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M258 116 Q270 132 274 148" fill="none" stroke="#FF7BBE" stroke-width="4.5" stroke-linecap="round"/>
        </g>`;
    }

    return `
      ${extras}
      <g id="hair-back" stroke="${LINE}" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Wide sleek straight center-parted ice-mint back hair curtain -->
        <path d="M90 138 C84 78 126 50 180 50 C234 50 276 78 270 138 L278 270 C279 282 264 287 250 282 L222 276 L138 276 L110 282 C96 287 81 282 82 270 Z" fill="${baseFill}"/>
        <path d="M110 226 L250 226 L256 274 L104 274 Z" fill="${shadeFill}" stroke="none" opacity="0.52"/>
        <path d="M104 196 L101 266 M256 196 L259 266" stroke="#9ED5CC" stroke-width="2.4" fill="none"/>
      </g>
    `;
  }

  function buildBodyBase(topId) {
    const hasDarkGloves = topId === "biker4c";
    const handFill = hasDarkGloves ? "#2E3A4D" : "#FFEFE6";

    return `
      <g id="body-base" stroke="${LINE}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- Relaxed cute A-stance legs -->
        <path d="M150 302 L143 388 L171 388 L175 302 Z" fill="#FFEFE6"/>
        <path d="M185 302 L189 388 L217 388 L210 302 Z" fill="#FFEFE6"/>
        <!-- Compact chibi torso -->
        <path d="M150 226 L210 226 L214 306 L146 306 Z" fill="#FFEFE6"/>
        <!-- Neck -->
        <rect x="168" y="206" width="24" height="25" rx="9" fill="#FFEFE6"/>
        <path d="M169 216 Q180 223 191 216" fill="none" stroke="#F4C7BE" stroke-width="3.2"/>
        <!-- Relaxed arms -->
        <path d="M152 232 C128 242 119 268 128 292 C132 300 143 299 146 289 C143 274 147 258 156 248 Z" fill="#FFEFE6"/>
        <path d="M208 232 C232 242 241 268 232 292 C228 300 217 299 214 289 C217 274 213 258 204 248 Z" fill="#FFEFE6"/>
        <circle cx="135" cy="294" r="10.5" fill="${handFill}"/>
        <circle cx="225" cy="294" r="10.5" fill="${handFill}"/>
      </g>
    `;
  }

  function buildShoes(shoesId) {
    if (shoesId === "maryJanes") {
      return `
        <g id="shoes-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <!-- Puffy white knit leg warmers (homage to Y2K ref!) -->
          <path d="M144 344 Q140 366 139 384 L178 384 Q177 366 175 344 Z" fill="#FFFFFF"/>
          <path d="M143 358 Q159 363 176 358 M141 371 Q159 376 177 371" fill="none" stroke="#D8C2D2" stroke-width="2.4"/>
          <path d="M185 344 Q183 366 182 384 L221 384 Q220 366 216 344 Z" fill="#FFFFFF"/>
          <path d="M184 358 Q201 363 218 358 M183 371 Q201 376 219 371" fill="none" stroke="#D8C2D2" stroke-width="2.4"/>
          <!-- Glossy black Mary Jane platforms -->
          <path d="M139 384 L178 384 L179 401 C179 409 168 412 156 412 C143 412 135 408 136 399 Z" fill="#2E3A4D"/>
          <path d="M182 384 L221 384 L224 399 C225 408 217 412 204 412 C192 412 181 409 181 401 Z" fill="#2E3A4D"/>
          <path d="M145 391 L172 391 M188 391 L215 391" stroke="#FF9ACE" stroke-width="3.2"/>
          <path d="M137 403 L178 403 M182 403 L223 403" stroke="#53688A" stroke-width="2.6"/>
        </g>`;
    }
    if (shoesId === "pinkSneaker") {
      return `
        <g id="shoes-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M145 366 L176 366 L179 398 C179 408 168 412 155 412 C141 412 134 406 136 395 Z" fill="#FF9ACE"/>
          <path d="M184 366 L215 366 L224 395 C226 406 219 412 205 412 C192 412 181 408 181 398 Z" fill="#FF9ACE"/>
          <path d="M136 401 L178 401 L177 411 L138 411 Z" fill="#FFFFFF"/>
          <path d="M182 401 L224 401 L222 411 L183 411 Z" fill="#FFFFFF"/>
          <path d="M153 383 L168 383 M151 390 L169 390 M192 383 L207 383 M191 390 L209 390" stroke="#FFFFFF" stroke-width="3"/>
        </g>`;
    }
    if (shoesId === "balletFlats") {
      return `
        <g id="shoes-layer" stroke="${LINE}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- Criss-cross ankle ribbons -->
          <path d="M150 356 L173 374 M173 356 L150 374 M187 356 L210 374 M210 356 L187 374" stroke="#FF7BBF" stroke-width="3.2"/>
          <path d="M144 388 Q160 398 176 388 L178 404 C178 411 167 413 156 413 C143 413 137 409 138 401 Z" fill="#FFB8DC"/>
          <path d="M184 388 Q200 398 216 388 L222 401 C223 409 217 413 204 413 C193 413 182 411 182 404 Z" fill="#FFB8DC"/>
          <circle cx="158" cy="395" r="3.5" fill="#FF66B2" stroke="none"/>
          <circle cx="202" cy="395" r="3.5" fill="#FF66B2" stroke="none"/>
        </g>`;
    }
    if (shoesId === "furBoots") {
      return `
        <g id="shoes-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M141 352 Q158 344 177 352 L180 400 C180 410 169 413 155 413 C140 413 134 407 136 396 Z" fill="#F4FAFF"/>
          <path d="M183 352 Q202 344 219 352 L224 396 C226 407 220 413 205 413 C191 413 180 410 180 400 Z" fill="#F4FAFF"/>
          <path d="M137 402 L179 402 M181 402 L223 402" stroke="#C5DCF8" stroke-width="4"/>
          <path d="M144 364 Q159 370 175 364 M185 364 Q201 370 216 364" fill="none" stroke="#D3E3FD" stroke-width="3.2"/>
        </g>`;
    }
    // Default: 4C chunky dark slate-navy platform boots
    return `
      <g id="shoes-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M145 362 L176 362 L179 398 C179 408 168 412 155 412 C141 412 134 407 136 396 Z" fill="#2E3A4D"/>
        <path d="M184 362 L215 362 L224 396 C226 407 219 412 205 412 C192 412 181 408 181 398 Z" fill="#2E3A4D"/>
        <path d="M137 401 L178 401 M182 401 L223 401" stroke="#53688A" stroke-width="3.2"/>
        <path d="M153 376 L166 376 M153 385 L166 385 M194 376 L207 376 M194 385 L207 385" stroke="#7E97BA" stroke-width="2.4"/>
      </g>`;
  }

  function buildBottom(bottomId) {
    if (bottomId === "microSkirt") {
      return `
        <g id="bottom-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M145 288 L215 288 L226 336 Q180 344 134 336 Z" fill="#2E3646"/>
          <!-- Studded silver/white Y2K belt -->
          <rect x="145" y="287" width="70" height="10" rx="4" fill="#FFFFFF"/>
          <rect x="174" y="286" width="12" height="12" rx="3" fill="#FFC4E2"/>
          <path d="M158 302 L154 336 M180 302 L180 338 M202 302 L206 336" stroke="#4D5970" stroke-width="2.6"/>
        </g>`;
    }
    if (bottomId === "pinkPlaid") {
      return `
        <g id="bottom-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M145 288 L215 288 L228 338 Q180 347 132 338 Z" fill="#FFB2D8"/>
          <path d="M156 290 L149 338 M172 290 L170 340 M188 290 L190 340 M204 290 L211 338" stroke="#FFFFFF" stroke-width="2.4" opacity="0.72"/>
          <path d="M141 308 L219 308 M137 324 L223 324" stroke="#FF78BA" stroke-width="2.6" opacity="0.65"/>
          <rect x="145" y="286" width="70" height="9" rx="3" fill="#FF8AC4"/>
        </g>`;
    }
    if (bottomId === "cargo") {
      return `
        <g id="bottom-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M145 288 L215 288 L226 382 L185 382 L180 326 L175 382 L134 382 Z" fill="#FFF7EF"/>
          <rect x="137" y="328" width="16" height="20" rx="4" fill="#F5E6D8"/>
          <rect x="207" y="328" width="16" height="20" rx="4" fill="#F5E6D8"/>
          <path d="M168 296 Q180 308 192 296" fill="none" stroke="#FF8DC6" stroke-width="3.2"/>
        </g>`;
    }
    if (bottomId === "denimMini") {
      return `
        <g id="bottom-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M145 288 L215 288 L222 334 L138 334 Z" fill="#A9C7F5"/>
          <rect x="145" y="287" width="70" height="10" rx="3" fill="#C9DFFA"/>
          <path d="M180 297 L180 334" stroke="#769CD8" stroke-width="2.4"/>
          <!-- Pink star pocket charm -->
          <path d="M202 311 l2.5 5 5.5 .8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8z" fill="#FF8AC6" stroke="${LINE}" stroke-width="2"/>
        </g>`;
    }
    if (bottomId === "fairyRuffle") {
      return `
        <g id="bottom-layer" stroke="${LINE}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M146 288 L214 288 L228 336 Q210 346 196 338 Q180 348 164 338 Q150 346 132 336 Z" fill="#FFFFFF"/>
          <path d="M140 314 Q158 324 180 316 Q202 324 220 314" fill="none" stroke="#FFB8DC" stroke-width="3.4"/>
          <rect x="146" y="286" width="68" height="8" rx="4" fill="#FFD6EA"/>
        </g>`;
    }
    // Default: 4C ultra-baggy pale washed haze-blue low-rise jeans with asymmetric cuff & natural flare!
    return `
      <g id="bottom-layer" stroke="${LINE}" stroke-width="4.3" stroke-linejoin="round" stroke-linecap="round">
        <!-- Crisp clean white inner waistband (zero logos) -->
        <rect x="147" y="283" width="66" height="10" rx="3" fill="#FFFFFF"/>
        <!-- Relaxed A-stance baggy wide jeans: left leg drapes loosely over boot, right leg tucked into boot -->
        <path d="M145 291 L215 291 Q225 332 223 367 L186 367 L180 326 L174 394 Q152 397 130 391 Q132 340 145 291 Z" fill="#C4DAFA"/>
        <path d="M155 308 Q148 345 144 382 M203 308 Q208 336 208 360" stroke="#E9F2FF" stroke-width="4.2" opacity="0.78" fill="none"/>
        <path d="M145 301 L215 301 M180 291 L180 324" stroke="#85A7DA" stroke-width="2.2"/>
        <path d="M135 376 Q152 382 173 378" fill="none" stroke="#85A7DA" stroke-width="2.2"/>
      </g>`;
  }

  function buildTop(topId) {
    if (topId === "pinkCardi") {
      return `
        <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <!-- White cami underneath -->
          <path d="M154 234 L206 234 L209 286 L151 286 Z" fill="#FFFFFF"/>
          <!-- Fluffy strawberry-milk cardigan sleeves & sides -->
          <path d="M148 228 C126 238 119 266 127 288 L146 286 L156 286 L166 230 Z" fill="#FFA6D2"/>
          <path d="M212 228 C234 238 241 266 233 288 L214 286 L204 286 L194 230 Z" fill="#FFA6D2"/>
          <!-- Pink heart locket & tiny ribbon bow -->
          <path d="M180 258 C174 252 170 248 170 244 a4.5 4.5 0 0 1 10 -2 a4.5 4.5 0 0 1 10 2 c0 4-4 8-10 14z" fill="#FF66B2" stroke="${LINE}" stroke-width="2.4"/>
        </g>`;
    }
    if (topId === "sailor") {
      return `
        <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M148 230 L212 230 L215 289 L145 289 Z" fill="#FFFFFF"/>
          <!-- Puff short sleeves -->
          <path d="M148 230 C130 238 125 256 131 268 L149 264 Z" fill="#FFFFFF"/>
          <path d="M212 230 C230 238 235 256 229 268 L211 264 Z" fill="#FFFFFF"/>
          <!-- Haze-blue sailor collar -->
          <path d="M148 228 L180 256 L212 228 L204 224 L180 244 L156 224 Z" fill="#BDD6FC"/>
          <!-- Glossy pink bow -->
          <path d="M180 254 L166 247 L168 263 Z M180 254 L194 247 L192 263 Z" fill="#FF7BBE"/>
          <circle cx="180" cy="255" r="5" fill="#FF5CAB"/>
        </g>`;
    }
    if (topId === "mintHoodie") {
      return `
        <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <!-- Oversized cozy ice-mint hoodie -->
          <path d="M145 228 C124 238 118 268 126 290 L145 288 L144 294 L216 294 L215 288 L234 290 C242 268 236 238 215 228 Z" fill="#C7F1E9"/>
          <!-- Hood rim & cute drawstrings -->
          <path d="M156 228 Q180 244 204 228" fill="none" stroke="${LINE}" stroke-width="4.2"/>
          <path d="M170 238 L168 262 M190 238 L192 262" stroke="#FFFFFF" stroke-width="3.6"/>
          <circle cx="168" cy="264" r="3.5" fill="#FF92C6" stroke="${LINE}" stroke-width="2"/>
          <circle cx="192" cy="264" r="3.5" fill="#FF92C6" stroke="${LINE}" stroke-width="2"/>
          <path d="M161 274 L199 274 L203 292 L157 292 Z" fill="#B1E6DC"/>
        </g>`;
    }
    if (topId === "ballet") {
      return `
        <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M148 230 C128 240 122 266 129 286 L146 284 L149 286 L211 286 L214 284 L231 286 C238 266 232 240 212 230 L195 230 L180 250 L165 230 Z" fill="#FFC8E2"/>
          <!-- Wrap crisscross lines -->
          <path d="M162 232 L205 276 M198 232 L155 276" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M152 279 L208 279" stroke="#FF7BBE" stroke-width="4"/>
        </g>`;
    }
    if (topId === "cyberTee") {
      return `
        <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <!-- Lavender arm warmers -->
          <path d="M126 266 L145 262 L144 288 L127 288 Z" fill="#DEC9FF"/>
          <path d="M234 266 L215 262 L216 288 L233 288 Z" fill="#DEC9FF"/>
          <!-- White Y2K cropped baby tee -->
          <path d="M148 230 L131 254 L148 262 L150 282 L210 282 L212 262 L229 254 L212 230 L196 230 Q180 242 164 230 Z" fill="#FFFFFF"/>
          <!-- Pixel heart graphic -->
          <path d="M180 268 C172 261 168 256 168 252 a5 5 0 0 1 12 -2 a5 5 0 0 1 12 2 c0 4-4 9-12 16z" fill="#FF77BA" stroke="${LINE}" stroke-width="2.4"/>
        </g>`;
    }
    // Default: Iconic 4C Open Charcoal-Navy Cropped Moto Jacket + Cream Tank + 5-Petal Flower Brooch + Choker!
    return `
      <g id="top-layer" stroke="${LINE}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
        <!-- Minimal dark choker -->
        <path d="M167 221 Q180 227 193 221" fill="none" stroke="#2B3648" stroke-width="5.2"/>
        <!-- Cream cropped tank top -->
        <path d="M158 230 L202 230 L206 280 L154 280 Z" fill="#FFFDF9"/>
        <!-- Silver bead chain & 5-petal navy flower brooch (zero brand logos!) -->
        <path d="M180 248 L180 278" stroke="#9BB0CF" stroke-width="2.4" stroke-dasharray="2.5 3.5"/>
        <g transform="translate(180 248)" fill="#2E3A4D" stroke="${LINE}" stroke-width="1.6">
          <circle cx="0" cy="-5" r="3.6"/><circle cx="4.8" cy="-1.5" r="3.6"/><circle cx="3" cy="4.2" r="3.6"/>
          <circle cx="-3" cy="4.2" r="3.6"/><circle cx="-4.8" cy="-1.5" r="3.6"/>
          <circle cx="0" cy="0" r="2.6" fill="#D3E3FD" stroke="none"/>
        </g>
        <!-- Open off-shoulder cropped charcoal biker jacket (left & right flaps + sleeves) -->
        <path d="M152 228 C128 238 119 266 127 288 L146 285 L149 278 L161 278 L166 230 Z" fill="#2E3A4D"/>
        <path d="M208 228 C232 238 241 266 233 288 L214 285 L211 278 L199 278 L194 230 Z" fill="#2E3A4D"/>
        <!-- Moto lapels & silver zipper line -->
        <path d="M156 232 L166 248 L156 260 M204 232 L194 248 L204 260" fill="none" stroke="#6E86AC" stroke-width="2.4"/>
      </g>`;
  }

  function buildHeadAndEyes(eyewearId) {
    const starry = eyewearId === "pureSparkle" || eyewearId === "cyberRim";
    const bigSparkle = starry
      ? `<path d="M134 159 l2.6 5.2 5.2 2.6 -5.2 2.6 -2.6 5.2 -2.6 -5.2 -5.2 -2.6 5.2 -2.6z" fill="#FFFFFF" stroke="none"/>
         <path d="M210 159 l2.6 5.2 5.2 2.6 -5.2 2.6 -2.6 5.2 -2.6 -5.2 -5.2 -2.6 5.2 -2.6z" fill="#FFFFFF" stroke="none"/>`
      : `<circle cx="136" cy="158" r="6.8" fill="#FFFFFF" stroke="none"/>
         <circle cx="212" cy="158" r="6.8" fill="#FFFFFF" stroke="none"/>`;

    const starCheeks = eyewearId === "pureSparkle"
      ? `<path d="M118 189 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#FF7BBE" stroke="none"/>
         <path d="M242 189 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#FF7BBE" stroke="none"/>`
      : "";

    const mouth = eyewearId === "wearShades"
      ? `<path d="M174 196 Q180 201 187 195" fill="none" stroke="${LINE}" stroke-width="3.4" stroke-linecap="round"/>`
      : `<path d="M171 195 Q175.5 201 180 196 Q184.5 201 189 195" fill="none" stroke="${LINE}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;

    return `
      <g id="head-face">
        <!-- Cute rounded ears -->
        <circle cx="99" cy="170" r="11" fill="#FFEFE6" stroke="${LINE}" stroke-width="4.2"/>
        <circle cx="261" cy="170" r="11" fill="#FFEFE6" stroke="${LINE}" stroke-width="4.2"/>
        <!-- Plump baby-cheek chibi round head matching 2026-12-19 master sheet -->
        <path d="M100 156 C100 104 134 78 180 78 C226 78 260 104 260 156 C260 200 228 220 180 220 C132 220 100 200 100 156 Z" fill="#FFEFE6" stroke="${LINE}" stroke-width="4.4"/>
        <!-- Soft rosy blush cheeks -->
        <ellipse cx="122" cy="189" rx="14" ry="7.5" fill="#FFBCD5" opacity="0.64"/>
        <ellipse cx="238" cy="189" rx="14" ry="7.5" fill="#FFBCD5" opacity="0.64"/>
        ${starCheeks}
        <!-- Cute subtle eyebrows -->
        <path d="M126 133 Q142 126 157 132" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>
        <path d="M203 132 Q218 126 234 133" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>

        <!-- Signature Powerpuff Girls Huge Geometric Deep-Navy Round Eyes (with gentle blink!) -->
        <g class="doll-eyes-blink">
          <!-- Left Eye -->
          <ellipse cx="143" cy="166" rx="24" ry="25.5" fill="#FFFFFF" stroke="${LINE}" stroke-width="4"/>
          <ellipse cx="146" cy="167" rx="18" ry="19.5" fill="url(#eyeIrisGrad)"/>
          <ellipse cx="146" cy="168" rx="11" ry="12.5" fill="#1B2844"/>
          ${bigSparkle}
          <circle cx="153" cy="177" r="3.4" fill="#FFFFFF"/>
          <path d="M118 154 C126 138 156 138 166 152" fill="none" stroke="#223150" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M120 153 L110 144" stroke="#223150" stroke-width="4.4" stroke-linecap="round"/>

          <!-- Right Eye -->
          <ellipse cx="217" cy="166" rx="24" ry="25.5" fill="#FFFFFF" stroke="${LINE}" stroke-width="4"/>
          <ellipse cx="214" cy="167" rx="18" ry="19.5" fill="url(#eyeIrisGrad)"/>
          <ellipse cx="214" cy="168" rx="11" ry="12.5" fill="#1B2844"/>
          <circle cx="221" cy="177" r="3.4" fill="#FFFFFF"/>
          <path d="M194 152 C204 138 234 138 242 154" fill="none" stroke="#223150" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M240 153 L250 144" stroke="#223150" stroke-width="4.4" stroke-linecap="round"/>
        </g>

        <!-- Cute tiny cat mouth -->
        ${mouth}
      </g>
    `;
  }

  function buildHairFront(hairId) {
    const fill = hairId === "mintOmbre" ? "url(#hairOmbreGrad)" : "#DDF5F0";
    return `
      <g id="hair-front" stroke="${LINE}" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round">
        <!-- Wide graceful center-parted ice-mint framing front hair hugging chubby cheeks -->
        <path d="M180 60 C130 60 92 94 89 152 C87 190 94 226 104 246 C113 236 116 208 113 166 C111 132 136 104 178 92 C179 80 180 69 180 60 Z" fill="${fill}"/>
        <path d="M180 60 C230 60 268 94 271 152 C273 190 266 226 256 246 C247 236 244 208 247 166 C249 132 224 104 182 92 C181 80 180 69 180 60 Z" fill="${fill}"/>
        <!-- Soft glowing pastel specular halo -->
        <path d="M124 84 Q148 70 169 75" fill="none" stroke="#FFFFFF" stroke-width="4.5" opacity="0.88"/>
        <path d="M191 75 Q212 70 236 84" fill="none" stroke="#FFFFFF" stroke-width="4.5" opacity="0.88"/>
      </g>
    `;
  }

  function buildEyewear(eyewearId) {
    if (eyewearId === "pureSparkle") return "";

    if (eyewearId === "headShades") {
      // Signature oval blue-tinted Y2K sunglasses pushed onto head (just like avatar-v2-01!)
      return `
        <g id="eyewear-layer" transform="translate(0, -52)" stroke="#26344D" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M170 156 Q180 151 190 156" fill="none" stroke-width="5"/>
          <ellipse cx="144" cy="158" rx="28" ry="15" transform="rotate(-7 144 158)" fill="url(#shadesLensGrad)"/>
          <ellipse cx="216" cy="158" rx="28" ry="15" transform="rotate(7 216 158)" fill="url(#shadesLensGrad)"/>
          <!-- Crisp white diagonal sheen -->
          <path d="M130 152 L144 166 M140 150 L150 160 M202 152 L216 166 M212 150 L222 160" stroke="#FFFFFF" stroke-width="3.2" opacity="0.82"/>
        </g>`;
    }
    if (eyewearId === "wearShades") {
      return `
        <g id="eyewear-layer" stroke="#26344D" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M110 154 L120 157 M240 157 L250 154 M170 159 Q180 155 190 159" fill="none" stroke-width="4.8"/>
          <ellipse cx="145" cy="161" rx="28" ry="15" fill="url(#shadesLensGrad)"/>
          <ellipse cx="215" cy="161" rx="28" ry="15" fill="url(#shadesLensGrad)"/>
          <path d="M131 154 L145 168 M142 152 L152 162 M201 154 L215 168 M212 152 L222 162" stroke="#FFFFFF" stroke-width="3.2" opacity="0.85"/>
        </g>`;
    }
    if (eyewearId === "peekShades") {
      return `
        <g id="eyewear-layer" transform="translate(0, 17)" stroke="#26344D" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M112 153 L121 157 M239 157 L248 153 M171 159 Q180 156 189 159" fill="none"/>
          <ellipse cx="146" cy="161" rx="26" ry="12.5" fill="url(#shadesLensGrad)" opacity="0.92"/>
          <ellipse cx="214" cy="161" rx="26" ry="12.5" fill="url(#shadesLensGrad)" opacity="0.92"/>
          <path d="M134 156 L146 167 M202 156 L214 167" stroke="#FFFFFF" stroke-width="3" opacity="0.82"/>
        </g>`;
    }
    if (eyewearId === "pinkHeart") {
      return `
        <g id="eyewear-layer" stroke="#D94592" stroke-width="4.2" stroke-linejoin="round">
          <path d="M170 158 Q180 154 190 158" fill="none"/>
          <path d="M146 180 C128 168 120 159 120 151 a13 13 0 0 1 26 -4 a13 13 0 0 1 26 4 c0 8-8 17-26 29z" fill="#FF8AC6" fill-opacity="0.72"/>
          <path d="M214 180 C196 168 188 159 188 151 a13 13 0 0 1 26 -4 a13 13 0 0 1 26 4 c0 8-8 17-26 29z" fill="#FF8AC6" fill-opacity="0.72"/>
          <path d="M130 151 L138 159 M198 151 L206 159" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        </g>`;
    }
    // cyberRim: Y2K silver oval clear glasses
    return `
      <g id="eyewear-layer" stroke="#7A95BD" stroke-width="3.4" fill="rgba(255,255,255,0.22)">
        <path d="M170 160 Q180 156 190 160" fill="none"/>
        <ellipse cx="146" cy="162" rx="26" ry="15"/>
        <ellipse cx="214" cy="162" rx="26" ry="15"/>
        <path d="M128 156 L136 165 M196 156 L204 165" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      </g>`;
  }

  function buildHairAcc(hairId) {
    if (hairId === "mintBows") {
      return `
        <g id="hair-acc" stroke="${LINE}" stroke-width="3.6" stroke-linejoin="round">
          <g transform="translate(116 106) rotate(-18)">
            <path d="M0 0 L-16 -10 L-14 10 Z M0 0 L16 -10 L14 10 Z" fill="#FF8EC7"/>
            <path d="M-2 2 L-8 18 M2 2 L8 18" stroke="#FF74BA" stroke-width="3.8" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="5" fill="#FF5CAB"/>
          </g>
          <g transform="translate(244 106) rotate(18)">
            <path d="M0 0 L-16 -10 L-14 10 Z M0 0 L16 -10 L14 10 Z" fill="#FF8EC7"/>
            <path d="M-2 2 L-8 18 M2 2 L8 18" stroke="#FF74BA" stroke-width="3.8" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="5" fill="#FF5CAB"/>
          </g>
        </g>`;
    }
    if (hairId === "mintStars") {
      return `
        <g id="hair-acc" stroke="${LINE}" stroke-width="3.2" stroke-linejoin="round">
          <path d="M118 100 l4 8 9 1.2 -6.5 6.2 1.5 9 -8 -4.2 -8 4.2 1.5 -9 -6.5 -6.2 9 -1.2z" fill="#EEF5FF"/>
          <path d="M244 106 l3.2 6.5 7 1 -5 5 1.2 7.2 -6.4 -3.4 -6.4 3.4 1.2 -7.2 -5 -5 7 -1z" fill="#FFD3EA"/>
          <circle cx="136" cy="92" r="4.5" fill="#FFFFFF"/>
        </g>`;
    }
    if (hairId === "mintBeanie") {
      return `
        <g id="hair-acc" stroke="${LINE}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">
          <!-- Cute pastel pink knit cat-ear beanie -->
          <path d="M112 96 L124 52 L158 76 Q180 70 202 76 L236 52 L248 96 C230 82 130 82 112 96 Z" fill="#FFA6D2"/>
          <path d="M108 92 Q180 76 252 92 L248 112 Q180 96 112 112 Z" fill="#FF8AC4"/>
          <path d="M126 88 L124 106 M152 84 L151 102 M180 82 L180 100 M208 84 L209 102 M234 88 L236 106" stroke="#FFCCE5" stroke-width="2.6"/>
        </g>`;
    }
    return "";
  }

  function buildCoolCat(x, y, scale = 1) {
    return `
      <g transform="translate(${x} ${y}) scale(${scale})" stroke="${LINE}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
        <!-- Wagging tail -->
        <path class="doll-cat-tail" d="M26 24 C42 20 46 6 38 -2" fill="none" stroke="#FFFFFF" stroke-width="9"/>
        <path class="doll-cat-tail" d="M26 24 C42 20 46 6 38 -2" fill="none" stroke="${LINE}" stroke-width="4.4"/>
        <!-- Chubby white body -->
        <ellipse cx="0" cy="20" rx="23" ry="18" fill="#FFFFFF"/>
        <!-- Chubby white head with triangular ears -->
        <path d="M-24 -6 L-20 -26 L-8 -16 Q0 -19 8 -16 L20 -26 L24 -6 C26 10 14 18 0 18 C-14 18 -26 10 -24 -6 Z" fill="#FFFFFF"/>
        <!-- Mini oval reflective blue sunglasses -->
        <ellipse cx="-10" cy="-2" rx="10" ry="6" fill="url(#shadesLensGrad)" stroke="#26344D" stroke-width="3.2"/>
        <ellipse cx="10" cy="-2" rx="10" ry="6" fill="url(#shadesLensGrad)" stroke="#26344D" stroke-width="3.2"/>
        <line x1="0" y1="-2" x2="0" y2="-2" stroke="#26344D" stroke-width="3.2"/>
        <path d="M-14 -4 L-9 1 M6 -4 L11 1" stroke="#FFFFFF" stroke-width="2"/>
        <!-- Tiny :3 cat mouth & paws -->
        <path d="M-4 7 Q-2 10 0 8 Q2 10 4 7" fill="none" stroke-width="2.6"/>
        <circle cx="-11" cy="34" r="5" fill="#FFFFFF"/>
        <circle cx="11" cy="34" r="5" fill="#FFFFFF"/>
      </g>
    `;
  }

  function buildProp(propId) {
    if (propId === "catOnHead") {
      return buildCoolCat(180, 42, 0.72);
    }

    const sideCat = buildCoolCat(286, 372, 0.92);

    if (propId === "flipPhone") {
      return `
        ${sideCat}
        <g transform="translate(88 264) rotate(-14)" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round">
          <rect x="0" y="0" width="28" height="24" rx="5" fill="#FF92C8"/>
          <rect x="4" y="4" width="20" height="16" rx="2.5" fill="#DFF5FF"/>
          <rect x="2" y="24" width="24" height="24" rx="5" fill="#FFB8DC"/>
          <circle cx="10" cy="32" r="2" fill="#FFFFFF" stroke="none"/>
          <circle cx="18" cy="32" r="2" fill="#FFFFFF" stroke="none"/>
          <circle cx="14" cy="40" r="2.5" fill="#FF5CAB" stroke="none"/>
          <path d="M26 22 Q36 28 32 42" fill="none" stroke="#FF74BA" stroke-width="2.5"/>
          <circle cx="32" cy="44" r="4.5" fill="#FFFFFF" stroke="#FF5CAB" stroke-width="2"/>
        </g>`;
    }
    if (propId === "icedLatte") {
      return `
        ${sideCat}
        <g transform="translate(84 252)" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round">
          <line x1="18" y1="-12" x2="15" y2="10" stroke="#FF77BA" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M4 10 Q16 -2 28 10 Z" fill="#FFFFFF" opacity="0.88"/>
          <path d="M5 10 L27 10 L24 44 L8 44 Z" fill="#F2D3B3"/>
          <path d="M7 22 Q16 27 25 22 L24 44 L8 44 Z" fill="#FFF8EE" stroke="none" opacity="0.72"/>
          <rect x="6" y="24" width="20" height="10" rx="2" fill="#FFB6DA" stroke-width="2.4"/>
          <path d="M5 10 L27 10 L24 44 L8 44 Z" fill="none"/>
        </g>`;
    }
    if (propId === "laptop") {
      return `
        ${sideCat}
        <g transform="translate(216 266) rotate(8)" stroke="${LINE}" stroke-width="3.8" stroke-linejoin="round">
          <rect x="0" y="0" width="46" height="30" rx="5" fill="#D3E3FD"/>
          <circle cx="23" cy="15" r="5" fill="#FFFFFF" stroke="none"/>
          <path d="M-4 30 L50 30 L46 37 L0 37 Z" fill="#A9C5F4"/>
        </g>`;
    }
    if (propId === "heartAura") {
      return `
        ${sideCat}
        <g fill="#FF7BBE" stroke="#FFFFFF" stroke-width="2.2">
          <path d="M78 134 C66 125 60 118 60 112 a8 8 0 0 1 18 -2 a8 8 0 0 1 18 2 c0 6-6 13-18 22z"/>
          <path d="M292 124 C282 116 278 111 278 106 a6.5 6.5 0 0 1 14 -2 a6.5 6.5 0 0 1 14 2 c0 5-4 10-14 18z" fill="#FFB2D8"/>
          <path d="M68 232 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#FFFFFF"/>
          <path d="M298 222 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4z" fill="#FFF2B8"/>
        </g>`;
    }
    // Default: Cool Sunglasses Cat sitting right beside Sheyla!
    return sideCat;
  }

  function buildDollSVG(look, includeBackdrop = false) {
    const bd = BACKDROPS.find((b) => b.id === look.backdrop) || BACKDROPS[0];
    const bgRect = includeBackdrop
      ? `<rect width="360" height="440" fill="url(#exportBgGrad)"/>
         <circle cx="180" cy="210" r="145" fill="#ffffff" opacity="0.45"/>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440" class="dressup-doll-svg" role="img" aria-label="Dress up Sheyla character">
      <defs>
        <linearGradient id="exportBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bd.canvasA}"/>
          <stop offset="100%" stop-color="${bd.canvasB}"/>
        </linearGradient>
        <linearGradient id="hairOmbreGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D8F4EE"/>
          <stop offset="68%" stop-color="#D2F1EA"/>
          <stop offset="100%" stop-color="#FFB8DC"/>
        </linearGradient>
        <linearGradient id="eyeIrisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#293E66"/>
          <stop offset="65%" stop-color="#45679E"/>
          <stop offset="100%" stop-color="#87B0E6"/>
        </linearGradient>
        <linearGradient id="shadesLensGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#A6C8F8"/>
          <stop offset="50%" stop-color="#6A8CC4"/>
          <stop offset="100%" stop-color="#3E588A"/>
        </linearGradient>
      </defs>
      ${bgRect}
      <!-- Soft pastel floor shadow -->
      <ellipse cx="186" cy="414" rx="108" ry="12" fill="rgba(186, 74, 132, 0.22)"/>
      <g class="doll-breathe">
        ${buildHairBack(look.hair)}
        ${buildBodyBase(look.top)}
        ${buildShoes(look.shoes)}
        ${buildBottom(look.bottom)}
        ${buildTop(look.top)}
        ${buildHeadAndEyes(look.eyewear)}
        ${buildHairFront(look.hair)}
        ${buildEyewear(look.eyewear)}
        ${buildHairAcc(look.hair)}
        ${buildProp(look.prop)}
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

    let look = { ...DEFAULT_LOOK };
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) look = { ...DEFAULT_LOOK, ...JSON.parse(saved) };
    } catch (_) {}

    let activeCat = "top";
    const catKeys = Object.keys(WARDROBE);

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(look));
      } catch (_) {}
    }

    function getItem(cat, id) {
      return WARDROBE[cat].items.find((x) => x.id === id) || WARDROBE[cat].items[0];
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
      dollMount.innerHTML = buildDollSVG(look, false);
      if (pop) {
        dollMount.classList.remove("doll-pop");
        void dollMount.offsetWidth;
        dollMount.classList.add("doll-pop");
      }
      const topItem = getItem("top", look.top);
      const hairItem = getItem("hair", look.hair);
      if (badgeEl) {
        badgeEl.textContent = `${topItem.name.toUpperCase()} · ${hairItem.name.toUpperCase()}`;
      }
    }

    function renderCategories() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      catListEl.innerHTML = "";
      catKeys.forEach((key) => {
        const cat = WARDROBE[key];
        const worn = getItem(key, look[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `char-thumb dressup-cat-btn${key === activeCat ? " selected" : ""}`;
        btn.dataset.cat = key;
        btn.innerHTML = `
          <span class="dcat-ico">${cat.icon}</span>
          <span class="dcat-name">${lang === "zh" ? cat.zh : cat.en}</span>
          <span class="dcat-worn">${lang === "zh" ? worn.zh : worn.name}</span>
        `;
        btn.addEventListener("click", () => {
          activeCat = key;
          hooks.playTone("click");
          renderCategories();
          renderItems();
        });
        catListEl.appendChild(btn);
      });
    }

    function renderItems() {
      const lang = hooks.getLang ? hooks.getLang() : "en";
      const cat = WARDROBE[activeCat];
      itemsBar.innerHTML = "";
      cat.items.forEach((item) => {
        const active = look[activeCat] === item.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `wardrobe-pill${active ? " active" : ""}`;
        btn.dataset.itemId = item.id;
        btn.innerHTML = `<i class="wp-swatch" style="background:${item.swatch}"></i><span>${lang === "zh" ? item.zh : item.name}</span>`;
        btn.addEventListener("click", (e) => {
          look[activeCat] = item.id;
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
      catKeys.forEach((key) => {
        const arr = WARDROBE[key].items;
        look[key] = arr[Math.floor(Math.random() * arr.length)].id;
      });
      look.backdrop = BACKDROPS[Math.floor(Math.random() * BACKDROPS.length)].id;
      saveState();
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);
      renderBackdrop();
      renderDoll(true);
      renderCategories();
      renderItems();
      hooks.showToast("🎲 随机千禧穿搭完成！好看吗 ♡");
    }

    function resetLook() {
      look = { ...DEFAULT_LOOK };
      saveState();
      hooks.playTone("click");
      renderBackdrop();
      renderDoll(true);
      renderCategories();
      renderItems();
      hooks.showToast("↺ 已恢复 4C 冰雾绿发默认造型 ♡");
    }

    function saveLookPolaroid(e) {
      hooks.playTone("sparkle");
      hooks.spawnSparkles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 14);
      const svgStr = buildDollSVG(look, true);
      const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 720;
        canvas.height = 880;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 720, 880);
        URL.revokeObjectURL(url);
        const dataUrl = canvas.toDataURL("image/png");
        const topItem = getItem("top", look.top);
        const caption = `my ${topItem.name.toLowerCase()} look ♡`;
        if (typeof hooks.onSavePolaroid === "function") {
          hooks.onSavePolaroid(dataUrl, caption);
        }
        hooks.showToast("📸 穿搭已存进 Photo Booth 拍立得！点击可下载 ♡");
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        hooks.showToast("✨ 当前穿搭已自动保存 ♡");
      };
      img.src = url;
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
        renderCategories();
        renderItems();
      },
      getLook: () => ({ ...look })
    };
  };
})();
