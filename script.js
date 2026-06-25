const ASSET_ROOT = "assets/copilot/";
const LANDING_MODEL_URL = "assets/johwska-reference/johanna35k.glb";
const LANDING_ENV_URL = "assets/johwska-reference/env-1024x512-crop.jpg";
const PRODUCTS_URL = "products.html";
const secondPagePlanets = [
  {
    id: "cosmic",
    label: "Cosmic",
    image: "assets/home/second/planets/planet-purple-cut.png",
    accent: "#e57cff"
  },
  {
    id: "sunburst",
    label: "Sunburst",
    image: "assets/home/second/planets/planet-lava-ring-cut.png",
    accent: "#ff8b1d"
  },
  {
    id: "moonwave",
    label: "Moonwave",
    image: "assets/home/second/planets/planet-blue-cut.png",
    accent: "#62b7ff"
  },
  {
    id: "elevate",
    label: "Elevate",
    image: "assets/home/second/planets/planet-green-cut.png",
    accent: "#94f1c5"
  },
  {
    id: "oceanbreeze",
    label: "Ocean Breeze",
    image: "assets/home/second/planets/planet-pastel-cut.png",
    accent: "#ffa2cc"
  },
  {
    id: "pinetrail",
    label: "Pine Trail",
    image: "assets/home/second/planets/planet-gold-cut.png",
    accent: "#ffc33b"
  }
];

const SECOND_PLANET_CONTROL_DEFAULTS = {
  x: 50,
  y: 75,
  size: 25,
  glow: 100,
  brightness: 100,
  hue: 0,
  color: ""
};

const SECOND_TEXT_CONTROL_DEFAULTS = {
  x: 0,
  y: 0,
  size: 100,
  spacing: 0
};

const SECOND_TEXT_CONTROL_PRESETS = {
  titleStar: { x: 123, y: 33, size: 64, spacing: -4 },
  titleYears: { x: 21, y: 28, size: 63, spacing: 0 },
  titleAway: { x: -114, y: 25, size: 63, spacing: 0 },
  leftNote: { x: -15, y: 0, size: 100, spacing: 0 },
  rightNote: { x: -54, y: 56, size: 100, spacing: 0 },
  year2026: { x: 69, y: -5, size: 144, spacing: 29.5 },
  yearFuture: { x: 173, y: 51, size: 68, spacing: -4.5 },
  prompt: { x: 3, y: -8, size: 180, spacing: 8 }
};

const SECOND_TEXT_GROUPS = [
  { id: "titleStar", label: "STAR" },
  { id: "titleYears", label: "YEARS" },
  { id: "titleAway", label: "AWAY" },
  { id: "leftNote", label: "Left copy" },
  { id: "rightNote", label: "Right copy" },
  { id: "year2026", label: "2026" },
  { id: "yearFuture", label: "FUTURE" },
  { id: "prompt", label: "Prompt" }
];

const HOME_TEXT_CONTROL_DEFAULTS = {
  text: "",
  x: 0,
  y: 0,
  size: 100,
  spacing: 0
};

const HOME_TEXT_CONTROL_PRESETS = {
  menuRepertoire: { x: -5, y: 0, size: 100, spacing: 2.5 },
  menuProducts: { x: 0, y: 0, size: 100, spacing: 2.5 },
  menuFlavours: { x: 0, y: 0, size: 100, spacing: 2.5 },
  menuNarrative: { x: 0, y: 0, size: 100, spacing: 3 },
  menuAbout: { x: 0, y: 0, size: 100, spacing: 3.5 },
  menuBrandStory: { x: 0, y: 0, size: 100, spacing: 0.5 },
  menuConnect: { x: 0, y: 0, size: 100, spacing: 2.5 },
  menuLiaison: { x: 0, y: 0, size: 100, spacing: 1.5 },
  menuForBrands: { x: 0, y: 0, size: 100, spacing: 1.5 },
  menuForAgencies: { x: 0, y: 0, size: 100, spacing: 1.5 },
  discover: { x: 0, y: 0, size: 142, spacing: 1.5 },
  contact: { x: 5, y: 0, size: 110, spacing: 0 },
  headlineBrand: { text: "STAR", x: 57, y: 0, size: 180, spacing: 42 },
  headlineLine1: { x: 0, y: 26, size: 100, spacing: 4 },
  headlineLine2: { text: "who refuse to settle", x: 0, y: 28, size: 100, spacing: 3.5 },
  headlineYear: { x: 0, y: 16, size: 100, spacing: 3.5 }
};

const HOME_TEXT_GROUPS = [
  { id: "menuRepertoire", label: "Repertoire", text: "Repertoire" },
  { id: "menuProducts", label: "Products", text: "Products" },
  { id: "menuFlavours", label: "Flavours", text: "Flavours" },
  { id: "menuNarrative", label: "Narrative", text: "Narrative" },
  { id: "menuAbout", label: "About", text: "About" },
  { id: "menuBrandStory", label: "Brand story", text: "Brand story" },
  { id: "menuConnect", label: "Connect", text: "Connect" },
  { id: "menuLiaison", label: "Liaison", text: "Liaison" },
  { id: "menuForBrands", label: "For Brands", text: "For Brands" },
  { id: "menuForAgencies", label: "For Agencies", text: "For Agencies" },
  { id: "discover", label: "Discover", text: "Discover" },
  { id: "contact", label: "Get in touch", text: "Get in touch" },
  { id: "headlineBrand", label: "STAR.", text: "STAR." },
  { id: "headlineLine1", label: "Functional sparkle", text: "Functional sparkle for those" },
  { id: "headlineLine2", label: "Refuse to settle", text: "who refuse to settle." },
  { id: "headlineYear", label: "2026-Future", text: "2026-Future" }
];

const products = [
  {
    id: "sunburst",
    label: "Sunburst",
    shortLabel: "SUNBURST",
    page: "take-off.html",
    accent: "#FFB24A",
    accentSoft: "rgba(255, 178, 74, 0.4)",
    gradient: "linear-gradient(180deg, #6E2206 0%, #C64008 42%, #FF8218 100%)",
    productImage: "star/sunburst-can.png",
    tailCardImage: "assets/detail/tail/cards/sunburst-alien-card.png",
    planetImage: "star/planets/sunburst-planet.webp",
    layers: ["star/backgrounds/sunburst-scene.webp"],
    detailLayers: ["star/layered/sunburst/base.webp"],
    artBackground: true,
    scene: "takeoff",
    metricLeft: "330ml",
    metricRight: "Citrus Sparkle",
    headline: ["活力气泡款", "清爽提神", "西柚橙香"],
    description: [
      "Sunburst 以西柚、甜橙和轻盈气泡打开味觉，入口明亮、收尾干净，适合早晨、运动后或需要一点精神火花的时刻。",
      "鲜明的橙色视觉和果香层次让它像一束可饮用的阳光，清爽提神，同时保持轻负担的日常口感。"
    ],
    specs: [
      ["Flavor", "西柚 / 甜橙"],
      ["Style", "活力气泡饮"],
      ["Volume", "330ml"],
      ["Mood", "清爽提神"],
      ["Finish", "明亮柑橘香"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/sunburst/clouds.webp"],
      ["layered-ground", "star/layered/sunburst/ground.webp"],
      ["layered-character", "star/layered/sunburst/character.webp"]
    ]
  },
  {
    id: "moonwave",
    label: "Moonwave",
    shortLabel: "MOONWAVE",
    page: "touch-down.html",
    accent: "#8FCBFF",
    accentSoft: "rgba(143, 203, 255, 0.38)",
    gradient: "linear-gradient(180deg, #06152F 0%, #073569 45%, #0D6DA8 100%)",
    productImage: "star/moonwave-can.png",
    tailCardImage: "assets/detail/tail/cards/moonwave-alien-card.png",
    planetImage: "star/planets/moonwave-planet.webp",
    layers: ["star/backgrounds/moonwave-scene.webp"],
    detailLayers: ["star/layered/moonwave/base.webp"],
    artBackground: true,
    scene: "touchdown",
    metricLeft: "330ml",
    metricRight: "Blueberry Chamomile",
    headline: ["宁静晚安款", "柔和舒缓", "蓝莓洋甘菊"],
    description: [
      "Moonwave 用蓝莓的圆润果感搭配洋甘菊香气，像夜空下的柔和波纹，让节奏慢下来。",
      "它适合傍晚放松、睡前仪式感或结束忙碌一天后的轻饮场景，口感温和，不抢戏，却有记忆点。"
    ],
    specs: [
      ["Flavor", "蓝莓 / 洋甘菊"],
      ["Style", "晚安舒缓饮"],
      ["Volume", "330ml"],
      ["Mood", "柔和放松"],
      ["Finish", "微甜花香"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/moonwave/clouds.webp"],
      ["layered-ground", "star/layered/moonwave/ground.webp"],
      ["layered-character", "star/layered/moonwave/character.webp"]
    ]
  },
  {
    id: "elevate",
    label: "Elevate",
    shortLabel: "ELEVATE",
    page: "high-point.html",
    accent: "#B4EF88",
    accentSoft: "rgba(180, 239, 136, 0.38)",
    gradient: "linear-gradient(180deg, #0C3B22 0%, #1C6A36 45%, #73B35E 100%)",
    productImage: "star/elevate-can.png",
    tailCardImage: "assets/detail/tail/cards/elevate-alien-card.png",
    planetImage: "star/planets/elevate-planet.webp",
    layers: ["star/backgrounds/elevate-scene.webp"],
    detailLayers: ["star/layered/elevate/base.webp"],
    artBackground: true,
    scene: "highpoint",
    metricLeft: "330ml",
    metricRight: "Lime Mint",
    headline: ["轻能量款", "清新唤醒", "青柠薄荷"],
    description: [
      "Elevate 以青柠的酸亮和薄荷的清凉建立第一口印象，清新、轻盈、醒神。",
      "它适合午后补能、学习办公或长途出行，用干净的草本气息带来持续但不厚重的能量感。"
    ],
    specs: [
      ["Flavor", "青柠 / 薄荷"],
      ["Style", "轻能量饮"],
      ["Volume", "330ml"],
      ["Mood", "清新唤醒"],
      ["Finish", "薄荷凉感"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/elevate/clouds.webp"],
      ["layered-ground", "star/layered/elevate/ground.webp"],
      ["layered-character", "star/layered/elevate/character.webp"]
    ]
  },
  {
    id: "cosmic",
    label: "Cosmic",
    shortLabel: "COSMIC",
    page: "product.html?id=cosmic",
    accent: "#CA82FF",
    accentSoft: "rgba(202, 130, 255, 0.38)",
    gradient: "linear-gradient(180deg, #21083E 0%, #5C2186 45%, #8D4FC4 100%)",
    productImage: "star/cosmic-can.png",
    tailCardImage: "assets/detail/tail/cards/cosmic-alien-card.png",
    planetImage: "star/planets/cosmic-planet.webp",
    layers: ["star/backgrounds/cosmic-scene.webp"],
    detailLayers: ["star/layered/cosmic/base.webp"],
    artBackground: true,
    scene: "highpoint",
    metricLeft: "330ml",
    metricRight: "Grape Kombucha",
    headline: ["发酵果茶款", "果香微酸", "层次丰富"],
    description: [
      "Cosmic 把葡萄果香和发酵茶感叠在一起，带来微酸、微甜、带一点神秘感的复合口味。",
      "它更适合慢饮和搭配餐食，前调是葡萄的鲜活，中段有茶感支撑，尾韵留下轻微发酵香。"
    ],
    specs: [
      ["Flavor", "葡萄 / 发酵茶"],
      ["Style", "发酵果茶饮"],
      ["Volume", "330ml"],
      ["Mood", "层次丰富"],
      ["Finish", "微酸果香"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/cosmic/clouds.webp"],
      ["layered-ground", "star/layered/cosmic/ground.webp"],
      ["layered-character", "star/layered/cosmic/character.webp"]
    ]
  },
  {
    id: "pinetrail",
    label: "Pine Trail",
    shortLabel: "PINE TRAIL",
    page: "product.html?id=pinetrail",
    accent: "#E6BD52",
    accentSoft: "rgba(230, 189, 82, 0.36)",
    gradient: "linear-gradient(180deg, #3A2607 0%, #8A5F13 45%, #D59A27 100%)",
    productImage: "star/pine-trail-can.png",
    tailCardImage: "assets/detail/tail/cards/pinetrail-alien-card.png",
    planetImage: "star/planets/pine-trail-planet.webp",
    layers: ["star/backgrounds/pine-trail-scene.webp"],
    detailLayers: ["star/layered/pinetrail/base.webp"],
    artBackground: true,
    scene: "highpoint",
    metricLeft: "330ml",
    metricRight: "Cold Brew Oolong",
    headline: ["自然茶饮款", "茶香清透", "回甘顺滑"],
    description: [
      "Pine Trail 以冷萃乌龙茶感为基底，带出山林、溪谷和温润回甘的视觉与味觉联想。",
      "它不强调强刺激，而是用清透茶香和顺滑尾韵建立高级日常感，适合办公、阅读和户外休息。"
    ],
    specs: [
      ["Flavor", "乌龙茶 / 山林香"],
      ["Style", "自然茶饮"],
      ["Volume", "330ml"],
      ["Mood", "清透回甘"],
      ["Finish", "顺滑茶香"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/pinetrail/clouds.webp"],
      ["layered-ground", "star/layered/pinetrail/ground.webp"],
      ["layered-character", "star/layered/pinetrail/character.webp"]
    ]
  },
  {
    id: "oceanbreeze",
    label: "Ocean Breeze",
    shortLabel: "OCEAN BREEZE",
    page: "product.html?id=oceanbreeze",
    accent: "#70F2FF",
    accentSoft: "rgba(112, 242, 255, 0.38)",
    gradient: "linear-gradient(180deg, #073548 0%, #00808C 45%, #2BD3C8 100%)",
    productImage: "star/ocean-breeze-can.png",
    tailCardImage: "assets/detail/tail/cards/oceanbreeze-alien-card.png",
    planetImage: "star/planets/ocean-breeze-planet.webp",
    layers: ["star/backgrounds/ocean-breeze-scene.webp"],
    detailLayers: ["star/layered/oceanbreeze/base.webp"],
    artBackground: true,
    scene: "touchdown",
    metricLeft: "330ml",
    metricRight: "Coconut Sea Salt",
    headline: ["补水恢复款", "轻盈补水", "椰青海盐"],
    description: [
      "Ocean Breeze 用椰青、海盐和清爽水感塑造海风般的补水体验，入口轻盈，尾调带一点矿物感。",
      "它适合运动后、炎热天气和长时间工作后的恢复时刻，把海洋气息装进一罐清凉里。"
    ],
    specs: [
      ["Flavor", "椰青 / 海盐"],
      ["Style", "电解质补水饮"],
      ["Volume", "330ml"],
      ["Mood", "轻盈恢复"],
      ["Finish", "清爽海盐感"]
    ],
    detailArt: [
      ["layered-clouds", "star/layered/oceanbreeze/clouds.webp"],
      ["layered-ground", "star/layered/oceanbreeze/ground.webp"],
      ["layered-character", "star/layered/oceanbreeze/character.webp"]
    ]
  }
];

const app = document.querySelector("#app");
const productNav = document.querySelector(".product-nav");
const body = document.body;
const page = body.dataset.page || "products";
const requestedProductId = page === "product" ? new URLSearchParams(window.location.search).get("id") : page;
let currentIndex = Math.max(0, products.findIndex((product) => product.id === requestedProductId));
let productTransitionLocked = false;
let wheelDelta = 0;
let wheelResetTimer;

const CONTROL_STORAGE_KEY = "starDesignerControls";
const HELMET_FX_STORAGE_KEY = "starHelmetFxControls";
const MUSIC_STATE_STORAGE_KEY = "starBackgroundMusicState";
const CONTROL_PRESET_VERSION = "old-console-layout-2026-06-23";
const BACKGROUND_MUSIC_URL = "assets/audio/star-bg-loop.mp3";
const CONTROL_DEFAULTS = {
  controlPresetVersion: CONTROL_PRESET_VERSION,
  brandText: "STAR",
  taglineTop: "Sparkling",
  taglineBottom: "& functional",
  accent: "",
  bgBrightness: 100,
  bgSaturation: 100,
  bgBlur: 0,
  bgDim: 0,
  cloudOpacity: 42,
  starOpacity: 82,
  motionSpeed: 100,
  productScale: 100,
  planetScale: 100,
  planetOffset: 0,
  secondPlanetControls: {},
  secondLeftHandX: 38.4,
  secondLeftHandY: 75.6,
  secondLeftHandSize: 22.3,
  secondLeftHandRotate: -3.5,
  secondLeftHandBrightness: 45,
  secondLeftHandSaturation: 40,
  secondLeftHandHue: -3,
  secondRightHandX: 59.4,
  secondRightHandY: 76.1,
  secondRightHandSize: 22.3,
  secondRightHandRotate: 0,
  secondRightHandBrightness: 45,
  secondRightHandSaturation: 40,
  secondRightHandHue: 12,
  secondTextActive: "titleStar",
  secondTextControls: {},
  homeTextActive: "headlineBrand",
  homeTextControls: {}
};
const SECOND_CONTROL_KEYS = [
  "secondLeftHandX",
  "secondLeftHandY",
  "secondLeftHandSize",
  "secondLeftHandRotate",
  "secondLeftHandBrightness",
  "secondLeftHandSaturation",
  "secondLeftHandHue",
  "secondRightHandX",
  "secondRightHandY",
  "secondRightHandSize",
  "secondRightHandRotate",
  "secondRightHandBrightness",
  "secondRightHandSaturation",
  "secondRightHandHue"
];
let controlState = loadControlState();

if (page === "landing") {
  renderLandingPage();
} else if (page === "products") {
  currentIndex = 0;
  renderProductsPage();
} else {
  renderDetailPage(products[currentIndex]);
}

setupChrome();
initSiteCursor();
initLoader();
applyControlState();
removeAllControlConsoles();

function asset(path) {
  return `${ASSET_ROOT}${path}`;
}

function removeAllControlConsoles() {
  body.classList.remove("console-open", "second-console-open", "home-text-console-open");
  document.querySelectorAll([
    ".designer-toggle",
    ".designer-console",
    ".second-console-toggle",
    ".second-console",
    ".home-text-console-toggle",
    ".home-text-console"
  ].join(",")).forEach((item) => item.remove());
}

function setTheme(product) {
  body.style.setProperty("--accent", product.accent);
  body.style.setProperty("--accent-soft", product.accentSoft);
  body.style.setProperty("--gradient", product.gradient);
  applyControlState();
}

function renderLandingPage() {
  document.title = "STAR - Home";
  if (productNav) {
    productNav.innerHTML = "";
  }
  app.innerHTML = `
    <section class="home-video-page" data-home-section="video" aria-label="STAR home video">
      <video class="home-video" src="assets/home/home.mp4" autoplay muted loop playsinline webkit-playsinline preload="auto"></video>
      <div class="home-video-vignette" aria-hidden="true"></div>
      <div class="home-ui" aria-label="STAR home navigation">
        <a class="home-brand-logo" href="products.html" aria-label="STAR products">
          <img src="assets/home/star-logo-white.png" alt="STAR">
        </a>

        <nav class="home-menu" aria-label="Home menu">
          <section class="home-menu-group">
            <h2><span class="home-glyph triangle"></span><span class="home-text-unit" data-home-text="menuRepertoire">Repertoire</span></h2>
            <a href="products.html"><span class="home-text-unit" data-home-text="menuProducts">Products</span></a>
            <a href="#second"><span class="home-text-unit" data-home-text="menuFlavours">Flavours</span></a>
          </section>
          <section class="home-menu-group">
            <h2><span class="home-glyph circle"></span><span class="home-text-unit" data-home-text="menuNarrative">Narrative</span></h2>
            <a href="#second"><span class="home-text-unit" data-home-text="menuAbout">About</span></a>
            <a href="#second"><span class="home-text-unit" data-home-text="menuBrandStory">Brand story</span></a>
            <a href="#second"><span class="home-text-unit" data-home-text="menuConnect">Connect</span></a>
          </section>
          <section class="home-menu-group">
            <h2><span class="home-glyph square"></span><span class="home-text-unit" data-home-text="menuLiaison">Liaison</span></h2>
            <a href="#second"><span class="home-text-unit" data-home-text="menuForBrands">For Brands</span></a>
            <a href="#second"><span class="home-text-unit" data-home-text="menuForAgencies">For Agencies</span></a>
          </section>
        </nav>

        <div class="home-time" aria-label="Local time">
          <span>23:21:49</span>
          <strong>CST</strong>
        </div>

        <a class="home-discover" href="#second"><span class="home-text-unit" data-home-text="discover">Discover</span></a>

        <a class="home-contact" href="#second" aria-label="Get in touch">
          <span class="home-text-unit" data-home-text="contact">Get in touch</span>
          <strong>→</strong>
        </a>

        <div class="home-headline" aria-label="STAR hero copy">
          <span class="corner corner-tl"></span>
          <span class="corner corner-tr"></span>
          <h1>
            <span class="home-headline-line home-text-unit" data-home-text="headlineBrand">STAR.</span>
            <span class="home-headline-line home-text-unit" data-home-text="headlineLine1">Functional sparkle for those</span>
            <span class="home-headline-line home-text-unit" data-home-text="headlineLine2">who refuse to settle.</span>
          </h1>
          <p class="home-year-line"><span class="home-text-unit" data-home-text="headlineYear">2026-Future</span></p>
          <p>2026—Future</p>
          <span class="corner corner-bl"></span>
          <span class="corner corner-br"></span>
        </div>

        <div class="home-equalizer" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
      </div>
    </section>
    <section id="second" class="home-second-page" data-home-section="second" aria-label="Interactive product planet">
      <canvas class="second-galaxy" data-second-galaxy aria-hidden="true"></canvas>
      <div class="second-stars" aria-hidden="true"></div>
      <div class="second-editorial-copy" aria-hidden="true">
        <div class="second-editorial-title">
          <span class="second-editorial-text-unit" data-second-text="titleStar">STAR</span>
          <span class="second-editorial-text-unit" data-second-text="titleYears">YEARS</span>
          <span class="second-editorial-text-unit" data-second-text="titleAway">AWAY</span>
        </div>
        <p class="second-editorial-note second-editorial-note-left second-editorial-text-unit" data-second-text="leftNote">一颗为日常补给而生的星球饮品，我们把清爽、能量和想象力装进同一罐。</p>
        <p class="second-editorial-note second-editorial-note-right second-editorial-text-unit" data-second-text="rightNote">下一站……开罐</p>
        <div class="second-editorial-year second-editorial-year-left second-editorial-text-unit" data-second-text="year2026">2026</div>
        <div class="second-editorial-year second-editorial-year-right second-editorial-text-unit" data-second-text="yearFuture">FUTURE</div>
        <p class="second-editorial-prompt second-editorial-text-unit" data-second-text="prompt">点击星球进入产品页</p>
      </div>
      <div class="second-stage" data-second-stage>
        <div class="second-astronaut-wrap">
          <img class="second-astronaut" src="assets/home/second/astronaut-body.png" alt="">
          <div class="second-helmet-reflection" aria-hidden="true">
            <img data-second-reflection src="${secondPagePlanets[0].image}" alt="">
          </div>
          <div class="second-helmet-fx" data-second-helmet-fx aria-hidden="true">
            <img class="second-helmet-face" src="assets/home/second/alien-face-underlay.png" alt="">
          </div>
          <a class="second-planet-link" href="${PRODUCTS_URL}" data-second-planet aria-label="Open STAR products">
            <span class="second-planet-glow" aria-hidden="true"></span>
            <span class="second-planet-orbit">
              <img data-second-planet-image src="${secondPagePlanets[0].image}" alt="STAR ${secondPagePlanets[0].label} planet">
            </span>
          </a>
          <img class="second-hand second-hand-left" src="assets/home/second/astronaut-hand-left.png" alt="">
          <img class="second-hand second-hand-right" src="assets/home/second/astronaut-hand-right.png" alt="">
        </div>
      </div>
    </section>
  `;
  setupHomeVideoScroll();
  setupHomeClock();
  setupSecondPlanetStage();
  setupSecondHelmetFx();
  setupSecondGalaxyBackground();
}

function setupSecondGalaxyBackground() {
  const canvas = document.querySelector("[data-second-galaxy]");
  const section = document.querySelector(".home-second-page");
  if (!canvas || !section) {
    return;
  }

  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false
  });

  if (!gl) {
    canvas.classList.add("is-fallback");
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vertexShaderSource = `
    attribute vec2 a_position;
    varying vec2 vUv;

    void main() {
      vUv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fragmentShaderSource = `
    precision highp float;

    uniform float uTime;
    uniform vec3 uResolution;
    uniform vec2 uFocal;
    uniform vec2 uRotation;
    uniform float uStarSpeed;
    uniform float uDensity;
    uniform float uHueShift;
    uniform float uSpeed;
    uniform vec2 uMouse;
    uniform float uGlowIntensity;
    uniform float uSaturation;
    uniform bool uMouseRepulsion;
    uniform float uTwinkleIntensity;
    uniform float uRotationSpeed;
    uniform float uRepulsionStrength;
    uniform float uMouseActiveFactor;
    uniform float uAutoCenterRepulsion;
    uniform bool uTransparent;

    varying vec2 vUv;

    #define NUM_LAYER 4.0
    #define STAR_COLOR_CUTOFF 0.2
    #define MAT45 mat2(0.7071, -0.7071, 0.7071, 0.7071)
    #define PERIOD 3.0

    float Hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float tri(float x) {
      return abs(fract(x) * 2.0 - 1.0);
    }

    float tris(float x) {
      float t = fract(x);
      return 1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0));
    }

    float trisn(float x) {
      float t = fract(x);
      return 2.0 * (1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0))) - 1.0;
    }

    vec3 hsv2rgb(vec3 c) {
      vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
      vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
      return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
    }

    float Star(vec2 uv, float flare) {
      float d = max(length(uv), 0.001);
      float m = (0.05 * uGlowIntensity) / d;
      float rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
      m += rays * flare * uGlowIntensity;
      uv *= MAT45;
      rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
      m += rays * 0.3 * flare * uGlowIntensity;
      m *= smoothstep(1.0, 0.2, d);
      return m;
    }

    vec3 StarLayer(vec2 uv) {
      vec3 col = vec3(0.0);
      vec2 gv = fract(uv) - 0.5;
      vec2 id = floor(uv);

      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec2 offset = vec2(float(x), float(y));
          vec2 si = id + offset;
          float seed = Hash21(si);
          float size = fract(seed * 345.32);
          float glossLocal = tri(uStarSpeed / (PERIOD * seed + 1.0));
          float flareSize = smoothstep(0.9, 1.0, size) * glossLocal;

          float red = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + vec2(1.0))) + STAR_COLOR_CUTOFF;
          float blu = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + vec2(3.0))) + STAR_COLOR_CUTOFF;
          float grn = min(red, blu) * seed;
          vec3 base = vec3(red, grn, blu);

          float hue = atan(base.g - base.r, base.b - base.r) / 6.28318 + 0.5;
          hue = fract(hue + uHueShift / 360.0);
          float gray = dot(base, vec3(0.299, 0.587, 0.114));
          float sat = length(base - vec3(gray)) * uSaturation;
          float val = max(max(base.r, base.g), base.b);
          base = hsv2rgb(vec3(hue, sat, val));

          vec2 pad = vec2(
            tris(seed * 34.0 + uTime * uSpeed / 10.0),
            tris(seed * 38.0 + uTime * uSpeed / 30.0)
          ) - 0.5;

          float star = Star(gv - offset - pad, flareSize);
          float twinkle = trisn(uTime * uSpeed + seed * 6.2831) * 0.5 + 1.0;
          twinkle = mix(1.0, twinkle, uTwinkleIntensity);
          col += star * twinkle * size * base;
        }
      }

      return col;
    }

    void main() {
      vec2 focalPx = uFocal * uResolution.xy;
      vec2 uv = (vUv * uResolution.xy - focalPx) / uResolution.y;

      if (uAutoCenterRepulsion > 0.0) {
        float centerDist = max(length(uv), 0.001);
        vec2 repulsion = normalize(uv) * (uAutoCenterRepulsion / (centerDist + 0.1));
        uv += repulsion * 0.05;
      } else if (uMouseRepulsion) {
        vec2 mousePosUV = (uMouse * uResolution.xy - focalPx) / uResolution.y;
        float mouseDist = max(length(uv - mousePosUV), 0.001);
        vec2 repulsion = normalize(uv - mousePosUV) * (uRepulsionStrength / (mouseDist + 0.1));
        uv += repulsion * 0.05 * uMouseActiveFactor;
      } else {
        uv += (uMouse - vec2(0.5)) * 0.1 * uMouseActiveFactor;
      }

      float autoRotAngle = uTime * uRotationSpeed;
      mat2 autoRot = mat2(cos(autoRotAngle), -sin(autoRotAngle), sin(autoRotAngle), cos(autoRotAngle));
      uv = autoRot * uv;
      uv = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * uv;

      vec3 col = vec3(0.0);

      for (int layer = 0; layer < 4; layer++) {
        float i = float(layer) / NUM_LAYER;
        float depth = fract(i + uStarSpeed * uSpeed);
        float scale = mix(20.0 * uDensity, 0.5 * uDensity, depth);
        float fade = depth * smoothstep(1.0, 0.9, depth);
        col += StarLayer(uv * scale + i * 453.32) * fade;
      }

      if (uTransparent) {
        float alpha = smoothstep(0.0, 0.3, length(col));
        gl_FragColor = vec4(col, min(alpha, 1.0));
      } else {
        gl_FragColor = vec4(col, 1.0);
      }
    }
  `;

  const createShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn("Second page galaxy shader failed:", gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
  const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
  if (!vertexShader || !fragmentShader) {
    canvas.classList.add("is-fallback");
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Second page galaxy program failed:", gl.getProgramInfoLog(program));
    canvas.classList.add("is-fallback");
    return;
  }

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const positionAttribute = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(positionAttribute);
  gl.vertexAttribPointer(positionAttribute, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    time: gl.getUniformLocation(program, "uTime"),
    resolution: gl.getUniformLocation(program, "uResolution"),
    focal: gl.getUniformLocation(program, "uFocal"),
    rotation: gl.getUniformLocation(program, "uRotation"),
    starSpeed: gl.getUniformLocation(program, "uStarSpeed"),
    density: gl.getUniformLocation(program, "uDensity"),
    hueShift: gl.getUniformLocation(program, "uHueShift"),
    speed: gl.getUniformLocation(program, "uSpeed"),
    mouse: gl.getUniformLocation(program, "uMouse"),
    glowIntensity: gl.getUniformLocation(program, "uGlowIntensity"),
    saturation: gl.getUniformLocation(program, "uSaturation"),
    mouseRepulsion: gl.getUniformLocation(program, "uMouseRepulsion"),
    twinkleIntensity: gl.getUniformLocation(program, "uTwinkleIntensity"),
    rotationSpeed: gl.getUniformLocation(program, "uRotationSpeed"),
    repulsionStrength: gl.getUniformLocation(program, "uRepulsionStrength"),
    mouseActiveFactor: gl.getUniformLocation(program, "uMouseActiveFactor"),
    autoCenterRepulsion: gl.getUniformLocation(program, "uAutoCenterRepulsion"),
    transparent: gl.getUniformLocation(program, "uTransparent")
  };

  const targetMouse = { x: 0.5, y: 0.5 };
  const smoothMouse = { x: 0.5, y: 0.5 };
  let targetActive = 0;
  let smoothActive = 0;
  let frameId = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.max(1, Math.floor(rect.width * ratio));
    const height = Math.max(1, Math.floor(rect.height * ratio));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    gl.viewport(0, 0, width, height);
    gl.uniform3f(uniforms.resolution, width, height, width / height);
  };

  const setStaticUniforms = () => {
    gl.uniform2f(uniforms.focal, 0.5, 0.5);
    gl.uniform2f(uniforms.rotation, 1.0, 0.0);
    gl.uniform1f(uniforms.density, 1.55);
    gl.uniform1f(uniforms.hueShift, 218);
    gl.uniform1f(uniforms.speed, reducedMotion ? 0.0 : 1.0);
    gl.uniform1f(uniforms.glowIntensity, 0.52);
    gl.uniform1f(uniforms.saturation, 0.2);
    gl.uniform1i(uniforms.mouseRepulsion, 1);
    gl.uniform1f(uniforms.twinkleIntensity, reducedMotion ? 0.0 : 0.46);
    gl.uniform1f(uniforms.rotationSpeed, reducedMotion ? 0.0 : 0.035);
    gl.uniform1f(uniforms.repulsionStrength, 2.35);
    gl.uniform1f(uniforms.autoCenterRepulsion, 0.0);
    gl.uniform1i(uniforms.transparent, 1);
  };

  const handlePointerMove = (event) => {
    const rect = section.getBoundingClientRect();
    targetMouse.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    targetMouse.y = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
    targetActive = 1;
  };

  const handlePointerLeave = () => {
    targetActive = 0;
  };

  const handlePointerEnter = () => {
    targetActive = 1;
  };

  const render = (time = 0) => {
    resize();
    smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.055;
    smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.055;
    smoothActive += (targetActive - smoothActive) * 0.055;

    const seconds = reducedMotion ? 0 : time * 0.001;
    gl.uniform1f(uniforms.time, seconds);
    gl.uniform1f(uniforms.starSpeed, reducedMotion ? 0.12 : (seconds * 0.7) / 10.0);
    gl.uniform2f(uniforms.mouse, smoothMouse.x, smoothMouse.y);
    gl.uniform1f(uniforms.mouseActiveFactor, smoothActive);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(render);
    }
  };

  const destroy = () => {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
    }
    window.removeEventListener("resize", resize);
    section.removeEventListener("pointerenter", handlePointerEnter);
    section.removeEventListener("pointermove", handlePointerMove);
    section.removeEventListener("pointerleave", handlePointerLeave);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };

  window.addEventListener("resize", resize);
  section.addEventListener("pointerenter", handlePointerEnter);
  section.addEventListener("pointermove", handlePointerMove);
  section.addEventListener("pointerleave", handlePointerLeave);
  window.addEventListener("pagehide", destroy, { once: true });

  resize();
  setStaticUniforms();
  render(0);
}

function setupSecondPlanetStage() {
  const stage = document.querySelector("[data-second-stage]");
  const planetLink = document.querySelector("[data-second-planet]");
  const planetImage = document.querySelector("[data-second-planet-image]");
  const reflection = document.querySelector("[data-second-reflection]");
  if (!stage || !planetLink || !planetImage || !reflection) {
    return;
  }

  let currentIndex = 0;
  let locked = false;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let swiped = false;

  const setPlanet = (nextIndex, direction = 1) => {
    if (locked || nextIndex === currentIndex) {
      return;
    }

    locked = true;
    currentIndex = (nextIndex + secondPagePlanets.length) % secondPagePlanets.length;
    const planet = secondPagePlanets[currentIndex];
    stage.dataset.planetIndex = String(currentIndex);
    stage.dataset.planetId = planet.id;
    stage.dataset.planetAccent = planet.accent;
    stage.style.setProperty("--planet-accent", getSecondPlanetControls(planet.id).color || planet.accent);
    stage.dataset.direction = direction > 0 ? "next" : "prev";
    stage.classList.add("is-switching");

    window.setTimeout(() => {
      planetImage.src = planet.image;
      planetImage.alt = `STAR ${planet.label} planet`;
      reflection.src = planet.image;
      applySecondControlState();
    }, 110);

    window.setTimeout(() => {
      stage.classList.remove("is-switching");
      locked = false;
    }, 430);
  };

  const go = (direction) => {
    setPlanet(currentIndex + direction, direction);
  };

  stage.dataset.planetAccent = secondPagePlanets[0].accent;
  stage.dataset.planetIndex = "0";
  stage.dataset.planetId = secondPagePlanets[0].id;
  stage.style.setProperty("--planet-accent", getSecondPlanetControls(secondPagePlanets[0].id).color || secondPagePlanets[0].accent);
  applySecondControlState(false);

  window.addEventListener("secondPlanetSelect", (event) => {
    const nextIndex = Number(event.detail?.index);
    if (!Number.isFinite(nextIndex)) {
      return;
    }
    setPlanet(nextIndex, nextIndex >= currentIndex ? 1 : -1);
  });

  planetLink.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) < 10) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    go(event.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  planetLink.addEventListener("pointerdown", (event) => {
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
    swiped = false;
  });

  planetLink.addEventListener("pointerup", (event) => {
    const deltaX = event.clientX - pointerStartX;
    const deltaY = event.clientY - pointerStartY;
    const dominant = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
    if (Math.abs(dominant) > 34) {
      swiped = true;
      go(dominant < 0 ? 1 : -1);
    }
  });

  planetLink.addEventListener("click", (event) => {
    if (swiped) {
      event.preventDefault();
      swiped = false;
    }
  });
}

function setupSecondHelmetFx() {
  const helmet = document.querySelector("[data-second-helmet-fx]");
  if (!helmet) {
    return;
  }
  const helmetWrap = helmet.closest(".second-astronaut-wrap");
  const helmetVars = {
    x: 44.2,
    y: 53.5,
    size: 88,
    opacity: 0.78,
    idleBrightness: 0.3,
    brightness: 0.36,
    saturation: 0.3,
    grayscale: 0.58,
    hue: 178,
    spot: 30,
    spotY: 34,
    reflection: 0.16
  };
  Object.assign(helmetVars, loadHelmetFxState());

  const applyHelmetVars = () => {
    helmet.style.setProperty("--helmet-face-x", `${helmetVars.x}%`);
    helmet.style.setProperty("--helmet-face-y", `${helmetVars.y}%`);
    helmet.style.setProperty("--helmet-face-size", `${helmetVars.size}%`);
    helmet.style.setProperty("--helmet-face-opacity", helmetVars.opacity);
    helmet.style.setProperty("--helmet-face-idle-brightness", helmetVars.idleBrightness);
    helmet.style.setProperty("--helmet-face-brightness", helmetVars.brightness);
    helmet.style.setProperty("--helmet-face-saturation", helmetVars.saturation);
    helmet.style.setProperty("--helmet-face-grayscale", helmetVars.grayscale);
    helmet.style.setProperty("--helmet-face-hue", `${helmetVars.hue}deg`);
    helmet.style.setProperty("--helmet-reveal-size", `${helmetVars.spot}%`);
    helmet.style.setProperty("--helmet-reveal-size-y", `${helmetVars.spotY}%`);
    helmet.style.setProperty("--helmet-reflection-opacity", helmetVars.reflection);
    updateHelmetFxPanel(helmetVars);
  };

  applyHelmetVars();
  window.helmetFx = {
    set(nextVars = {}) {
      Object.keys(nextVars).forEach((key) => {
        if (Object.hasOwn(helmetVars, key)) {
          helmetVars[key] = Number(nextVars[key]);
        }
      });
      applyHelmetVars();
      saveHelmetFxState(helmetVars);
      return { ...helmetVars };
    },
    get() {
      return { ...helmetVars };
    }
  };
  let targetX = 50;
  let targetY = 50;
  let targetActive = 0;
  let currentX = 50;
  let currentY = 50;
  let currentActive = 0;
  let frameId = 0;

  const render = () => {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    currentActive += (targetActive - currentActive) * 0.07;

    helmet.style.setProperty("--helmet-spot-x", `${currentX.toFixed(2)}%`);
    helmet.style.setProperty("--helmet-spot-y", `${currentY.toFixed(2)}%`);
    helmet.style.setProperty("--helmet-active", currentActive.toFixed(3));
    if (targetActive === 0 && currentActive < 0.06) {
      helmet.classList.remove("is-active");
      helmetWrap?.classList.remove("is-helmet-active");
    }

    const stillMoving =
      Math.abs(targetX - currentX) > 0.002 ||
      Math.abs(targetY - currentY) > 0.002 ||
      Math.abs(targetActive - currentActive) > 0.002;

    if (stillMoving) {
      frameId = window.requestAnimationFrame(render);
    } else {
      frameId = 0;
    }
  };

  const startRender = () => {
    if (!frameId) {
      frameId = window.requestAnimationFrame(render);
    }
  };

  const setPointer = (event) => {
    const rect = helmet.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    targetX = Math.max(14, Math.min(86, x * 100));
    targetY = Math.max(18, Math.min(82, y * 100));
    targetActive = 1;
    helmet.classList.add("is-active");
    helmetWrap?.classList.add("is-helmet-active");
    startRender();
  };

  const resetPointer = () => {
    targetX = 50;
    targetY = 50;
    targetActive = 0;
    startRender();
  };

  const handleDocumentPointerMove = (event) => {
    const rect = helmet.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside && targetActive !== 0) {
      resetPointer();
    }
  };

  helmet.addEventListener("pointerenter", setPointer);
  helmet.addEventListener("pointermove", setPointer);
  helmet.addEventListener("pointerleave", resetPointer);
  document.addEventListener("pointermove", handleDocumentPointerMove);
  window.addEventListener("pagehide", () => {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
    }
    document.removeEventListener("pointermove", handleDocumentPointerMove);
  }, { once: true });
}

function loadHelmetFxState() {
  try {
    return JSON.parse(localStorage.getItem(HELMET_FX_STORAGE_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function saveHelmetFxState(values) {
  try {
    localStorage.setItem(HELMET_FX_STORAGE_KEY, JSON.stringify(values));
  } catch (error) {
    // Local storage is optional for this visual tuning helper.
  }
}

function helmetFxControl(key, label, min, max, step, unit, value) {
  return `
    <label class="helmet-console-field">
      <span>${label}</span>
      <input type="range" data-helmet-control="${key}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${value}">
      <output data-helmet-output="${key}">${formatHelmetFxValue(value, unit)}</output>
    </label>
  `;
}

function formatHelmetFxValue(value, unit = "") {
  const number = Number(value);
  const text = Number.isInteger(number) ? String(number) : number.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  return `${text}${unit}`;
}

function updateHelmetFxPanel(values) {
  document.querySelectorAll("[data-helmet-control]").forEach((input) => {
    const key = input.dataset.helmetControl;
    if (!Object.hasOwn(values, key)) {
      return;
    }
    const value = values[key];
    if (String(input.value) !== String(value)) {
      input.value = value;
    }
    const output = document.querySelector(`[data-helmet-output="${key}"]`);
    if (output) {
      output.textContent = formatHelmetFxValue(value, input.dataset.unit || "");
    }
  });
}

function initHelmetFxPanel(values, onChange) {
  if (document.querySelector(".helmet-console")) {
    return;
  }

  const site = document.querySelector(".site") || body;
  const toggle = document.createElement("button");
  toggle.className = "helmet-console-toggle";
  toggle.type = "button";
  toggle.textContent = "HELMET CTRL";
  toggle.setAttribute("aria-expanded", "true");

  const panel = document.createElement("aside");
  panel.className = "helmet-console is-open";
  panel.setAttribute("aria-label", "Helmet visual controls");
  panel.innerHTML = `
    <div class="helmet-console-head">
      <h2>Helmet</h2>
      <div class="helmet-console-actions">
        <button type="button" data-helmet-action="reset">Reset</button>
        <button type="button" data-helmet-action="close">Close</button>
      </div>
    </div>
    ${helmetFxControl("x", "Left", 34, 52, 0.1, "%", values.x)}
    ${helmetFxControl("y", "Top", 45, 62, 0.1, "%", values.y)}
    ${helmetFxControl("size", "Size", 60, 120, 0.1, "%", values.size)}
    ${helmetFxControl("spot", "Spot W", 12, 48, 0.5, "%", values.spot)}
    ${helmetFxControl("spotY", "Spot H", 14, 56, 0.5, "%", values.spotY)}
    ${helmetFxControl("brightness", "Light", 0.16, 0.72, 0.01, "", values.brightness)}
    ${helmetFxControl("saturation", "Color", 0, 1, 0.01, "", values.saturation)}
    ${helmetFxControl("grayscale", "Gray", 0, 1, 0.01, "", values.grayscale)}
    ${helmetFxControl("opacity", "Opacity", 0, 1, 0.01, "", values.opacity)}
    ${helmetFxControl("reflection", "Glass", 0, 0.5, 0.01, "", values.reflection)}
    ${helmetFxControl("hue", "Hue", 120, 230, 1, "deg", values.hue)}
  `;

  site.append(toggle, panel);

  toggle.addEventListener("click", () => {
    const open = !panel.classList.contains("is-open");
    panel.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  panel.addEventListener("input", (event) => {
    const input = event.target.closest("[data-helmet-control]");
    if (!input) {
      return;
    }
    onChange({ [input.dataset.helmetControl]: Number(input.value) });
  });

  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-helmet-action]")?.dataset.helmetAction;
    if (action === "close") {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
    if (action === "reset") {
      localStorage.removeItem(HELMET_FX_STORAGE_KEY);
      onChange({
        x: 44.2,
        y: 53.5,
        size: 88,
        opacity: 0.78,
        idleBrightness: 0.3,
        brightness: 0.36,
        saturation: 0.3,
        grayscale: 0.58,
        hue: 178,
        spot: 30,
        spotY: 34,
        reflection: 0.16
      });
    }
  });
}

function initSecondPageConsole() {
  if (page !== "landing" || document.querySelector(".second-console")) {
    return;
  }

  const site = document.querySelector(".site") || body;
  const toggle = document.createElement("button");
  toggle.className = "second-console-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open second page controls");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "第二页调节";

  const panel = document.createElement("aside");
  panel.className = "second-console";
  panel.setAttribute("aria-label", "Second page visual controls");
  panel.innerHTML = `
    <div class="second-console-head">
      <h2>第二页调节</h2>
      <div class="second-console-actions">
        <button type="button" data-second-action="reset">Reset</button>
        <button type="button" data-second-action="close">Close</button>
      </div>
    </div>
    <section class="second-console-section">
      <h3>星球</h3>
      ${rangeControl("secondPlanetX", "X 位置", 35, 65, 0.1, "%")}
      ${rangeControl("secondPlanetY", "Y 位置", 58, 84, 0.1, "%")}
      ${rangeControl("secondPlanetSize", "大小", 12, 38, 0.1, "%")}
      ${rangeControl("secondPlanetGlow", "光晕", 0, 180, 1, "%")}
      ${rangeControl("secondPlanetBrightness", "亮度", 50, 170, 1, "%")}
      ${rangeControl("secondPlanetHue", "色相", -180, 180, 1, "deg")}
      ${secondColorControl("secondPlanetColor", "光色")}
    </section>
    <section class="second-console-section">
      <h3>手部</h3>
      ${rangeControl("secondHandsX", "X 位置", 35, 65, 0.1, "%")}
      ${rangeControl("secondHandsY", "Y 位置", 58, 76, 0.1, "%")}
      ${rangeControl("secondHandsSize", "大小", 42, 72, 0.1, "%")}
      ${rangeControl("secondHandsBrightness", "亮度", 45, 150, 1, "%")}
      ${rangeControl("secondHandsSaturation", "饱和", 40, 180, 1, "%")}
      ${rangeControl("secondHandsHue", "色相", -90, 90, 1, "deg")}
    </section>
  `;

  site.append(toggle, panel);

  toggle.addEventListener("click", () => {
    const open = body.classList.toggle("second-console-open");
    if (open) {
      body.classList.remove("home-text-console-open");
    }
    toggle.setAttribute("aria-expanded", String(open));
  });

  panel.addEventListener("input", (event) => {
    const input = event.target.closest("[data-control]");
    if (!input) {
      return;
    }
    const key = input.dataset.control;
    controlState[key] = input.type === "range" ? Number(input.value) : input.value;
    saveControlState();
    applySecondControlState();
  });

  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-second-action]")?.dataset.secondAction;
    if (!action) {
      return;
    }

    if (action === "close") {
      body.classList.remove("second-console-open");
      toggle.setAttribute("aria-expanded", "false");
      return;
    }

    if (action === "reset") {
      SECOND_CONTROL_KEYS.forEach((key) => {
        controlState[key] = CONTROL_DEFAULTS[key];
      });
      saveControlState();
      applySecondControlState();
    }
  });

  applySecondControlState();
}

function initSecondPageConsoleV2() {
  if (page !== "landing" || document.querySelector(".second-console")) {
    return;
  }

  const site = document.querySelector(".site") || body;
  const toggle = document.createElement("button");
  toggle.className = "second-console-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open second page controls");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "SECOND CTRL";

  const panel = document.createElement("aside");
  panel.className = "second-console";
  panel.setAttribute("aria-label", "Second page visual controls");
  panel.innerHTML = `
    <div class="second-console-head">
      <h2>Second Control</h2>
      <div class="second-console-actions">
        <button type="button" data-second-action="reset">Reset</button>
        <button type="button" data-second-action="close">Close</button>
      </div>
    </div>
    <section class="second-console-section">
      <h3>Planet</h3>
      ${secondPlanetSelectControl()}
      ${secondPlanetRangeControl("x", "X", 35, 65, 0.1, "%")}
      ${secondPlanetRangeControl("y", "Y", 58, 84, 0.1, "%")}
      ${secondPlanetRangeControl("size", "Size", 12, 38, 0.1, "%")}
      ${secondPlanetRangeControl("glow", "Glow", 0, 180, 1, "%")}
      ${secondPlanetRangeControl("brightness", "Light", 50, 170, 1, "%")}
      ${secondPlanetRangeControl("hue", "Hue", -180, 180, 1, "deg")}
      ${secondPlanetColorControl("Color")}
    </section>
    <section class="second-console-section">
      <h3>Typography</h3>
      ${secondTextSelectControl()}
      ${secondTextRangeControl("x", "X", -260, 260, 1, "px")}
      ${secondTextRangeControl("y", "Y", -220, 220, 1, "px")}
      ${secondTextRangeControl("size", "Size", 40, 180, 1, "%")}
      ${secondTextRangeControl("spacing", "Spacing", -12, 42, 0.5, "px")}
    </section>
    <section class="second-console-section">
      <h3>Left Hand</h3>
      ${rangeControl("secondLeftHandX", "X", 28, 55, 0.1, "%")}
      ${rangeControl("secondLeftHandY", "Y", 56, 78, 0.1, "%")}
      ${rangeControl("secondLeftHandSize", "Size", 18, 42, 0.1, "%")}
      ${rangeControl("secondLeftHandRotate", "Rotate", -22, 22, 0.5, "deg")}
      ${rangeControl("secondLeftHandBrightness", "Light", 45, 150, 1, "%")}
      ${rangeControl("secondLeftHandSaturation", "Color", 40, 180, 1, "%")}
      ${rangeControl("secondLeftHandHue", "Hue", -90, 90, 1, "deg")}
    </section>
    <section class="second-console-section">
      <h3>Right Hand</h3>
      ${rangeControl("secondRightHandX", "X", 45, 72, 0.1, "%")}
      ${rangeControl("secondRightHandY", "Y", 56, 78, 0.1, "%")}
      ${rangeControl("secondRightHandSize", "Size", 18, 42, 0.1, "%")}
      ${rangeControl("secondRightHandRotate", "Rotate", -22, 22, 0.5, "deg")}
      ${rangeControl("secondRightHandBrightness", "Light", 45, 150, 1, "%")}
      ${rangeControl("secondRightHandSaturation", "Color", 40, 180, 1, "%")}
      ${rangeControl("secondRightHandHue", "Hue", -90, 90, 1, "deg")}
    </section>
  `;

  site.append(toggle, panel);

  toggle.addEventListener("click", () => {
    const open = body.classList.toggle("second-console-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  panel.addEventListener("input", (event) => {
    const planetControl = event.target.closest("[data-second-planet-control]");
    if (planetControl) {
      const key = planetControl.dataset.secondPlanetControl;
      const activeControls = getSecondPlanetControls();
      activeControls[key] = planetControl.type === "range" ? Number(planetControl.value) : planetControl.value;
      saveControlState();
      applySecondControlState();
      return;
    }

    const textControl = event.target.closest("[data-second-text-control]");
    if (textControl) {
      const key = textControl.dataset.secondTextControl;
      const activeControls = getSecondTextControls();
      activeControls[key] = Number(textControl.value);
      saveControlState();
      applySecondControlState();
      return;
    }

    const input = event.target.closest("[data-control]");
    if (!input) {
      return;
    }
    const key = input.dataset.control;
    controlState[key] = input.type === "range" ? Number(input.value) : input.value;
    saveControlState();
    applySecondControlState();
  });

  panel.addEventListener("change", (event) => {
    const select = event.target.closest("[data-second-planet-select]");
    if (select) {
      window.dispatchEvent(new CustomEvent("secondPlanetSelect", {
        detail: { index: Number(select.value) }
      }));
      return;
    }

    const textSelect = event.target.closest("[data-second-text-select]");
    if (textSelect) {
      controlState.secondTextActive = textSelect.value;
      saveControlState();
      syncControlInputs();
    }
  });

  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-second-action]")?.dataset.secondAction;
    if (!action) {
      return;
    }

    if (action === "close") {
      body.classList.remove("second-console-open");
      toggle.setAttribute("aria-expanded", "false");
      return;
    }

    if (action === "reset") {
      SECOND_CONTROL_KEYS.forEach((key) => {
        controlState[key] = CONTROL_DEFAULTS[key];
      });
      controlState.secondPlanetControls = normalizeSecondPlanetControls();
      controlState.secondTextControls = normalizeSecondTextControls();
      controlState.secondTextActive = SECOND_TEXT_GROUPS[0].id;
      saveControlState();
      applySecondControlState();
    }
  });

  applySecondControlState();
}

function initHomeTextConsole() {
  if (page !== "landing" || document.querySelector(".home-text-console")) {
    return;
  }

  const site = document.querySelector(".site") || body;
  const toggle = document.createElement("button");
  toggle.className = "home-text-console-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open home text controls");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "HOME TEXT";

  const panel = document.createElement("aside");
  panel.className = "home-text-console";
  panel.setAttribute("aria-label", "Home text controls");
  panel.innerHTML = `
    <div class="home-text-console-head">
      <h2>Home Text</h2>
      <div class="home-text-console-actions">
        <button type="button" data-home-text-action="reset">Reset</button>
        <button type="button" data-home-text-action="close">Close</button>
      </div>
    </div>
    <section class="home-text-console-section">
      <h3>Text</h3>
      ${homeTextSelectControl()}
      ${homeTextContentControl()}
      ${homeTextRangeControl("x", "X", -320, 320, 1, "px")}
      ${homeTextRangeControl("y", "Y", -240, 240, 1, "px")}
      ${homeTextRangeControl("size", "Size", 40, 180, 1, "%")}
      ${homeTextRangeControl("spacing", "Spacing", -12, 42, 0.5, "px")}
    </section>
  `;

  site.append(toggle, panel);

  toggle.addEventListener("click", () => {
    const open = body.classList.toggle("home-text-console-open");
    if (open) {
      body.classList.remove("second-console-open");
    }
    toggle.setAttribute("aria-expanded", String(open));
  });

  panel.addEventListener("input", (event) => {
    const contentInput = event.target.closest("[data-home-text-content]");
    if (contentInput) {
      const activeControls = getHomeTextControls();
      activeControls.text = contentInput.value;
      saveControlState();
      applyHomeTextControlState();
      syncControlInputs();
      return;
    }

    const rangeInput = event.target.closest("[data-home-text-control]");
    if (!rangeInput) {
      return;
    }
    const key = rangeInput.dataset.homeTextControl;
    const activeControls = getHomeTextControls();
    activeControls[key] = Number(rangeInput.value);
    saveControlState();
    applyHomeTextControlState();
    syncControlInputs();
  });

  panel.addEventListener("change", (event) => {
    const select = event.target.closest("[data-home-text-select]");
    if (!select) {
      return;
    }
    controlState.homeTextActive = select.value;
    saveControlState();
    syncControlInputs();
  });

  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-home-text-action]")?.dataset.homeTextAction;
    if (!action) {
      return;
    }

    if (action === "close") {
      body.classList.remove("home-text-console-open");
      toggle.setAttribute("aria-expanded", "false");
      return;
    }

    if (action === "reset") {
      controlState.homeTextControls = normalizeHomeTextControls();
      controlState.homeTextActive = "headlineBrand";
      saveControlState();
      applyHomeTextControlState();
      syncControlInputs();
    }
  });

  applyHomeTextControlState();
}

function setupHomeClock() {
  const clock = document.querySelector(".home-time span");
  if (!clock) {
    return;
  }

  const update = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    clock.textContent = `${hours}:${minutes}:${seconds}`;
  };

  update();
  const timer = window.setInterval(update, 1000);
  window.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
}

function setupHomeVideoScroll() {
  if (window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const sections = Array.from(document.querySelectorAll("[data-home-section]"));
  if (sections.length < 2) {
    return;
  }

  let locked = false;
  const lockTime = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 180 : 760;

  const scrollToSection = (index) => {
    locked = true;
    sections[index].scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
    window.setTimeout(() => {
      locked = false;
    }, lockTime);
  };

  window.addEventListener("wheel", (event) => {
    if (locked || Math.abs(event.deltaY) < 18) {
      return;
    }

    const viewportHeight = Math.max(1, window.innerHeight);
    const current = Math.round(window.scrollY / viewportHeight);
    if (event.deltaY > 0 && current === 0) {
      event.preventDefault();
      scrollToSection(1);
    } else if (event.deltaY < 0 && current >= 1) {
      event.preventDefault();
      scrollToSection(0);
    }
  }, { passive: false });
}

function setupLandingAmbientMotion() {
  const stage = document.querySelector(".landing-stage");
  if (!stage) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    stage.style.setProperty("--mx", "0px");
    stage.style.setProperty("--my", "0px");
    return;
  }

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frameId = 0;

  const move = (event) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 34;
    targetY = (event.clientY / window.innerHeight - 0.5) * 28;
  };

  const animate = () => {
    currentX += (targetX - currentX) * 0.055;
    currentY += (targetY - currentY) * 0.055;
    stage.style.setProperty("--mx", `${currentX.toFixed(2)}px`);
    stage.style.setProperty("--my", `${currentY.toFixed(2)}px`);
    frameId = requestAnimationFrame(animate);
  };

  window.addEventListener("pointermove", move, { passive: true });
  frameId = requestAnimationFrame(animate);
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", move);
  }, { once: true });
}

function setupLandingCursor() {
  const stage = document.querySelector(".landing-stage");
  const cursor = document.querySelector(".landing-cursor");
  if (!stage || !cursor || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let frameId = 0;
  let visible = false;

  stage.classList.add("has-custom-cursor");

  const paint = () => {
    if (prefersReducedMotion) {
      currentX = targetX;
      currentY = targetY;
    } else {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
    }
    cursor.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    frameId = requestAnimationFrame(paint);
  };

  const move = (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      visible = true;
      currentX = targetX;
      currentY = targetY;
      cursor.classList.add("is-visible");
    }
  };

  const down = () => cursor.classList.add("is-pressed");
  const up = () => cursor.classList.remove("is-pressed");
  const leave = () => {
    visible = false;
    cursor.classList.remove("is-visible", "is-hovering", "is-pressed");
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  document.addEventListener("pointerleave", leave);

  document.querySelectorAll("a, button, [data-landing-enter], .landing-panel-grip").forEach((element) => {
    element.addEventListener("pointerenter", () => updateLandingCursorState(true));
    element.addEventListener("pointerleave", () => updateLandingCursorState(false));
  });

  frameId = requestAnimationFrame(paint);
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    document.removeEventListener("pointerleave", leave);
  }, { once: true });
}

function updateLandingCursorState(isHovering) {
  const cursor = document.querySelector(".landing-cursor");
  if (!cursor) {
    return;
  }
  cursor.classList.toggle("is-hovering", isHovering);
}

async function setupLandingThreeScene() {
  const stage = document.querySelector(".landing-stage");
  const canvas = document.querySelector(".landing-canvas");
  if (!stage || !canvas) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.WebGLRenderingContext) {
    stage.classList.add("is-fallback");
    return;
  }

  try {
    const THREE = await import("./assets/vendor/three/three.module.js");
    const { GLTFLoader } = await import("./assets/vendor/three/GLTFLoader.js");
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.34;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 100);
    camera.position.set(0, -0.03, 2.48);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    scene.add(new THREE.AmbientLight(0xfff1e4, 1.72));
    const keyLight = new THREE.DirectionalLight(0xffe0cf, 4.7);
    keyLight.position.set(1.8, 2.8, 3.2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd7f4e8, 1.85);
    rimLight.position.set(-2.6, 1.2, 1.8);
    scene.add(rimLight);

    const textureLoader = new THREE.TextureLoader();
    const envTexture = await textureLoader.loadAsync(LANDING_ENV_URL);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTexture;

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(LANDING_MODEL_URL);
    const model = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const scale = 6.18 / Math.max(size.x, size.y, size.z);
    model.position.sub(center);
    model.scale.setScalar(scale);
    modelRoot.add(model);
    modelRoot.position.set(0, -0.44, -0.68);
    modelRoot.rotation.set(0.015, 0, 0);

    model.traverse((node) => {
      if (!node.isMesh || !node.material) {
        return;
      }
      node.frustumCulled = false;
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((material) => {
        material.envMapIntensity = 2.05;
        if ("roughness" in material) {
          material.roughness = Math.min(material.roughness ?? 0.34, 0.42);
        }
        if ("metalness" in material) {
          material.metalness = Math.max(material.metalness ?? 0.1, 0.28);
        }
        material.needsUpdate = true;
      });
    });

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;
    const start = performance.now();

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const move = (event) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = (now) => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      const elapsed = now - start;
      const intro = prefersReducedMotion ? 1 : Math.min(1, elapsed / 2600);
      const easedIntro = 1 - Math.pow(1 - intro, 3);
      const breath = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.001) * 0.012;
      modelRoot.position.z = -1.34 + easedIntro * 0.66;
      modelRoot.position.y = -0.44 + breath;
      modelRoot.rotation.y = currentX * 0.075 + Math.sin(elapsed * 0.00036) * 0.026;
      modelRoot.rotation.x = -currentY * 0.04 + 0.015;
      modelRoot.rotation.z = currentX * -0.01;
      camera.position.x = currentX * 0.022;
      camera.position.y = -0.02 + currentY * -0.014;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    resize();
    stage.classList.add("is-3d-ready");
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    frameId = requestAnimationFrame(animate);
    window.addEventListener("pagehide", () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      renderer.dispose();
      envTexture.dispose();
    }, { once: true });
  } catch (error) {
    console.warn("Landing 3D scene failed to load.", error);
    stage.classList.add("is-fallback");
  }
}

function setupLandingPanel() {
  const panel = document.querySelector(".landing-panel");
  const grip = document.querySelector(".landing-panel-grip");
  const close = document.querySelector("[data-panel-close]");
  const info = document.querySelector("[data-panel-info]");
  if (!panel || !grip) {
    return;
  }

  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let panelX = 0;
  let panelY = 0;

  const setOpen = (open) => {
    panel.classList.toggle("is-open", open);
    grip.setAttribute("aria-expanded", String(open));
  };

  grip.addEventListener("click", (event) => {
    if (moved) {
      moved = false;
      return;
    }
    event.preventDefault();
    setOpen(!panel.classList.contains("is-open"));
  });

  close?.addEventListener("click", () => setOpen(false));
  info?.addEventListener("click", () => {
    panel.classList.add("show-info");
    setOpen(true);
  });

  grip.addEventListener("pointerdown", (event) => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    dragging = true;
    moved = false;
    startX = event.clientX - panelX;
    startY = event.clientY - panelY;
    grip.setPointerCapture(event.pointerId);
  });

  grip.addEventListener("pointermove", (event) => {
    if (!dragging) {
      return;
    }
    panelX = event.clientX - startX;
    panelY = event.clientY - startY;
    moved = Math.abs(panelX) + Math.abs(panelY) > 5;
    panel.style.setProperty("--panel-x", `${panelX}px`);
    panel.style.setProperty("--panel-y", `${panelY}px`);
  });

  grip.addEventListener("pointerup", (event) => {
    dragging = false;
    grip.releasePointerCapture(event.pointerId);
  });
}

function goToProductsWithTransition(event) {
  event?.preventDefault();
  if (body.classList.contains("landing-exiting")) {
    return;
  }
  body.classList.add("landing-exiting");
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 80 : 680;
  window.setTimeout(() => {
    window.location.href = PRODUCTS_URL;
  }, delay);
}

function backgroundLayers(product, detail = false) {
  const layers = detail && product.detailLayers ? product.detailLayers : product.layers;
  const layeredDetail = detail && product.detailLayers;
  return layers.map((layer, index) => {
    const opacity = layeredDetail ? 0.96 - index * 0.03 : product.artBackground ? (detail ? 0.84 : 0.78) - index * 0.03 : detail ? 0.62 - index * 0.05 : 0.5 + index * 0.03;
    const shift = product.artBackground ? (detail ? -16 : -8) : (index - 2) * (detail ? 8 : 4);
    const scale = layeredDetail ? 1.04 : product.artBackground ? (detail ? 1.12 : 1.08) : 1 + index * 0.006;
    const position = product.backgroundPosition || "center center";
    return `<img class="bg-layer" src="${asset(layer)}" alt="" style="--layer-opacity:${opacity};--shift-y:${shift}px;--scale:${scale};--object-position:${position}">`;
  }).join("");
}

function renderNav(activeId, mode) {
  productNav.innerHTML = products.map((product, index) => {
    const active = product.id === activeId ? "active" : "";
    if (mode === "products") {
      return `<button class="${active}" type="button" data-product-index="${index}">${product.shortLabel}</button>`;
    }
    return `<a class="${active}" href="${product.page}">${product.shortLabel}</a>`;
  }).join("");

  if (mode === "products") {
    productNav.querySelectorAll("button").forEach((button) => {
      const choose = () => {
        const nextIndex = Number(button.dataset.productIndex);
        showProduct(nextIndex, getDirection(nextIndex));
      };
      button.addEventListener("mouseenter", choose);
      button.addEventListener("click", choose);
    });
  }
}

function updateNav(activeId) {
  productNav.querySelectorAll("[data-product-index]").forEach((item) => {
    const product = products[Number(item.dataset.productIndex)];
    item.classList.toggle("active", product.id === activeId);
  });
}

function renderProductsPage() {
  setTheme(products[currentIndex]);
  app.innerHTML = `
    <section class="products-stage" aria-label="Products">
      ${products.map((product) => renderProductSlide(product)).join("")}
      <div class="side-cue left">Scroll</div>
      <a class="side-cue right product-explore" href="${products[currentIndex].page}">Explore</a>
    </section>
  `;
  renderNav(products[currentIndex].id, "products");
  showProduct(currentIndex, 1, true);
  setupProductWheel();
  setupProductSwipe();
}

function renderProductSlide(product) {
  return `
    <article class="product-slide product-${product.id}" data-product-id="${product.id}" style="--slide-gradient:${product.gradient};--slide-accent:${product.accent}" aria-label="${product.label}">
      <div class="scene-bg">${backgroundLayers(product)}</div>
      <div class="marquee" aria-hidden="true">
        <span>${product.shortLabel}</span><span>${product.shortLabel}</span><span>${product.shortLabel}</span><span>${product.shortLabel}</span>
        <span>${product.shortLabel}</span><span>${product.shortLabel}</span><span>${product.shortLabel}</span><span>${product.shortLabel}</span>
      </div>
      ${product.planetImage ? `<div class="products-planet" aria-hidden="true"><img src="${asset(product.planetImage)}" alt=""></div>` : ""}
      <a class="product-box" href="${product.page}" aria-label="Explore ${product.label}">
        <img src="${asset(product.productImage)}" alt="${product.label} product box">
      </a>
    </article>
  `;
}

function showProduct(index, direction = 1, immediate = false) {
  const nextIndex = (index + products.length) % products.length;
  if (!immediate && (nextIndex === currentIndex || productTransitionLocked)) {
    return;
  }
  const previousIndex = currentIndex;
  currentIndex = nextIndex;
  const product = products[currentIndex];
  const stage = document.querySelector(".products-stage");
  const explore = document.querySelector(".product-explore");

  setTheme(product);
  updateNav(product.id);

  if (stage) {
    stage.dataset.direction = direction >= 0 ? "next" : "prev";
    stage.dataset.activeProduct = product.id;
    stage.querySelectorAll(".product-slide").forEach((slide, slideIndex) => {
      slide.classList.remove("is-active", "is-prev", "is-next", "is-exiting");
      slide.setAttribute("aria-hidden", slideIndex === currentIndex ? "false" : "true");
      if (slideIndex === currentIndex) {
        slide.classList.add("is-active");
      } else if (slideIndex === previousIndex && !immediate) {
        slide.classList.add("is-exiting", direction >= 0 ? "is-prev" : "is-next");
      } else {
        slide.classList.add(getCircularSide(slideIndex, currentIndex));
      }
    });
  }

  if (explore) {
    explore.href = product.page;
    explore.setAttribute("aria-label", `Explore ${product.label}`);
  }

  if (!immediate) {
    productTransitionLocked = true;
    window.setTimeout(() => {
      productTransitionLocked = false;
    }, 760);
  }
}

function setupProductWheel() {
  window.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) < 4) {
      return;
    }

    if (productTransitionLocked) {
      return;
    }

    wheelDelta += event.deltaY;
    window.clearTimeout(wheelResetTimer);
    wheelResetTimer = window.setTimeout(() => {
      wheelDelta = 0;
    }, 150);

    if (Math.abs(wheelDelta) >= 118) {
      const direction = wheelDelta > 0 ? 1 : -1;
      wheelDelta = 0;
      showProduct(currentIndex + direction, direction);
    }
  }, { passive: true });
}

function setupProductSwipe() {
  let startX = 0;
  window.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
  }, { passive: true });
  window.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].clientX;
    const delta = endX - startX;
    if (Math.abs(delta) > 48) {
      const direction = delta < 0 ? 1 : -1;
      showProduct(currentIndex + direction, direction);
    }
  }, { passive: true });
}

function getDirection(nextIndex) {
  if (nextIndex === currentIndex) {
    return 1;
  }
  const forward = (nextIndex - currentIndex + products.length) % products.length;
  const backward = (currentIndex - nextIndex + products.length) % products.length;
  return forward <= backward ? 1 : -1;
}

function getCircularSide(index, activeIndex) {
  const forward = (index - activeIndex + products.length) % products.length;
  const backward = (activeIndex - index + products.length) % products.length;
  return forward <= backward ? "is-next" : "is-prev";
}

function renderDetailPage(product) {
  setTheme(product);
  document.title = `STAR - ${product.label}`;
  renderNav(product.id, "detail");
  app.innerHTML = `
    <article class="detail-page detail-${product.id}" data-product="${product.id}" data-scene="${product.scene}" data-phase="intro">
      <div class="detail-fixed">
        <div class="scene-bg">${backgroundLayers(product, true)}</div>
        ${renderDetailArt(product)}
        <div class="detail-metrics"><span>${product.metricLeft}</span><span>${product.metricRight}</span></div>
        <div class="detail-title">${product.shortLabel}</div>
        <img class="detail-product" src="${asset(product.productImage)}" alt="${product.label} product box">
        <h1 class="detail-headline">${product.headline.join("<br>")}</h1>
      </div>
      <section class="detail-cards" aria-label="${product.label} details">
        <article class="detail-card copy-card">
          <h2 class="panel-title">${product.shortLabel}</h2>
          <div class="panel-inner">${product.description.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>
        </article>
        <article class="detail-card spec-card">
          <h2 class="panel-title">Specification</h2>
          <div class="panel-inner">
            <ul class="spec-list">${product.specs.map(([key, value]) => `<li><span>${key}</span><strong>${value}</strong></li>`).join("")}</ul>
          </div>
        </article>
      </section>
      ${renderDetailTail(product)}
    </article>
  `;
  setupDetailScroll();
  setupDetailTailVideo();
  setupDetailTailCards();
}

function renderDetailTail(product) {
  const activeTailIndex = Math.max(0, products.findIndex((item) => item.id === product.id));
  const tailProducts = products.map((item, index) => {
    const flavor = item.specs.find(([key]) => key === "Flavor")?.[1] || item.metricRight;
    return `
    <a class="detail-tail-card ${item.id === product.id ? "is-active" : ""}" href="${item.page}" data-tail-card data-tail-card-index="${index}" data-offset="0" aria-label="Open ${item.label}">
      <span class="detail-tail-card-kicker">STAR / ${item.shortLabel}</span>
      <span class="detail-tail-card-media">
        <img src="${item.tailCardImage || asset(item.productImage)}" alt="${item.label} alien card">
      </span>
      <span class="detail-tail-card-copy">
        <strong>${item.label}</strong>
        <em>${item.metricRight}</em>
        <small>${flavor}</small>
      </span>
    </a>
  `;
  }).join("");
  const storyBadges = [
    ["tail-icon-selected", "精选原料", "Selected"],
    ["tail-icon-crafted", "匠心调配", "Crafted"],
    ["tail-icon-inspired", "星际灵感", "Inspired"]
  ].map(([icon, title, label]) => `
    <li>
      <span class="tail-icon ${icon}" aria-hidden="true"></span>
      <span><strong>${title}</strong><em>${label}</em></span>
    </li>
  `).join("");

  return `
    <section class="detail-tail" aria-label="STAR final page">
      <video class="detail-tail-video" data-detail-tail-video src="assets/detail/tail/tail.mp4" muted playsinline webkit-playsinline preload="auto"></video>
      <div class="detail-tail-video-vignette" aria-hidden="true"></div>
      <div class="detail-tail-shop" aria-label="STAR shop finale">
        <header class="detail-tail-topbar" aria-label="Final page navigation">
          <a class="detail-tail-back" href="products.html" aria-label="Back to products">
            <span aria-hidden="true">&lt;</span>
            Back Home
          </a>
          <a class="detail-tail-brand" href="index.html" aria-label="STAR home">
            <img src="assets/home/star-logo-white.png" alt="STAR">
          </a>
          <nav class="detail-tail-menu" aria-label="Final page menu">
            <button type="button" data-about-open>About</button>
            <button type="button">Cart</button>
            <button class="detail-tail-cart-mini" type="button" aria-label="Cart">
              <span></span>
              <em>0</em>
            </button>
          </nav>
        </header>

        <div class="detail-tail-copy">
          <h2>STAR</h2>
          <p class="detail-tail-subtitle">Reach Beyond</p>
          <div class="detail-tail-rule" aria-hidden="true"></div>
          <h3>探索无限 星辰之味</h3>
          <p class="detail-tail-body">STAR 汽水饮料系列，带你抵达想象之外。</p>
          <a class="detail-tail-cta" href="products.html">Explore Now <span>→</span></a>
        </div>

        <div
          id="detail-tail-lanyard-root"
          class="detail-tail-lanyard-root"
          data-lanyard-root
          data-product-label="${escapeAttribute(product.label)}"
          data-product-short="${escapeAttribute(product.shortLabel)}"
          data-product-metric="${escapeAttribute(product.metricRight)}"
          data-product-accent="${escapeAttribute(product.accent)}"
          data-promo-src="assets/detail/tail/promo.mp4"
          aria-label="Interactive STAR lanyard"
        ></div>

        <div class="detail-tail-cans" data-tail-stack data-active-index="${activeTailIndex}" aria-label="STAR product cards">
          <button class="detail-tail-card-nav detail-tail-card-prev" type="button" data-tail-card-prev aria-label="Previous product">‹</button>
          <div class="detail-tail-card-track" data-tail-card-track>
            ${tailProducts}
          </div>
          <button class="detail-tail-card-nav detail-tail-card-next" type="button" data-tail-card-next aria-label="Next product">›</button>
        </div>

        <ul class="detail-tail-story-badges" aria-label="STAR product values">
          ${storyBadges}
        </ul>

        <aside class="detail-tail-buy" aria-label="STAR product purchase">
          <p>STAR 汽水饮料系列</p>
          <div class="detail-tail-price"><span>¥</span>5.00 <small>/ 罐</small></div>
          <button type="button" class="detail-tail-cart-button">
            <span class="tail-icon tail-icon-cart" aria-hidden="true"></span>
            加入购物车
          </button>
          <ul class="detail-tail-benefits">
            <li>
              <span class="tail-icon tail-icon-quality" aria-hidden="true"></span>
              <strong>品质保证</strong>
            </li>
            <li>
              <span class="tail-icon tail-icon-delivery" aria-hidden="true"></span>
              <strong>全国配送</strong>
            </li>
            <li>
              <span class="tail-icon tail-icon-exchange" aria-hidden="true"></span>
              <strong>7天无忧换</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  `;
}

let detailTailLanyardLoadPromise = null;

function loadDetailTailLanyard() {
  if (!document.querySelector("[data-lanyard-root]")) {
    return null;
  }
  if (!detailTailLanyardLoadPromise) {
    detailTailLanyardLoadPromise = import("./assets/lanyard-build/lanyard.js")
      .catch((error) => {
        detailTailLanyardLoadPromise = null;
        console.warn("Unable to load detail tail lanyard.", error);
      });
  }
  return detailTailLanyardLoadPromise;
}

function setupDetailTailVideo() {
  const tail = document.querySelector(".detail-tail");
  const video = document.querySelector("[data-detail-tail-video]");
  if (!tail || !video) {
    return;
  }

  const DETAIL_TAIL_FREEZE_TIME_SECONDS = 8.8;
  let observer;
  let fallbackStarted = false;

  const freezeTailFrame = () => {
    const safeTime = Number.isFinite(video.duration) && video.duration > 0
      ? Math.min(DETAIL_TAIL_FREEZE_TIME_SECONDS, Math.max(0, video.duration - 0.08))
      : DETAIL_TAIL_FREEZE_TIME_SECONDS;
    if (Math.abs(video.currentTime - safeTime) <= 0.35) {
      return;
    }
    try {
      video.currentTime = safeTime;
    } catch (error) {
      // Ignore if the browser momentarily refuses a seek while ending playback.
    }
  };

  const markEnded = () => {
    if (tail.classList.contains("is-ended")) {
      freezeTailFrame();
      return;
    }
    tail.classList.remove("is-playing");
    tail.classList.add("is-ended");
    body.classList.add("detail-tail-shop-active");
    video.pause();
    loadDetailTailLanyard();

    freezeTailFrame();
    window.requestAnimationFrame(freezeTailFrame);
    window.setTimeout(freezeTailFrame, 140);
  };

  const playOnce = () => {
    if (video.dataset.played === "true") {
      return;
    }

    video.dataset.played = "true";
    tail.classList.add("is-playing");
    tail.classList.remove("is-ended");
    body.classList.remove("detail-tail-shop-active");
    video.loop = false;
    video.muted = true;
    video.playsInline = true;

    try {
      video.currentTime = 0;
    } catch (error) {
      // Ignore if metadata has not allowed seeking yet.
    }

    const playback = video.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => {
        tail.classList.add("needs-play");
        video.dataset.played = "false";
      });
    }
  };

  const maybePlayFromScroll = () => {
    const rect = tail.getBoundingClientRect();
    const viewportHeight = Math.max(1, window.innerHeight);
    const visible = rect.top < viewportHeight * 0.62 && rect.bottom > viewportHeight * 0.28;
    if (visible) {
      playOnce();
      fallbackStarted = true;
      window.removeEventListener("scroll", maybePlayFromScroll);
      window.removeEventListener("resize", maybePlayFromScroll);
    }
  };

  video.addEventListener("ended", markEnded);
  video.addEventListener("timeupdate", () => {
    if (!tail.classList.contains("is-ended") && video.currentTime >= DETAIL_TAIL_FREEZE_TIME_SECONDS) {
      markEnded();
    }
  });
  video.addEventListener("pause", () => {
    if (video.ended) {
      markEnded();
    }
  });

  tail.addEventListener("click", playOnce);

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35);
      if (visible) {
        playOnce();
        observer.disconnect();
      }
    }, {
      threshold: [0.35, 0.55, 0.8]
    });
    observer.observe(tail);
  }

  window.addEventListener("scroll", maybePlayFromScroll, { passive: true });
  window.addEventListener("resize", maybePlayFromScroll);
  window.addEventListener("pagehide", () => {
    if (observer) {
      observer.disconnect();
    }
    if (!fallbackStarted) {
      window.removeEventListener("scroll", maybePlayFromScroll);
      window.removeEventListener("resize", maybePlayFromScroll);
    }
  }, { once: true });
}

function setupDetailTailCards() {
  const stack = document.querySelector("[data-tail-stack]");
  if (!stack || !window.matchMedia("(min-width: 901px)").matches) {
    return;
  }

  const cards = Array.from(stack.querySelectorAll("[data-tail-card]"));
  const previousButton = stack.querySelector("[data-tail-card-prev]");
  const nextButton = stack.querySelector("[data-tail-card-next]");
  if (!cards.length) {
    return;
  }

  let activeIndex = Number(stack.dataset.activeIndex || 0);
  if (!Number.isFinite(activeIndex) || activeIndex < 0 || activeIndex >= cards.length) {
    activeIndex = 0;
  }
  let dragStartX = 0;
  let dragStartY = 0;
  let dragDeltaX = 0;
  let dragDeltaY = 0;
  let isDragging = false;
  let suppressClick = false;

  const stackPositionFor = (index) => {
    return (index - activeIndex + cards.length) % cards.length;
  };

  const setActive = (index, direction = 0) => {
    activeIndex = (index + cards.length) % cards.length;
    stack.dataset.activeIndex = String(activeIndex);
    stack.dataset.direction = direction < 0 ? "prev" : "next";
    stack.style.setProperty("--tail-card-drag-x", "0px");
    stack.style.setProperty("--tail-card-drag-y", "0px");
    stack.style.setProperty("--tail-card-drag-rotate", "0deg");
    stack.style.setProperty("--tail-card-rotate-x", "0deg");
    stack.style.setProperty("--tail-card-rotate-y", "0deg");

    cards.forEach((card, cardIndex) => {
      const offset = stackPositionFor(cardIndex);
      const isActive = cardIndex === activeIndex;
      card.dataset.offset = String(offset);
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-hidden", String(!isActive && offset > 3));
      card.tabIndex = isActive ? 0 : -1;
    });
  };

  const goTo = (delta) => {
    if (!delta) {
      return;
    }
    setActive(activeIndex + delta, delta);
  };

  previousButton?.addEventListener("click", () => goTo(-1));
  nextButton?.addEventListener("click", () => goTo(1));

  stack.addEventListener("pointerdown", (event) => {
    const card = event.target.closest("[data-tail-card]");
    if (event.button !== 0 || !card || Number(card.dataset.tailCardIndex) !== activeIndex) {
      return;
    }
    isDragging = true;
    suppressClick = false;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragDeltaX = 0;
    dragDeltaY = 0;
    stack.classList.add("is-dragging");
    stack.setPointerCapture?.(event.pointerId);
  });

  stack.addEventListener("pointermove", (event) => {
    if (!isDragging) {
      return;
    }
    dragDeltaX = event.clientX - dragStartX;
    dragDeltaY = event.clientY - dragStartY;
    const limitedX = Math.max(-118, Math.min(118, dragDeltaX));
    const limitedY = Math.max(-92, Math.min(92, dragDeltaY));
    stack.style.setProperty("--tail-card-drag-x", `${limitedX}px`);
    stack.style.setProperty("--tail-card-drag-y", `${limitedY}px`);
    stack.style.setProperty("--tail-card-drag-rotate", `${(limitedX * 0.045).toFixed(2)}deg`);
    stack.style.setProperty("--tail-card-rotate-x", `${(-limitedY * 0.36).toFixed(2)}deg`);
    stack.style.setProperty("--tail-card-rotate-y", `${(limitedX * 0.36).toFixed(2)}deg`);
    if (Math.abs(dragDeltaX) > 5 || Math.abs(dragDeltaY) > 5) {
      event.preventDefault();
    }
  });

  const endDrag = (event) => {
    if (!isDragging) {
      return;
    }
    stack.releasePointerCapture?.(event.pointerId);
    stack.classList.remove("is-dragging");
    stack.style.setProperty("--tail-card-drag-x", "0px");
    stack.style.setProperty("--tail-card-drag-y", "0px");
    stack.style.setProperty("--tail-card-drag-rotate", "0deg");
    stack.style.setProperty("--tail-card-rotate-x", "0deg");
    stack.style.setProperty("--tail-card-rotate-y", "0deg");
    const dragDistance = Math.hypot(dragDeltaX, dragDeltaY);
    suppressClick = dragDistance > 6;

    if (dragDistance >= 92) {
      goTo(1);
    }

    window.setTimeout(() => {
      suppressClick = false;
    }, 0);
    isDragging = false;
    dragDeltaX = 0;
    dragDeltaY = 0;
  };

  stack.addEventListener("pointerup", endDrag);
  stack.addEventListener("pointercancel", endDrag);

  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      const cardIndex = Number(card.dataset.tailCardIndex);
      if (suppressClick || cardIndex !== activeIndex) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      goTo(1);
    });
  });

  setActive(activeIndex);
}

function renderDetailArt(product) {
  const sceneClass = product.scene || product.id;
  return product.detailArt.map(([name, src]) => {
    return `<img class="detail-art ${sceneClass} ${name}" src="${asset(src)}" alt="">`;
  }).join("");
}

function setupDetailScroll() {
  const detailPage = document.querySelector(".detail-page");
  const detailTail = document.querySelector(".detail-tail");
  let lastY = window.scrollY;
  let wheelKick = 0;
  let settleTimer;
  let frameId = 0;
  let watchedY = -1;
  let watchedHeight = -1;
  let watchedScrollHeight = -1;

  const update = () => {
    if (!detailPage) {
      return;
    }

    const totalMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const detailMax = detailTail ? Math.max(1, detailTail.offsetTop - window.innerHeight) : totalMax;
    const detailScrollY = Math.min(window.scrollY, detailMax);
    const progress = Math.min(1, Math.max(0, detailScrollY / detailMax));
    const tailStart = detailTail ? detailTail.offsetTop - window.innerHeight * 0.54 : Infinity;
    const tailProgress = detailTail
      ? Math.min(1, Math.max(0, (window.scrollY - tailStart) / (window.innerHeight * 0.54)))
      : 0;
    const isTail = window.scrollY >= tailStart;
    const velocity = Math.max(-1, Math.min(1, (window.scrollY - lastY) / 260));
    lastY = window.scrollY;
    wheelKick += (velocity - wheelKick) * 0.38;
    const introPulse = Math.sin(Math.min(progress, 0.22) / 0.22 * Math.PI) * 0.08;

    body.style.setProperty("--page-progress", progress.toFixed(3));
    body.style.setProperty("--detail-tail-progress", tailProgress.toFixed(3));
    body.style.setProperty("--detail-bg-scale", (1.1 + progress * 0.32).toFixed(3));
    const settledBgY = Math.round(-20 - progress * 260);
    const detailEase = Math.min(1, progress / 0.62);
    const artOpacity = Math.max(0.18, 1 - Math.max(0, progress - 0.6) * 1.7);

    body.style.setProperty("--detail-bg-shift-y", `${Math.round(settledBgY + wheelKick * 22)}px`);
    body.style.setProperty("--detail-product-scale", (1 + introPulse - progress * 0.42).toFixed(3));
    body.style.setProperty("--detail-product-y", `${Math.round(-progress * 132)}px`);
    body.style.setProperty("--detail-role-y", `${Math.round(wheelKick * -38)}px`);
    body.style.setProperty("--detail-product-rotate", `${(wheelKick * 3.6).toFixed(2)}deg`);
    body.style.setProperty("--detail-product-opacity", Math.max(0, 1 - progress * 5.8).toFixed(3));
    body.style.setProperty("--detail-product-blur", `${Math.max(0, (progress - 0.16) * 20).toFixed(2)}px`);
    body.style.setProperty("--art-progress", detailEase.toFixed(3));
    body.style.setProperty("--art-ship-y", `${Math.round(-progress * 330 + wheelKick * 54)}px`);
    body.style.setProperty("--art-ship-x", `${Math.round(wheelKick * 28)}px`);
    body.style.setProperty("--art-ship-rotate", `${(wheelKick * 2.4 - progress * 2.2).toFixed(2)}deg`);
    body.style.setProperty("--art-floor-y", `${Math.round(progress * 88 + wheelKick * -24)}px`);
    body.style.setProperty("--art-floor-scale", (1 + progress * 0.18).toFixed(3));
    body.style.setProperty("--art-character-y", `${Math.round(-progress * 76 + wheelKick * -48)}px`);
    body.style.setProperty("--art-character-scale", (1 + progress * 0.16).toFixed(3));
    body.style.setProperty("--art-character-rotate", `${(wheelKick * 2.8).toFixed(2)}deg`);
    body.style.setProperty("--art-cloud-x", `${Math.round(progress * 110 + wheelKick * -36)}px`);
    body.style.setProperty("--art-cloud-y", `${Math.round(-progress * 54)}px`);
    body.style.setProperty("--art-backdrop-y", `${Math.round(-progress * 150 + wheelKick * 30)}px`);
    body.style.setProperty("--art-backdrop-scale", (1 + progress * 0.24).toFixed(3));
    body.style.setProperty("--art-opacity", artOpacity.toFixed(3));
    body.style.setProperty("--art-cloud-opacity", (artOpacity * 0.86).toFixed(3));
    body.style.setProperty("--art-ground-opacity", (artOpacity * 0.94).toFixed(3));
    body.style.setProperty("--art-character-opacity", artOpacity.toFixed(3));

    const phase = isTail ? "tail" : progress > 0.38 ? "cards" : progress > 0.12 ? "story" : "intro";
    detailPage.dataset.phase = phase;
    body.classList.toggle("detail-tail-active", isTail);
    body.classList.toggle("detail-tail-shop-active", isTail && detailTail?.classList.contains("is-ended"));

    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      wheelKick = 0;
      body.style.setProperty("--detail-role-y", "0px");
      body.style.setProperty("--detail-product-rotate", "0deg");
      body.style.setProperty("--detail-bg-shift-y", `${settledBgY}px`);
      body.style.setProperty("--art-ship-x", "0px");
      body.style.setProperty("--art-ship-rotate", `${(-progress * 2.2).toFixed(2)}deg`);
      body.style.setProperty("--art-character-y", `${Math.round(-progress * 76)}px`);
      body.style.setProperty("--art-character-rotate", "0deg");
      body.style.setProperty("--art-cloud-x", `${Math.round(progress * 110)}px`);
      body.style.setProperty("--art-backdrop-y", `${Math.round(-progress * 150)}px`);
    }, 90);
  };
  update();
  watchedY = window.scrollY;
  watchedHeight = window.innerHeight;
  watchedScrollHeight = document.documentElement.scrollHeight;

  const watchScrollPosition = () => {
    const currentY = window.scrollY;
    const currentHeight = window.innerHeight;
    const currentScrollHeight = document.documentElement.scrollHeight;
    const changed = Math.abs(currentY - watchedY) > 0.5
      || currentHeight !== watchedHeight
      || currentScrollHeight !== watchedScrollHeight;

    if (changed) {
      update();
      watchedY = currentY;
      watchedHeight = currentHeight;
      watchedScrollHeight = currentScrollHeight;
    }

    frameId = window.requestAnimationFrame(watchScrollPosition);
  };

  window.addEventListener("scroll", update, { passive: true });
  document.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  frameId = window.requestAnimationFrame(watchScrollPosition);
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(frameId);
    window.clearTimeout(settleTimer);
    window.removeEventListener("scroll", update);
    document.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  }, { once: true });
}

function setupChrome() {
  const aboutToggle = document.querySelector(".about-toggle");
  const aboutOverlay = document.querySelector(".about-overlay");
  const aboutOpeners = document.querySelectorAll("[data-about-open]");
  const soundToggle = document.querySelector(".sound-toggle");
  const storedSoundMuted = localStorage.getItem("starSoundMuted");
  let soundMuted = storedSoundMuted === null ? true : storedSoundMuted === "true";
  let backgroundMusic;
  let restoreTime = 0;

  try {
    const savedMusicState = JSON.parse(sessionStorage.getItem(MUSIC_STATE_STORAGE_KEY)) || {};
    restoreTime = Number(savedMusicState.currentTime) || 0;
  } catch (error) {
    restoreTime = 0;
  }

  const getBackgroundMusic = () => {
    if (!backgroundMusic) {
      backgroundMusic = new Audio(BACKGROUND_MUSIC_URL);
      backgroundMusic.loop = true;
      backgroundMusic.preload = "auto";
      backgroundMusic.volume = 0.35;
      if (restoreTime > 0) {
        const applyRestoreTime = () => {
          if (Number.isFinite(backgroundMusic.duration) && backgroundMusic.duration > 0) {
            backgroundMusic.currentTime = restoreTime % backgroundMusic.duration;
          } else {
            backgroundMusic.currentTime = restoreTime;
          }
        };
        backgroundMusic.addEventListener("loadedmetadata", applyRestoreTime, { once: true });
      }
    }
    return backgroundMusic;
  };

  const syncSoundButton = () => {
    body.classList.toggle("sound-muted", soundMuted);
    if (soundToggle) {
      soundToggle.setAttribute("aria-pressed", String(soundMuted));
    }
  };

  const setSoundMuted = (nextMuted, persist = true) => {
    soundMuted = nextMuted;
    syncSoundButton();
    if (persist) {
      localStorage.setItem("starSoundMuted", String(soundMuted));
    }

    const music = getBackgroundMusic();
    if (soundMuted) {
      music.pause();
      return;
    }

    const playback = music.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => {
        syncSoundButton();
      });
    }
  };

  const saveMusicState = () => {
    if (!backgroundMusic) {
      return;
    }
    try {
      sessionStorage.setItem(MUSIC_STATE_STORAGE_KEY, JSON.stringify({
        currentTime: backgroundMusic.currentTime || 0,
        wasPlaying: !soundMuted && !backgroundMusic.paused
      }));
    } catch (error) {
      // Session storage is optional; music still works without cross-page resume.
    }
  };

  syncSoundButton();

  if (aboutToggle && aboutOverlay) {
    aboutToggle.addEventListener("click", () => {
      const open = body.classList.toggle("about-open");
      aboutToggle.setAttribute("aria-expanded", String(open));
    });

    aboutOverlay.addEventListener("click", () => {
      body.classList.remove("about-open");
      aboutToggle.setAttribute("aria-expanded", "false");
    });
  }

  aboutOpeners.forEach((opener) => {
    opener.addEventListener("click", () => {
      body.classList.add("about-open");
      if (aboutToggle) {
        aboutToggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  if (soundToggle) {
    soundToggle.addEventListener("click", () => {
      const shouldPlay = soundMuted || !backgroundMusic || backgroundMusic.paused;
      setSoundMuted(!shouldPlay);
    });
  }

  window.addEventListener("star:promo-open", () => {
    setSoundMuted(true);
  });

  if (!soundMuted) {
    setSoundMuted(false, false);
  }

  window.addEventListener("pagehide", saveMusicState, { once: true });
}

function initSiteCursor() {
  const canUseCustomCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canUseCustomCursor || document.querySelector(".site-cursor")) {
    return;
  }

  const cursor = document.createElement("div");
  cursor.className = "site-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `<img class="site-cursor-icon" src="assets/ui/alien-cursor.svg" alt="">`;
  document.body.append(cursor);
  body.classList.add("site-cursor-ready");

  const interactiveSelector = [
    "a",
    "button",
    "input",
    "select",
    "textarea",
    "[role='button']",
    "[tabindex]:not([tabindex='-1'])",
    ".product-box",
    ".detail-tail-card",
    "[data-tail-card]",
    "[data-second-planet]"
  ].join(",");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let frameId = 0;
  let visible = false;

  const setHovering = (target) => {
    const element = target instanceof Element ? target : target?.parentElement;
    cursor.classList.toggle("is-hovering", Boolean(element?.closest(interactiveSelector)));
  };

  const paint = () => {
    if (prefersReducedMotion) {
      currentX = targetX;
      currentY = targetY;
    } else {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
    }
    cursor.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    frameId = requestAnimationFrame(paint);
  };

  const move = (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    setHovering(event.target);
    if (!visible) {
      visible = true;
      currentX = targetX;
      currentY = targetY;
      cursor.classList.add("is-visible");
    }
  };
  const down = () => cursor.classList.add("is-pressed");
  const up = () => cursor.classList.remove("is-pressed");
  const leave = () => {
    visible = false;
    cursor.classList.remove("is-visible", "is-hovering", "is-pressed");
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  window.addEventListener("blur", leave);
  document.addEventListener("pointerleave", leave);
  frameId = requestAnimationFrame(paint);

  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("blur", leave);
    document.removeEventListener("pointerleave", leave);
  }, { once: true });
}

function loadControlState() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONTROL_STORAGE_KEY) || "{}");
    const hasCurrentPreset = saved.controlPresetVersion === CONTROL_PRESET_VERSION;
    const state = { ...CONTROL_DEFAULTS, ...saved, controlPresetVersion: CONTROL_PRESET_VERSION };
    if (!hasCurrentPreset) {
      SECOND_CONTROL_KEYS.forEach((key) => {
        state[key] = CONTROL_DEFAULTS[key];
      });
    }
    state.secondPlanetControls = normalizeSecondPlanetControls(saved.secondPlanetControls, saved);
    state.secondTextControls = normalizeSecondTextControls(hasCurrentPreset ? saved.secondTextControls : {});
    state.secondTextActive = SECOND_TEXT_GROUPS.some((group) => group.id === saved.secondTextActive)
      ? saved.secondTextActive
      : SECOND_TEXT_GROUPS[0].id;
    state.homeTextControls = normalizeHomeTextControls(hasCurrentPreset ? saved.homeTextControls : {});
    state.homeTextActive = HOME_TEXT_GROUPS.some((group) => group.id === saved.homeTextActive)
      ? saved.homeTextActive
      : "headlineBrand";
    return state;
  } catch {
    return {
      ...CONTROL_DEFAULTS,
      secondPlanetControls: normalizeSecondPlanetControls(),
      secondTextControls: normalizeSecondTextControls(),
      secondTextActive: SECOND_TEXT_GROUPS[0].id,
      homeTextControls: normalizeHomeTextControls(),
      homeTextActive: "headlineBrand"
    };
  }
}

function saveControlState() {
  controlState.controlPresetVersion = CONTROL_PRESET_VERSION;
  localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(controlState));
}

function normalizeSecondPlanetControls(savedControls = {}, legacy = {}) {
  const controls = {};
  secondPagePlanets.forEach((planet) => {
    controls[planet.id] = {
      ...SECOND_PLANET_CONTROL_DEFAULTS,
      ...(savedControls?.[planet.id] || {})
    };
  });

  if (legacy.secondPlanetX !== undefined) {
    const first = secondPagePlanets[0].id;
    controls[first] = {
      ...controls[first],
      x: Number(legacy.secondPlanetX),
      y: Number(legacy.secondPlanetY),
      size: Number(legacy.secondPlanetSize),
      glow: Number(legacy.secondPlanetGlow),
      brightness: Number(legacy.secondPlanetBrightness),
      hue: Number(legacy.secondPlanetHue),
      color: legacy.secondPlanetColor || ""
    };
  }

  return controls;
}

function normalizeSecondTextControls(savedControls = {}) {
  const controls = {};
  SECOND_TEXT_GROUPS.forEach((group) => {
    controls[group.id] = {
      ...SECOND_TEXT_CONTROL_DEFAULTS,
      ...(SECOND_TEXT_CONTROL_PRESETS[group.id] || {}),
      ...(savedControls?.[group.id] || {})
    };
  });
  return controls;
}

function normalizeHomeTextControls(savedControls = {}) {
  const controls = {};
  HOME_TEXT_GROUPS.forEach((group) => {
    const saved = savedControls?.[group.id] || {};
    controls[group.id] = {
      ...HOME_TEXT_CONTROL_DEFAULTS,
      text: group.text,
      ...(HOME_TEXT_CONTROL_PRESETS[group.id] || {}),
      ...saved
    };
    if (typeof controls[group.id].text !== "string") {
      controls[group.id].text = group.text;
    }
  });
  return controls;
}

function getSecondPlanetControls(planetId = document.querySelector("[data-second-stage]")?.dataset.planetId) {
  const id = planetId || secondPagePlanets[0].id;
  if (!controlState.secondPlanetControls || !controlState.secondPlanetControls[id]) {
    controlState.secondPlanetControls = normalizeSecondPlanetControls(controlState.secondPlanetControls || {});
  }
  return controlState.secondPlanetControls[id];
}

function getSecondTextControls(groupId = controlState.secondTextActive) {
  const id = SECOND_TEXT_GROUPS.some((group) => group.id === groupId)
    ? groupId
    : SECOND_TEXT_GROUPS[0].id;
  if (!controlState.secondTextControls || !controlState.secondTextControls[id]) {
    controlState.secondTextControls = normalizeSecondTextControls(controlState.secondTextControls || {});
  }
  return controlState.secondTextControls[id];
}

function getHomeTextControls(groupId = controlState.homeTextActive) {
  const id = HOME_TEXT_GROUPS.some((group) => group.id === groupId)
    ? groupId
    : HOME_TEXT_GROUPS[0].id;
  if (!controlState.homeTextControls || !controlState.homeTextControls[id]) {
    controlState.homeTextControls = normalizeHomeTextControls(controlState.homeTextControls || {});
  }
  return controlState.homeTextControls[id];
}

function initDesignerConsole() {
  const site = document.querySelector(".site");
  if (page === "landing" || !site || document.querySelector(".designer-console")) {
    return;
  }

  const toggle = document.createElement("button");
  toggle.className = "designer-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open visual console");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = "<span></span>";

  const panel = document.createElement("aside");
  panel.className = "designer-console";
  panel.setAttribute("aria-label", "Visual control console");
  panel.innerHTML = `
    <div class="designer-head">
      <h2>Control</h2>
      <div class="designer-actions">
        <button type="button" data-action="product-color">产品色</button>
        <button type="button" data-action="reset">Reset</button>
        <button type="button" data-action="close">Close</button>
      </div>
    </div>
    <section class="designer-section">
      <h3>文字</h3>
      ${textControl("brandText", "品牌")}
      ${textControl("taglineTop", "短句 1")}
      ${textControl("taglineBottom", "短句 2")}
    </section>
    <section class="designer-section">
      <h3>颜色</h3>
      ${colorControl("accent", "主色")}
    </section>
    <section class="designer-section">
      <h3>背景</h3>
      ${rangeControl("bgBrightness", "亮度", 60, 150, 1, "%")}
      ${rangeControl("bgSaturation", "饱和", 40, 180, 1, "%")}
      ${rangeControl("bgBlur", "虚实", 0, 12, 0.5, "px")}
      ${rangeControl("bgDim", "暗角", 0, 70, 1, "%")}
      ${rangeControl("cloudOpacity", "云层", 0, 90, 1, "%")}
      ${rangeControl("starOpacity", "星尘", 0, 100, 1, "%")}
    </section>
    <section class="designer-section">
      <h3>元素</h3>
      ${rangeControl("motionSpeed", "速度", 25, 200, 1, "%")}
      ${rangeControl("productScale", "罐体", 70, 145, 1, "%")}
      ${rangeControl("planetScale", "星球", 70, 145, 1, "%")}
      ${rangeControl("planetOffset", "星球 Y", -140, 140, 1, "px")}
    </section>
  `;

  site.append(toggle, panel);

  toggle.addEventListener("click", () => {
    const open = body.classList.toggle("console-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  panel.addEventListener("input", (event) => {
    const input = event.target.closest("[data-control]");
    if (!input) {
      return;
    }
    const key = input.dataset.control;
    controlState[key] = input.type === "range" ? Number(input.value) : input.value;
    saveControlState();
    applyControlState();
  });

  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action) {
      return;
    }

    if (action === "close") {
      body.classList.remove("console-open");
      toggle.setAttribute("aria-expanded", "false");
      return;
    }

    if (action === "product-color") {
      controlState.accent = "";
    }

    if (action === "reset") {
      controlState = { ...CONTROL_DEFAULTS };
    }

    saveControlState();
    applyControlState();
  });
}

function textControl(key, label) {
  return `
    <label class="designer-field text">
      <span>${label}</span>
      <input type="text" data-control="${key}" value="${escapeAttribute(controlState[key])}">
    </label>
  `;
}

function colorControl(key, label) {
  const product = products[currentIndex] || products[0];
  return `
    <label class="designer-field color">
      <span>${label}</span>
      <input type="color" data-control="${key}" value="${controlState[key] || product.accent}">
    </label>
  `;
}

function secondColorControl(key, label) {
  const stage = document.querySelector("[data-second-stage]");
  const fallback = stage?.dataset.planetAccent || secondPagePlanets[0].accent;
  return `
    <label class="designer-field color">
      <span>${label}</span>
      <input type="color" data-control="${key}" value="${controlState[key] || fallback}">
    </label>
  `;
}

function secondPlanetSelectControl() {
  const activeIndex = Number(document.querySelector("[data-second-stage]")?.dataset.planetIndex || 0);
  const options = secondPagePlanets.map((planet, index) => {
    const selected = index === activeIndex ? " selected" : "";
    return `<option value="${index}"${selected}>${planet.label}</option>`;
  }).join("");

  return `
    <label class="designer-field color">
      <span>Pick</span>
      <select data-second-planet-select>${options}</select>
    </label>
  `;
}

function secondPlanetRangeControl(key, label, min, max, step, unit) {
  const value = getSecondPlanetControls()[key];
  return `
    <label class="designer-field">
      <span>${label}</span>
      <input type="range" data-second-planet-control="${key}" min="${min}" max="${max}" step="${step}" value="${value}">
      <output data-second-planet-output="${key}">${formatControlValue(key, value, unit)}</output>
    </label>
  `;
}

function secondPlanetColorControl(label) {
  const stage = document.querySelector("[data-second-stage]");
  const fallback = stage?.dataset.planetAccent || secondPagePlanets[0].accent;
  return `
    <label class="designer-field color">
      <span>${label}</span>
      <input type="color" data-second-planet-control="color" value="${getSecondPlanetControls().color || fallback}">
    </label>
  `;
}

function secondTextSelectControl() {
  const activeId = SECOND_TEXT_GROUPS.some((group) => group.id === controlState.secondTextActive)
    ? controlState.secondTextActive
    : SECOND_TEXT_GROUPS[0].id;
  const options = SECOND_TEXT_GROUPS.map((group) => {
    const selected = group.id === activeId ? " selected" : "";
    return `<option value="${group.id}"${selected}>${group.label}</option>`;
  }).join("");

  return `
    <label class="designer-field color">
      <span>Text</span>
      <select data-second-text-select>${options}</select>
    </label>
  `;
}

function secondTextRangeControl(key, label, min, max, step, unit) {
  const value = getSecondTextControls()[key];
  return `
    <label class="designer-field">
      <span>${label}</span>
      <input type="range" data-second-text-control="${key}" min="${min}" max="${max}" step="${step}" value="${value}">
      <output data-second-text-output="${key}" data-unit="${unit}">${formatControlValue(key, value, unit)}</output>
    </label>
  `;
}

function homeTextSelectControl() {
  const activeId = HOME_TEXT_GROUPS.some((group) => group.id === controlState.homeTextActive)
    ? controlState.homeTextActive
    : "headlineBrand";
  const options = HOME_TEXT_GROUPS.map((group) => {
    const selected = group.id === activeId ? " selected" : "";
    return `<option value="${group.id}"${selected}>${group.label}</option>`;
  }).join("");

  return `
    <label class="designer-field color">
      <span>Text</span>
      <select data-home-text-select>${options}</select>
    </label>
  `;
}

function homeTextContentControl() {
  const value = getHomeTextControls().text;
  return `
    <label class="designer-field text">
      <span>Words</span>
      <input type="text" data-home-text-content value="${escapeAttribute(value)}">
    </label>
  `;
}

function homeTextRangeControl(key, label, min, max, step, unit) {
  const value = getHomeTextControls()[key];
  return `
    <label class="designer-field">
      <span>${label}</span>
      <input type="range" data-home-text-control="${key}" min="${min}" max="${max}" step="${step}" value="${value}">
      <output data-home-text-output="${key}" data-unit="${unit}">${formatControlValue(key, value, unit)}</output>
    </label>
  `;
}

function rangeControl(key, label, min, max, step, unit) {
  return `
    <label class="designer-field">
      <span>${label}</span>
      <input type="range" data-control="${key}" min="${min}" max="${max}" step="${step}" value="${controlState[key]}">
      <output data-output="${key}">${formatControlValue(key, controlState[key], unit)}</output>
    </label>
  `;
}

function applyControlState(updateInputs = true) {
  const product = products[currentIndex] || products[0];
  const accent = controlState.accent || product.accent;
  const motionFactor = Math.max(0.25, Number(controlState.motionSpeed) / 100);
  const brandText = controlState.brandText.trim() || CONTROL_DEFAULTS.brandText;
  const taglineTop = controlState.taglineTop.trim() || CONTROL_DEFAULTS.taglineTop;
  const taglineBottom = controlState.taglineBottom.trim() || CONTROL_DEFAULTS.taglineBottom;

  body.style.setProperty("--accent", accent);
  body.style.setProperty("--accent-soft", hexToRgba(accent, 0.42));
  body.style.setProperty("--designer-bg-brightness", Number(controlState.bgBrightness) / 100);
  body.style.setProperty("--designer-bg-saturation", Number(controlState.bgSaturation) / 100);
  body.style.setProperty("--designer-bg-blur", `${controlState.bgBlur}px`);
  body.style.setProperty("--designer-bg-dim", Number(controlState.bgDim) / 100);
  body.style.setProperty("--designer-cloud-opacity", Number(controlState.cloudOpacity) / 100);
  body.style.setProperty("--designer-star-opacity", Number(controlState.starOpacity) / 100);
  body.style.setProperty("--designer-product-scale", Number(controlState.productScale) / 100);
  body.style.setProperty("--designer-cloud-speed", `${(38 / motionFactor).toFixed(2)}s`);
  body.style.setProperty("--designer-star-speed", `${(7 / motionFactor).toFixed(2)}s`);
  body.style.setProperty("--designer-marquee-speed", `${(70 / motionFactor).toFixed(2)}s`);
  body.style.setProperty("--designer-float-speed", `${(6 / motionFactor).toFixed(2)}s`);
  body.style.setProperty("--designer-planet-spin-speed", `${(260 / motionFactor).toFixed(2)}s`);
  document.querySelectorAll(".products-stage").forEach((stage) => {
    stage.style.setProperty("--planet-scale", Number(controlState.planetScale) / 100);
    stage.style.setProperty("--planet-y", `${controlState.planetOffset}px`);
  });

  applySecondControlState(false);
  applyHomeTextControlState();

  document.querySelectorAll(".brand span, .loader-logo span").forEach((item) => {
    item.textContent = brandText;
  });

  const tagline = document.querySelector(".tagline");
  if (tagline) {
    const lineBreak = document.createElement("br");
    tagline.replaceChildren(document.createTextNode(taglineTop), lineBreak, document.createTextNode(taglineBottom));
  }

  if (updateInputs) {
    syncControlInputs();
  }
}

function syncControlInputs() {
  const product = products[currentIndex] || products[0];
  const secondStage = document.querySelector("[data-second-stage]");
  const secondIndex = Number(secondStage?.dataset.planetIndex || 0);
  const secondAccent = secondStage?.dataset.planetAccent || secondPagePlanets[0].accent;
  const secondControls = getSecondPlanetControls();
  const secondTextControls = getSecondTextControls();
  const homeTextControls = getHomeTextControls();
  document.querySelectorAll("[data-control]").forEach((input) => {
    const key = input.dataset.control;
    const value = key === "accent"
      ? controlState[key] || product.accent
      : controlState[key];
    input.value = value;
  });

  document.querySelectorAll("[data-output]").forEach((output) => {
    const key = output.dataset.output;
    output.textContent = formatControlValue(key, controlState[key], outputUnit(key));
  });

  document.querySelectorAll("[data-second-planet-select]").forEach((select) => {
    select.value = String(secondIndex);
  });

  document.querySelectorAll("[data-second-planet-control]").forEach((input) => {
    const key = input.dataset.secondPlanetControl;
    input.value = key === "color" ? secondControls[key] || secondAccent : secondControls[key];
  });

  document.querySelectorAll("[data-second-planet-output]").forEach((output) => {
    const key = output.dataset.secondPlanetOutput;
    output.textContent = formatControlValue(key, secondControls[key], outputUnit(key));
  });

  document.querySelectorAll("[data-second-text-select]").forEach((select) => {
    select.value = controlState.secondTextActive || SECOND_TEXT_GROUPS[0].id;
  });

  document.querySelectorAll("[data-second-text-control]").forEach((input) => {
    const key = input.dataset.secondTextControl;
    input.value = secondTextControls[key];
  });

  document.querySelectorAll("[data-second-text-output]").forEach((output) => {
    const key = output.dataset.secondTextOutput;
    output.textContent = formatControlValue(key, secondTextControls[key], output.dataset.unit || "");
  });

  document.querySelectorAll("[data-home-text-select]").forEach((select) => {
    select.value = controlState.homeTextActive || "headlineBrand";
  });

  document.querySelectorAll("[data-home-text-content]").forEach((input) => {
    input.value = homeTextControls.text;
  });

  document.querySelectorAll("[data-home-text-control]").forEach((input) => {
    const key = input.dataset.homeTextControl;
    input.value = homeTextControls[key];
  });

  document.querySelectorAll("[data-home-text-output]").forEach((output) => {
    const key = output.dataset.homeTextOutput;
    output.textContent = formatControlValue(key, homeTextControls[key], output.dataset.unit || "");
  });
}

function formatControlValue(key, value, unit = outputUnit(key)) {
  const suffix = unit || "";
  return `${value}${suffix}`;
}

function outputUnit(key) {
  if (["bgBlur", "planetOffset"].includes(key)) {
    return "px";
  }
  if (["hue", "secondLeftHandHue", "secondRightHandHue", "secondLeftHandRotate", "secondRightHandRotate"].includes(key)) {
    return "deg";
  }
  return "%";
}

function applySecondControlState(updateInputs = true) {
  const stage = document.querySelector("[data-second-stage]");
  if (!stage) {
    return;
  }

  const baseAccent = stage.dataset.planetAccent || secondPagePlanets[0].accent;
  const planetControls = getSecondPlanetControls(stage.dataset.planetId);
  const secondAccent = planetControls.color || baseAccent;
  const planetBrightness = Number(planetControls.brightness) / 100;
  const planetHue = Number(planetControls.hue) || 0;
  const planetGlow = Math.max(0, Number(planetControls.glow)) / 100;
  const leftHandBrightness = Number(controlState.secondLeftHandBrightness) / 100;
  const leftHandSaturation = Number(controlState.secondLeftHandSaturation) / 100;
  const leftHandHue = Number(controlState.secondLeftHandHue) || 0;
  const rightHandBrightness = Number(controlState.secondRightHandBrightness) / 100;
  const rightHandSaturation = Number(controlState.secondRightHandSaturation) / 100;
  const rightHandHue = Number(controlState.secondRightHandHue) || 0;

  stage.style.setProperty("--planet-accent", secondAccent);
  body.style.setProperty("--second-control-accent", secondAccent);
  stage.style.setProperty("--second-planet-x", `${planetControls.x}%`);
  stage.style.setProperty("--second-planet-y", `${planetControls.y}%`);
  stage.style.setProperty("--second-planet-size", `${planetControls.size}%`);
  stage.style.setProperty("--second-planet-glow-opacity", String(0.9 * planetGlow));
  stage.style.setProperty("--second-planet-brightness-filter", `brightness(${planetBrightness})`);
  stage.style.setProperty("--second-planet-hue-filter", `hue-rotate(${planetHue}deg)`);
  stage.style.setProperty("--second-left-hand-x", `${controlState.secondLeftHandX}%`);
  stage.style.setProperty("--second-left-hand-y", `${controlState.secondLeftHandY}%`);
  stage.style.setProperty("--second-left-hand-size", `${controlState.secondLeftHandSize}%`);
  stage.style.setProperty("--second-left-hand-rotate", `${controlState.secondLeftHandRotate}deg`);
  stage.style.setProperty(
    "--second-left-hand-filter",
    `brightness(${leftHandBrightness}) saturate(${leftHandSaturation}) hue-rotate(${leftHandHue}deg)`
  );
  stage.style.setProperty("--second-right-hand-x", `${controlState.secondRightHandX}%`);
  stage.style.setProperty("--second-right-hand-y", `${controlState.secondRightHandY}%`);
  stage.style.setProperty("--second-right-hand-size", `${controlState.secondRightHandSize}%`);
  stage.style.setProperty("--second-right-hand-rotate", `${controlState.secondRightHandRotate}deg`);
  stage.style.setProperty(
    "--second-right-hand-filter",
    `brightness(${rightHandBrightness}) saturate(${rightHandSaturation}) hue-rotate(${rightHandHue}deg)`
  );
  applySecondTextControlState();

  if (updateInputs) {
    syncControlInputs();
  }
}

function applySecondTextControlState() {
  document.querySelectorAll("[data-second-text]").forEach((item) => {
    const controls = getSecondTextControls(item.dataset.secondText);
    item.style.setProperty("--second-text-x", `${controls.x}px`);
    item.style.setProperty("--second-text-y", `${controls.y}px`);
    item.style.setProperty("--second-text-scale", Number(controls.size) / 100);
    item.style.setProperty("--second-text-spacing", `${controls.spacing}px`);
  });
}

function applyHomeTextControlState() {
  document.querySelectorAll("[data-home-text]").forEach((item) => {
    const controls = getHomeTextControls(item.dataset.homeText);
    item.textContent = controls.text;
    item.style.setProperty("--home-text-x", `${controls.x}px`);
    item.style.setProperty("--home-text-y", `${controls.y}px`);
    item.style.setProperty("--home-text-scale", Number(controls.size) / 100);
    item.style.setProperty("--home-text-spacing", `${controls.spacing}px`);
  });
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const value = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function initLoader() {
  const loader = document.querySelector(".loading-screen");
  if (!loader) {
    return;
  }

  const counter = loader.querySelector(".loader-counter");
  const progressBar = loader.querySelector(".loader-bar span");
  const minDuration = 2100;
  const maxDuration = 5200;
  const start = performance.now();
  let loaded = false;
  let finished = false;

  body.classList.add("loader-running");
  preloadImages().then(() => {
    loaded = true;
  });

  const tick = (now) => {
    if (finished) {
      return;
    }

    const elapsed = now - start;
    const timeProgress = Math.min(1, elapsed / minDuration);
    const safetyProgress = Math.min(1, elapsed / maxDuration);
    const progress = loaded ? timeProgress : Math.min(0.92, safetyProgress);
    const remaining = Math.max(0, 10 - progress * 10);
    const seconds = Math.floor(remaining);
    const centiseconds = Math.floor((remaining - seconds) * 100);

    if (counter) {
      counter.textContent = `${String(seconds).padStart(2, "0")}:${String(centiseconds).padStart(2, "0")}`;
    }
    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if ((loaded && elapsed >= minDuration) || elapsed >= maxDuration) {
      finished = true;
      finishLoader(loader);
      return;
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function preloadImages() {
  const imageSources = Array.from(document.images)
    .map((image) => image.currentSrc || image.src)
    .filter(Boolean);
  const uniqueSources = [...new Set(imageSources)];

  if (!uniqueSources.length) {
    return Promise.resolve();
  }

  return Promise.all(uniqueSources.map((src) => new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = src;
  })));
}

function finishLoader(loader) {
  const counter = loader.querySelector(".loader-counter");
  const progressBar = loader.querySelector(".loader-bar span");
  if (counter) {
    counter.textContent = "00:00";
  }
  if (progressBar) {
    progressBar.style.transform = "scaleX(1)";
  }
  body.classList.remove("loader-running");
  body.classList.add("loader-done");
  window.setTimeout(() => {
    loader.setAttribute("aria-hidden", "true");
  }, 900);
}
