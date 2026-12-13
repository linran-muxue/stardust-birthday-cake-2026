import * as THREE from "./vendor/three.module.js";
import { PHOTO_COPY } from "./photo-copy-data.js";
import { LETTER_LINES } from "./letter-data.js";

const STORAGE_KEY = "stardust-birthday-cake-v2";
const PHOTO_STORAGE_KEY = "stardust-birthday-photos-v1";
const THEMES = {
  rose: {
    primary: 0xff86b8,
    soft: 0xffd1e0,
    accent: 0xfff0f5,
    gold: 0xffd36b,
    fog: 0x120810,
    cssPrimary: "#ff86b8",
  },
  gold: {
    primary: 0xf5bd51,
    soft: 0xffe2a1,
    accent: 0xfff6df,
    gold: 0xffebac,
    fog: 0x120c08,
    cssPrimary: "#f5bd51",
  },
  blue: {
    primary: 0x71a9ff,
    soft: 0xc7dcff,
    accent: 0xf0f6ff,
    gold: 0xffe4a3,
    fog: 0x07101d,
    cssPrimary: "#71a9ff",
  },
  champagne: {
    primary: 0xe7c49b,
    soft: 0xffead0,
    accent: 0xfffaf4,
    gold: 0xffd88b,
    fog: 0x15100b,
    cssPrimary: "#e7c49b",
  },
};

const PHOTO_META = [
  { en: "STARLIGHT", cn: "眼神有光" },
  { en: "CITY NIGHT", cn: "酷酷出门" },
  { en: "DRESS UP", cn: "猫咪降临" },
  { en: "SUNNY DAY", cn: "晴天散步" },
  { en: "SOFT WIND", cn: "风经过发梢" },
];
const DEFAULT_PHOTOS = [
  "./assets/photos/photo-01.jpg",
  "./assets/photos/photo-02.jpg",
  "./assets/photos/photo-03.jpg",
  "./assets/photos/photo-04.jpg",
  "./assets/photos/photo-05.jpg",
];
const UNUSED_PDF_PAGES = new Set([3, 7, 51]);
const VIDEO_PHOTO_PAGES = Array.from({ length: 80 }, (_, index) => index + 1).filter(
  (page) => !UNUSED_PDF_PAGES.has(page),
);
const PHOTO_CAPTIONS = {
  1: "夜色里，西装正好",
  2: "和家人的一张合影",
  4: "笑起来的时候，风都变轻了",
  5: "俏皮是今天的底色",
  6: "安静看向镜头的瞬间",
  8: "黑帽与满格元气",
  9: "黄色围巾的冬日温度",
  10: "抱着白色包裹往前走",
  11: "条纹衫里的松弛感",
  12: "灯光亮起，舞台开场",
  13: "粉色头盔，风也温柔",
  14: "黑色大衣，门前留影",
  15: "白帽檐下的灿烂笑容",
  16: "靠近一点，留住此刻",
  17: "在灯下抬头看看",
  18: "大衣与窗边的光影",
  19: "咖啡店里的午后",
  20: "两个人一起可爱",
  21: "猫耳和新疆帽的奇遇",
  22: "柔光里的安静侧脸",
  23: "镜头里的金色小心思",
  24: "金色发夹，元气满分",
  25: "白帽、眼镜和好天气",
  26: "口罩也藏不住笑意",
  27: "黑色上衣与锁骨链",
  28: "房间里的自拍时刻",
  29: "灰色外套的随性一拍",
  30: "睡衣也要留下好看一页",
  31: "大框眼镜的认真瞬间",
  32: "橙色背景下的侧脸",
  33: "对镜比个耶",
  34: "车窗边的轻轻遮挡",
  35: "阳光落在银色外套上",
  36: "车里出发的好心情",
  37: "逆光里的黑框眼镜",
  38: "托腮看向镜头",
  39: "白帽与一片绿意",
  40: "车窗外掠过秋天",
  41: "耳边的一点银光",
  42: "黑色与珍珠的默契",
  43: "教室窗边的侧脸",
  44: "白色校服的认真一眼",
  45: "夜色与棕色外套",
  46: "躲在大衣里的半张脸",
  47: "午后趴在桌上的困意",
  48: "花纹领口的精致感",
  49: "黑色外套的俏皮角度",
  50: "紫色毛帽与书页",
  52: "窗帘边留下的侧脸",
  53: "只露出一只眼睛",
  54: "格纹衫里的低头时刻",
  55: "仰头，接住一片蓝",
  56: "迷彩帽遮住半张脸",
  57: "灯光下的小小约会",
  58: "红色光影里的电影感",
  59: "风吹乱头发的那一秒",
  60: "手机挡住脸也很酷",
  61: "棕色上衣的松弛感",
  62: "木墙前托腮",
  63: "白 T 与棕色外套",
  64: "安静地看向你",
  65: "车窗边的侧脸",
  66: "镜中人的小小登场",
  67: "镜子里的紫色手机壳",
  68: "传统帽饰与深色马甲",
  69: "草地上的松弛时刻",
  70: "镜头前的元气剪刀手",
  71: "紫色毛帽，冬日限定",
  72: "电线杆下的冬日天空",
  73: "紫色手机与镜中眼睛",
  74: "浅紫上衣的午后",
  75: "烛光与十四号座位",
  76: "教室里的青春合影",
  77: "黑色系里的俏皮鬼脸",
  78: "黑色系里的回眸",
  79: "抱着西瓜的夏天",
  80: "纱巾与轻轻一笑",
};

const VIDEO_PHOTOS = PHOTO_COPY.map((photo) => {
  const suffix = String(photo.id).padStart(3, "0");
  return {
    page: photo.page,
    src: `./assets/album/photo-${suffix}.jpg`,
    orbit: `./assets/orbit/photo-${suffix}.jpg`,
    caption: photo.front,
    blessing: photo.blessing,
  };
});

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const filmIntro = $("#filmIntro");
const introVideo = $("#introVideo");
const filmLaunch = $("#filmLaunch");
const filmLoadStatus = $("#filmLoadStatus");
const filmProgress = $("#filmProgress");
const skipIntroButton = $("#skipIntroButton");
const filmStartButton = $("#filmStartButton");
const videoPlayButton = $("#videoPlayButton");
const backgroundMusic = $("#backgroundMusic");
const musicButton = $("#musicButton");
const musicLabel = $("#musicLabel");
const canvas = $("#scene");
const intro = $("#intro");
const liveTimeEl = $("#liveTime");
const dateLine = $("#dateLine");
const cakeStage = $("#cakeStage");
const photoWall = $("#photoWall");
const photoGrid = $("#photoGrid");
const dock = $("#dock");
const settingsDialog = $("#settingsDialog");
const settingsForm = $("#settingsForm");
const toastEl = $("#toast");
const toggleLabel = $("#toggleLabel");
const photoFocus = $("#photoFocus");
const focusCard = $("#focusCard");
const focusImage = $("#focusImage");
const focusIndex = $("#focusIndex");
const focusCaption = $("#focusCaption");
const focusWish = $("#focusWish");
const focusCaptionMemory = $("#focusCaptionMemory");
const focusRecipient = $("#focusRecipient");
const focusHint = $("#focusHint");
const ending = $("#ending");
const creditsTrack = $("#creditsTrack");
const creditsMask = $(".credits-mask");
const endingProgress = $("#endingProgress");
const creditsToggleButton = $("#creditsToggleButton");
const endingCakeNoteText = $(".ending-cake-note span");

const defaultSettings = () => ({
  recipient: "玫宝",
  theme: "rose",
});

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved) return defaultSettings();
    return {
      recipient: String(saved.recipient || defaultSettings().recipient).slice(0, 24),
      theme: THEMES[saved.theme] ? saved.theme : "rose",
    };
  } catch {
    return defaultSettings();
  }
}

let settings = loadSettings();
let currentTheme = settings.theme;
let sceneStage = "intro";
let explodeTarget = 0;
let explodeAmount = 0;
let experienceStarted = false;
let pureMode = false;
let toastTimer = 0;
let replayTimers = [];
let lastScatterAt = -10;
let currentPhotos = loadPhotos();
let filmTransitionDone = false;
let filmExitTimer = 0;
let creditsAnimation = null;
let creditsPaused = false;
let creditsDuration = 0;
let creditsFinished = false;
let musicFadeFrame = 0;
let musicWanted = true;

function persistSettings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function loadPhotos() {
  try {
    const saved = JSON.parse(localStorage.getItem(PHOTO_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved) || !saved.length) {
      return [...DEFAULT_PHOTOS];
    }
    return PHOTO_META.map((_, index) => saved[index] || DEFAULT_PHOTOS[index]);
  } catch {
    return [...DEFAULT_PHOTOS];
  }
}

function persistPhotos() {
  try {
    localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(currentPhotos));
    return true;
  } catch {
    return false;
  }
}

function clampByte(value) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function makePlaceholder(index) {
  const width = 480;
  const height = 660;
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  const palettes = [
    ["#111a34", "#5e5f92", "#fff0bb"],
    ["#172131", "#7b5f6b", "#ffd58b"],
    ["#2b1b27", "#9c5c73", "#ffd6dd"],
    ["#121921", "#896a51", "#ffe1ad"],
    ["#1c1229", "#724470", "#ffcfeb"],
  ];
  const [deep, tone, glow] = palettes[index % palettes.length];
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, deep);
  gradient.addColorStop(0.62, tone);
  gradient.addColorStop(1, "#08070a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 180; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.72;
    const alpha = 0.1 + Math.random() * 0.8;
    const size = Math.random() * 2.2 + 0.4;
    ctx.fillStyle = `rgba(255, 247, 229, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  const cx = width * (0.34 + (index % 3) * 0.15);
  const cy = height * (0.34 + (index % 2) * 0.08);
  const rays = 34 + index * 6;
  for (let i = 0; i < rays; i += 1) {
    const angle = (Math.PI * 2 * i) / rays + Math.random() * 0.08;
    const length = 45 + Math.random() * 150;
    const x2 = cx + Math.cos(angle) * length;
    const y2 = cy + Math.sin(angle) * length;
    ctx.strokeStyle = glow;
    ctx.globalAlpha = 0.16 + Math.random() * 0.7;
    ctx.lineWidth = Math.random() * 1.5 + 0.25;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * 12, cy + Math.sin(angle) * 12);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, 105);
  haze.addColorStop(0, "rgba(255,255,239,.98)");
  haze.addColorStop(0.16, "rgba(255,240,200,.72)");
  haze.addColorStop(0.55, "rgba(255,207,145,.14)");
  haze.addColorStop(1, "rgba(255,200,120,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, width, height);

  const lowerHaze = ctx.createLinearGradient(0, height * 0.58, 0, height);
  lowerHaze.addColorStop(0, "rgba(8,6,12,0)");
  lowerHaze.addColorStop(1, "rgba(8,6,12,.9)");
  ctx.fillStyle = lowerHaze;
  ctx.fillRect(0, height * 0.58, width, height * 0.42);

  return c.toDataURL("image/jpeg", 0.88);
}

let sphereItems = [];
let lastSphereLayout = -1;
let orbitYaw = 0;
let orbitPitch = 0;
let focusFlipped = false;
let focusedPhoto = null;
const orbitDrag = {
  active: false,
  pointerId: null,
  lastX: 0,
  lastY: 0,
  distance: 0,
  pressedItem: null,
};

function buildPhotoWall() {
  photoGrid.replaceChildren();

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  sphereItems = VIDEO_PHOTOS.map((photo, index) => {
    const y = 1 - (2 * (index + 0.5)) / VIDEO_PHOTOS.length;
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;
    const point = {
      x: Math.cos(theta) * radial,
      y,
      z: Math.sin(theta) * radial,
    };

    const button = document.createElement("button");
    button.className = "orbit-photo";
    button.type = "button";
    button.dataset.index = String(index);
    button.title = photo.caption;
    button.setAttribute("aria-label", `${photo.caption}，点击放大`);

    const image = document.createElement("img");
    image.src = photo.orbit;
    image.alt = photo.caption;
    image.loading = "eager";
    image.decoding = "async";
    image.draggable = false;
    button.append(image);
    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openPhotoFocus(photo, index);
    });
    button.addEventListener("click", (event) => {
      if (event.detail === 0) openPhotoFocus(photo, index);
    });

    photoGrid.append(button);
    return { button, point, index, photo };
  });
  layoutPhotoSphere(0);
}

function openPhotoFocus(photo, index) {
  focusedPhoto = photo;
  focusFlipped = false;
  focusCard.dataset.page = String(photo.page);
  focusCard.classList.remove("is-flipped");
  focusCard.setAttribute("aria-pressed", "false");
  focusImage.src = photo.src;
  focusImage.alt = photo.caption;
  focusIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${VIDEO_PHOTOS.length}`;
  focusCaption.textContent = photo.caption;
  focusWish.textContent = photo.blessing;
  focusCaptionMemory.textContent = photo.caption;
  focusRecipient.textContent = `TO · ${settings.recipient}`;
  focusHint.textContent = "再次点击照片，翻到背面";
  photoFocus.classList.add("is-visible");
  photoFocus.setAttribute("aria-hidden", "false");
}

function closePhotoFocus() {
  photoFocus.classList.remove("is-visible");
  photoFocus.setAttribute("aria-hidden", "true");
  focusFlipped = false;
  focusedPhoto = null;
  focusCard.classList.remove("is-flipped");
}

function togglePhotoFocus() {
  if (focusFlipped && Number(focusCard.dataset.page) === 41) {
    enterEnding();
    return;
  }
  focusFlipped = !focusFlipped;
  focusCard.classList.toggle("is-flipped", focusFlipped);
  focusCard.setAttribute("aria-pressed", String(focusFlipped));
  if (focusFlipped && Number(focusCard.dataset.page) === 41) {
    focusHint.textContent = "再次点击，进入片尾来信";
  } else {
    focusHint.textContent = focusFlipped ? "再次点击照片，翻回正面" : "再次点击照片，翻到背面";
  }
}

function layoutPhotoSphere(elapsed) {
  if (!sphereItems.length) return;
  if (elapsed - lastSphereLayout < 0.032 && lastSphereLayout >= 0) return;
  lastSphereLayout = elapsed;

  const isNarrow = innerWidth < 640;
  const radius = Math.min(innerWidth * (isNarrow ? 0.32 : 0.41), innerHeight * 0.43, 560);
  const horizontalSpread = isNarrow ? 1.15 : 1.24;
  const verticalSpread = isNarrow ? 1.18 : 0.82;
  const yaw = elapsed * 0.12 + orbitYaw + Math.sin(elapsed * 0.19) * 0.18;
  const pitch = -0.08 + orbitPitch + Math.sin(elapsed * 0.16) * 0.045;
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);

  sphereItems.forEach(({ button, point, index }) => {
    const x1 = point.x * cosYaw - point.z * sinYaw;
    const z1 = point.x * sinYaw + point.z * cosYaw;
    const y1 = point.y * cosPitch - z1 * sinPitch;
    const z2 = point.y * sinPitch + z1 * cosPitch;
    const depth = (z2 + 1) / 2;
    const scale = 0.58 + depth * 0.66;
    const x = x1 * radius * horizontalSpread;
    const y = y1 * radius * verticalSpread;
    const blur = depth < 0.38 ? (0.38 - depth) * 1.8 : 0;
    const brightness = 0.42 + depth * 0.72;
    const rotate = x1 * (index % 2 === 0 ? 7 : -6);

    button.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
      2,
    )}px, 0) translate(-50%, -50%) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(
      3,
    )})`;
    button.style.opacity = (0.2 + depth * 0.8).toFixed(3);
    button.style.zIndex = String(Math.round(depth * 1000));
    button.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`;
  });
}

function showToast(message) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
}

function updateFilmProgress() {
  if (!Number.isFinite(introVideo.duration) || introVideo.duration <= 0) return;
  filmProgress.style.width = `${Math.min(100, (introVideo.currentTime / introVideo.duration) * 100)}%`;
}

function finishFilmIntro() {
  if (filmTransitionDone) return;
  filmTransitionDone = true;
  clearTimeout(filmExitTimer);
  introVideo.pause();
  filmProgress.style.width = "100%";
  filmIntro.classList.add("is-exiting");
  filmExitTimer = setTimeout(
    () => {
      filmIntro.setAttribute("aria-hidden", "true");
      document.body.classList.remove("film-running");
      musicButton.hidden = false;
      startBackgroundMusic();
    },
    reducedMotion ? 40 : 1180,
  );
}

async function playFilmIntro() {
  document.body.classList.add("film-running");
  introVideo.muted = false;
  introVideo.volume = 0.92;
  videoPlayButton.hidden = true;
  filmStartButton.disabled = true;
  filmStartButton.querySelector("span").textContent = "准备中";
  filmLoadStatus.hidden = false;
  filmLoadStatus.textContent = "正在载入片头…";
  try {
    await introVideo.play();
    filmIntro.classList.add("is-started");
  } catch {
    filmStartButton.disabled = false;
    filmStartButton.querySelector("span").textContent = "重试";
    filmLoadStatus.textContent = "载入失败，请再次点击开始";
  }
}

function markFilmPlaying() {
  filmIntro.classList.add("is-started");
  filmLaunch.classList.add("is-hidden");
  filmLoadStatus.hidden = true;
  filmStartButton.disabled = false;
}

function setMusicUI(playing) {
  musicButton.classList.toggle("is-playing", playing);
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.setAttribute("aria-label", playing ? "暂停背景音乐" : "播放背景音乐");
  musicLabel.textContent = playing ? "音乐中" : "音乐";
}

function fadeMusicVolume(target, duration = 900) {
  cancelAnimationFrame(musicFadeFrame);
  const start = backgroundMusic.volume;
  const startedAt = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    backgroundMusic.volume = start + (target - start) * progress;
    if (progress < 1) musicFadeFrame = requestAnimationFrame(step);
  };
  musicFadeFrame = requestAnimationFrame(step);
}

async function startBackgroundMusic() {
  musicWanted = true;
  backgroundMusic.volume = 0;
  try {
    await backgroundMusic.play();
    fadeMusicVolume(0.32);
    setMusicUI(true);
  } catch {
    setMusicUI(false);
  }
}

function stopBackgroundMusic() {
  musicWanted = false;
  fadeMusicVolume(0, 320);
  setTimeout(() => {
    if (!musicWanted) backgroundMusic.pause();
  }, 340);
  setMusicUI(false);
}

const glowTexture = createGlowTexture();
const butterflyTexture = createButterflyTexture();
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(THEMES[currentTheme].fog, 0.027);

const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 80);
camera.position.set(0, 4.55, 12.6);
camera.lookAt(0, 2.15, 0);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;

const clock = new THREE.Clock();
const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
const backgroundGroup = new THREE.Group();
const bokehGroup = new THREE.Group();
const cakeGroup = new THREE.Group();
const cakeGlowFlames = [];
scene.add(backgroundGroup, bokehGroup, cakeGroup);

const backgroundStars = createBackgroundStars(2600, 30);
backgroundGroup.add(backgroundStars);
const backgroundDust = createBackgroundStars(900, 13, 0.025);
backgroundGroup.add(backgroundDust);

const bokehLights = createBokeh();
bokehGroup.add(bokehLights);

const cake = createParticleCake();
const cakeHalos = createCakeHalos();
cakeGroup.add(cake.points);
cakeHalos.forEach((halo) => cakeGroup.add(halo));
cake.points.material.opacity = 0;

const butterflies = createButterflies();
butterflies.forEach((butterfly) => cakeGroup.add(butterfly.sprite));

const fireworks = [];
const clockStart = clock.getElapsedTime();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function createGlowTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.2, "rgba(255,255,255,.98)");
  gradient.addColorStop(0.38, "rgba(255,255,255,.72)");
  gradient.addColorStop(0.66, "rgba(255,255,255,.2)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createButterflyTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.translate(256, 256);
  ctx.shadowBlur = 34;
  ctx.shadowColor = "rgba(255,230,210,.9)";
  const gradient = ctx.createRadialGradient(0, 0, 5, 0, 0, 210);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.45, "rgba(255,238,229,.9)");
  gradient.addColorStop(1, "rgba(255,160,205,0)");
  ctx.fillStyle = gradient;
  ctx.strokeStyle = "rgba(255,255,255,.74)";
  ctx.lineWidth = 4;

  const wing = (side) => {
    ctx.save();
    ctx.scale(side, 1);
    ctx.beginPath();
    ctx.moveTo(6, -5);
    ctx.bezierCurveTo(40, -175, 198, -194, 196, -72);
    ctx.bezierCurveTo(196, 5, 98, 23, 16, 10);
    ctx.bezierCurveTo(77, 51, 150, 116, 87, 161);
    ctx.bezierCurveTo(38, 190, 13, 88, 8, 23);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  wing(-1);
  wing(1);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(255,255,255,.95)";
  ctx.beginPath();
  ctx.ellipse(0, 9, 7, 75, 0, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBackgroundStars(count, radius, size = 0.048) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const r = radius * (0.38 + Math.random() * 0.62);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    positions[i * 3 + 1] = Math.cos(phi) * r + 2;
    positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r - 5;
    const brightness = 0.45 + Math.random() * 0.55;
    colors[i * 3] = brightness;
    colors[i * 3 + 1] = brightness * (0.88 + Math.random() * 0.12);
    colors[i * 3 + 2] = brightness;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size,
    map: glowTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(geometry, material);
}

function createBokeh() {
  const group = new THREE.Group();
  for (let i = 0; i < 18; i += 1) {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color().setHSL(0.94 + Math.random() * 0.08, 0.28, 0.72),
      transparent: true,
      opacity: 0.05 + Math.random() * 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set((Math.random() - 0.5) * 22, Math.random() * 12 - 1, -6 - Math.random() * 12);
    const scale = 0.25 + Math.random() * 1.3;
    sprite.scale.set(scale, scale, 1);
    sprite.userData.phase = Math.random() * Math.PI * 2;
    sprite.userData.baseY = sprite.position.y;
    group.add(sprite);
  }
  return group;
}

function createParticleCake() {
  const base = [];
  const scatter = [];
  const roles = [];
  const phases = [];
  const rates = [];

  const rolePick = (goldChance = 0.04, primaryChance = 0.28) => {
    const roll = Math.random();
    if (roll < goldChance) return "gold";
    if (roll < goldChance + primaryChance) return "primary";
    if (roll < goldChance + primaryChance + 0.16) return "soft";
    return "accent";
  };

  const add = (x, y, z, role) => {
    base.push(x, y, z);
    const theta = Math.random() * Math.PI * 2;
    const radius = 2.8 + Math.pow(Math.random(), 0.58) * 8.8;
    scatter.push(
      Math.cos(theta) * radius + (Math.random() - 0.5) * 1.8,
      Math.random() * 8.3 - 1.5,
      Math.sin(theta) * radius * 0.52 + (Math.random() - 0.5) * 4,
    );
    roles.push(role);
    phases.push(Math.random() * Math.PI * 2);
    rates.push(0.5 + Math.random() * 1.7);
  };

  const rings = [
    { y: 0.45, r: 2.25, h: 1.03, side: 2600, top: 1250, ruffle: 620 },
    { y: 1.68, r: 1.68, h: 0.93, side: 2050, top: 950, ruffle: 530 },
    { y: 2.78, r: 1.15, h: 0.82, side: 1650, top: 720, ruffle: 430 },
  ];

  const densityScale = innerWidth < 640 ? 0.62 : innerWidth < 1024 ? 0.82 : 1;

  rings.forEach((ring, layerIndex) => {
    const sideCount = Math.round(ring.side * densityScale);
    for (let i = 0; i < sideCount; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const y = ring.y + Math.random() * ring.h;
      const band = Math.sin(theta * 12 + y * 8 + layerIndex) * 0.026;
      const r = ring.r + band + (Math.random() - 0.5) * 0.035;
      add(Math.cos(theta) * r, y, Math.sin(theta) * r, rolePick(layerIndex === 0 ? 0.018 : 0.035, 0.25));
    }

    const topCount = Math.round(ring.top * densityScale);
    for (let i = 0; i < topCount; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * ring.r * 0.98;
      const ripple = Math.sin(theta * 8) * 0.022 + Math.cos(r * 8) * 0.016;
      add(Math.cos(theta) * r, ring.y + ring.h + ripple, Math.sin(theta) * r, rolePick(0.035, 0.2));
    }

    const ruffleCount = Math.round(ring.ruffle * densityScale);
    for (let i = 0; i < ruffleCount; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const ruffle = 0.04 + Math.pow(Math.sin(theta * 12), 2) * 0.065;
      const r = ring.r + ruffle + (Math.random() - 0.5) * 0.02;
      add(
        Math.cos(theta) * r,
        ring.y + ring.h - 0.018 + Math.sin(theta * 12) * 0.018,
        Math.sin(theta) * r,
        rolePick(0.08, 0.22),
      );
    }

    const rimCount = Math.round(440 * densityScale);
    for (let i = 0; i < rimCount; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const r = ring.r + (Math.random() - 0.5) * 0.065;
      add(Math.cos(theta) * r, ring.y + 0.018, Math.sin(theta) * r, rolePick(0.12, 0.35));
    }
  });

  for (let i = 0; i < Math.round(420 * densityScale); i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const r = 1.5 + Math.random() * 0.11;
    add(
      Math.cos(theta) * r,
      3.69 + Math.sin(theta * 5) * 0.02,
      Math.sin(theta) * r,
      rolePick(0.24, 0.3),
    );
  }

  for (let i = 0; i < Math.round(320 * densityScale); i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 1.38;
    add(
      Math.cos(theta) * r,
      3.72 + Math.sin(theta * 7) * 0.018,
      Math.sin(theta) * r,
      rolePick(0.22, 0.22),
    );
  }

  const candleCount = innerWidth < 640 ? 5 : 8;
  for (let c = 0; c < candleCount; c += 1) {
    const angle = (c / candleCount) * Math.PI * 2 + 0.2;
    const cx = Math.cos(angle) * (0.55 + Math.random() * 0.19);
    const cz = Math.sin(angle) * (0.43 + Math.random() * 0.16);
    const candleHeight = 0.47 + Math.random() * 0.25;
    const rods = Math.round(60 * densityScale);
    for (let i = 0; i < rods; i += 1) {
      const y = 3.79 + Math.random() * candleHeight;
      const wobble = Math.sin(y * 25 + c) * 0.009;
      add(cx + wobble, y, cz + wobble, rolePick(0.1, 0.42));
    }

    const flames = Math.round(74 * densityScale);
    for (let i = 0; i < flames; i += 1) {
      const t = Math.random();
      const flameRadius = Math.sin(t * Math.PI) * 0.095;
      const theta = Math.random() * Math.PI * 2;
      add(
        cx + Math.cos(theta) * flameRadius,
        3.79 + candleHeight + t * 0.3,
        cz + Math.sin(theta) * flameRadius * 0.65,
        "gold",
      );
    }

    const glowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffd477,
      transparent: true,
      opacity: 0.31,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flameGlow = new THREE.Sprite(glowMaterial);
    flameGlow.position.set(cx, 3.79 + candleHeight + 0.16, cz);
    flameGlow.scale.set(0.5, 0.7, 1);
    flameGlow.userData.phase = Math.random() * Math.PI * 2;
    flameGlow.userData.baseScale = 0.5;
    cakeGlowFlames.push(flameGlow);
  }

  for (let i = 0; i < Math.round(520 * densityScale); i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const r = 2.38 + Math.random() * 0.86;
    const spark = Math.random();
    add(
      Math.cos(theta) * r,
      0.02 + Math.random() * 0.035,
      Math.sin(theta) * r * 0.62,
      spark < 0.16 ? "gold" : rolePick(0, 0.55),
    );
  }

  for (let i = 0; i < Math.round(440 * densityScale); i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const r = 1.25 + Math.random() * 0.14;
    add(
      Math.cos(theta) * r,
      4.32 + Math.sin(theta * 8) * 0.055 + Math.random() * 0.2,
      Math.sin(theta) * r,
      rolePick(0.2, 0.36),
    );
  }

  const basePositions = new Float32Array(base);
  const scatterPositions = new Float32Array(scatter);
  const colors = new Float32Array(roles.length * 3);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(basePositions), 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: innerWidth < 640 ? 0.088 : 0.072,
    map: glowTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
    alphaTest: 0.02,
  });
  const points = new THREE.Points(geometry, material);

  return {
    points,
    basePositions,
    scatterPositions,
    roles,
    phases: new Float32Array(phases),
    rates: new Float32Array(rates),
  };
}

function createCakeHalos() {
  return [
    { y: 0.96, scale: 4.9, opacity: 0.2 },
    { y: 2.02, scale: 3.9, opacity: 0.17 },
    { y: 3.03, scale: 3.05, opacity: 0.16 },
    { y: 4.08, scale: 2.25, opacity: 0.2 },
  ].map((item) => {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      color: THEMES[currentTheme].primary,
      transparent: true,
      opacity: item.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(0, item.y, -0.25);
    sprite.scale.set(item.scale, item.scale * 0.62, 1);
    sprite.userData.baseOpacity = item.opacity;
    return sprite;
  });
}

function createButterflies() {
  return [
    { x: -2.7, y: 2.3, phase: 0.2, scale: 0.78, speed: 0.65 },
    { x: 2.46, y: 2.94, phase: 1.8, scale: 0.62, speed: 0.82 },
    { x: 1.82, y: 1.72, phase: 3.4, scale: 0.48, speed: 0.7 },
  ].map((item, index) => {
    const material = new THREE.SpriteMaterial({
      map: butterflyTexture,
      color: index === 0 ? 0xfff2e3 : 0xffdfa4,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(item.x, item.y, 0.38);
    sprite.scale.set(item.scale, item.scale, 1);
    sprite.userData = item;
    return { sprite, ...item };
  });
}

function refreshParticleColors() {
  const theme = THEMES[currentTheme];
  const roleColors = {
    primary: new THREE.Color(theme.primary),
    soft: new THREE.Color(theme.soft),
    accent: new THREE.Color(theme.accent),
    gold: new THREE.Color(theme.gold),
  };
  const colorAttr = cake.points.geometry.getAttribute("color");
  for (let i = 0; i < cake.roles.length; i += 1) {
    const color = roleColors[cake.roles[i]] || roleColors.accent;
    const brightness = 0.84 + ((i * 37) % 29) / 100;
    colorAttr.setXYZ(
      i,
      Math.min(1, color.r * brightness),
      Math.min(1, color.g * brightness),
      Math.min(1, color.b * brightness),
    );
  }
  colorAttr.needsUpdate = true;
  cake.points.material.opacity = Math.max(cake.points.material.opacity, experienceStarted ? 1 : 0);
  cakeHalos.forEach((halo) => halo.material.color.setHex(theme.primary));
  scene.fog.color.setHex(theme.fog);
}

function applyTheme(themeName, notify = false) {
  currentTheme = THEMES[themeName] ? themeName : "rose";
  settings.theme = currentTheme;
  document.body.dataset.theme = currentTheme;
  $$(".swatch").forEach((swatch) => {
    swatch.classList.toggle("active", swatch.dataset.themeChoice === currentTheme);
  });
  refreshParticleColors();
  persistSettings();
  if (notify) showToast("主题已切换");
}

function setStageVisibility() {
  intro.classList.toggle("is-hidden", experienceStarted);
  const cakeVisible = experienceStarted && sceneStage === "cake";
  cakeStage.classList.toggle("is-visible", cakeVisible);
  cakeStage.setAttribute("aria-hidden", String(!cakeVisible));
  photoWall.classList.toggle("is-visible", sceneStage === "photos");
  photoWall.setAttribute("aria-hidden", String(sceneStage !== "photos"));
  ending.classList.toggle("is-visible", sceneStage === "ending");
  ending.setAttribute("aria-hidden", String(sceneStage !== "ending"));
  document.body.classList.toggle("is-ending", sceneStage === "ending");
  toggleLabel.textContent = sceneStage === "photos" ? "聚回蛋糕" : "撒成星海";
}

function startExperience({ replay = false } = {}) {
  clearReplayTimers();
  experienceStarted = true;
  sceneStage = "cake";
  explodeTarget = 0;
  cakeGroup.scale.setScalar(replay ? 0.76 : 0.92);
  cake.points.material.opacity = 0;
  setStageVisibility();
  spawnFirework(-4.3, 6.2, THEMES[currentTheme].primary, 86);
  spawnFirework(4.1, 6.8, THEMES[currentTheme].soft, 74);
  if (replay) showToast("星河正在重新点亮");
}

function enterPhotoWall() {
  if (!experienceStarted) startExperience();
  sceneStage = "photos";
  explodeTarget = 1;
  setStageVisibility();
  spawnFirework(-5.7, 5.7, THEMES[currentTheme].primary, 92);
  spawnFirework(4.8, 5.1, THEMES[currentTheme].gold, 74);
  spawnFirework(0.2, 7.8, THEMES[currentTheme].soft, 62);
}

function leavePhotoWall() {
  sceneStage = "cake";
  explodeTarget = 0;
  closePhotoFocus();
  $$(".photo-card.is-flipped").forEach((card) => card.classList.remove("is-flipped"));
  setStageVisibility();
}

function buildCredits() {
  creditsTrack.replaceChildren();
  LETTER_LINES.forEach((line, index) => {
    const paragraph = document.createElement("p");
    paragraph.className = "credit-line";
    if (index < 3) paragraph.classList.add("is-opening");
    if (index >= LETTER_LINES.length - 2) paragraph.classList.add("is-closing");
    paragraph.textContent = line;
    creditsTrack.append(paragraph);
  });
}

function updateCreditsProgress() {
  if (!creditsAnimation || !creditsAnimation.effect) return;
  const timing = creditsAnimation.effect.getComputedTiming();
  if (!Number.isFinite(timing.duration) || timing.duration <= 0) return;
  const current = Number(creditsAnimation.currentTime || 0);
  endingProgress.style.width = `${Math.min(100, (current / timing.duration) * 100)}%`;
}

function startCreditsRoll() {
  creditsAnimation?.cancel();
  creditsFinished = false;
  ending.classList.remove("is-finished");
  endingCakeNoteText.textContent = "烛光与星星，都在你身边";
  canvas.style.cursor = "default";
  endingProgress.style.width = "0%";
  creditsPaused = false;
  creditsToggleButton.innerHTML = "<span>Ⅱ</span> 暂停";
  buildCredits();

  requestAnimationFrame(() => {
    const viewport = creditsTrack.parentElement.clientHeight;
    const totalHeight = creditsTrack.scrollHeight;
    const totalChars = LETTER_LINES.reduce((sum, line) => sum + line.length, 0);
    creditsDuration = Math.max(72000, Math.min(210000, totalChars * 64));
    const startY = Math.max(140, viewport * 0.74);
    const endY = -(totalHeight + 40);
    creditsAnimation = creditsTrack.animate(
      [
        { transform: `translate3d(0, ${startY}px, 0)` },
        { transform: `translate3d(0, ${endY}px, 0)` },
      ],
      { duration: creditsDuration, easing: "linear", fill: "forwards" },
    );
    creditsAnimation.onfinish = () => {
      creditsPaused = true;
      creditsFinished = true;
      ending.classList.add("is-finished");
      endingCakeNoteText.textContent = "点击蛋糕，返回图片海";
      canvas.style.cursor = "pointer";
      endingProgress.style.width = "100%";
      creditsToggleButton.innerHTML = "<span>↻</span> 重播";
    };
    const tick = () => {
      if (sceneStage !== "ending") return;
      updateCreditsProgress();
      if (creditsAnimation?.playState === "running") requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function toggleCreditsPlayback() {
  if (!creditsAnimation) return;
  if (creditsAnimation.playState === "finished") {
    startCreditsRoll();
    return;
  }
  creditsPaused = !creditsPaused;
  if (creditsPaused) creditsAnimation.pause();
  else creditsAnimation.play();
  creditsToggleButton.innerHTML = creditsPaused ? "<span>▶</span> 继续" : "<span>Ⅱ</span> 暂停";
  updateCreditsProgress();
}

function scrollCredits(event) {
  if (!creditsAnimation) return;
  event.preventDefault();
  const pixels =
    event.deltaY *
    (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? creditsMask.clientHeight : 1);
  const nextTime = Math.max(
    0,
    Math.min(creditsDuration, Number(creditsAnimation.currentTime || 0) + pixels * 32),
  );
  creditsAnimation.pause();
  creditsAnimation.currentTime = nextTime;
  creditsPaused = true;
  creditsToggleButton.innerHTML = "<span>▶</span> 继续";
  updateCreditsProgress();
}

function enterEnding() {
  closePhotoFocus();
  sceneStage = "ending";
  explodeTarget = 0;
  setStageVisibility();
  startCreditsRoll();
  spawnFirework(3.5, 6.6, THEMES[currentTheme].primary, 110);
  spawnFirework(6.1, 4.9, THEMES[currentTheme].gold, 80);
}

function leaveEnding() {
  creditsAnimation?.cancel();
  creditsAnimation = null;
  creditsFinished = false;
  ending.classList.remove("is-finished");
  endingCakeNoteText.textContent = "烛光与星星，都在你身边";
  canvas.style.cursor = "default";
  sceneStage = "photos";
  explodeTarget = 1;
  setStageVisibility();
  spawnFirework(-5.2, 5.8, THEMES[currentTheme].soft, 68);
}

function togglePhotoWall() {
  if (sceneStage === "photos") leavePhotoWall();
  else enterPhotoWall();
}

function clearReplayTimers() {
  replayTimers.forEach(clearTimeout);
  replayTimers = [];
}

function replaySequence() {
  clearReplayTimers();
  startExperience({ replay: true });
  replayTimers.push(
    setTimeout(() => {
      if (sceneStage === "cake") enterPhotoWall();
    }, reducedMotion ? 180 : 2300),
  );
}

function spawnFirework(x, y, color, count = 90) {
  if (reducedMotion) return;
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 0.65 + Math.random() * 1.35;
    velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
    velocities[i * 3 + 1] = Math.cos(phi) * speed;
    velocities[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed * 0.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    size: 0.052,
    map: glowTexture,
    color,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.position.set(x, y, -0.8);
  scene.add(points);
  fireworks.push({ points, velocities, age: 0, life: 2.2 });
}

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  month: "long",
  day: "numeric",
  weekday: "long",
});

function updateLiveClock() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  liveTimeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  dateLine.textContent = `此刻 · ${dateFormatter.format(now)}`;
}

function openSettings() {
  $("#recipientInput").value = settings.recipient;
  if (!settingsDialog.open) settingsDialog.showModal();
}

function saveSettingsFromForm() {
  const recipient = $("#recipientInput").value.trim() || defaultSettings().recipient;
  settings = {
    recipient: recipient.slice(0, 24),
    theme: currentTheme,
  };
  persistSettings();
  updateLiveClock();
  buildPhotoWall();
  showToast("祝福已保存到这个浏览器");
}

function resetSettings() {
  settings = defaultSettings();
  currentTheme = settings.theme;
  currentPhotos = [...DEFAULT_PHOTOS];
  persistSettings();
  localStorage.removeItem(PHOTO_STORAGE_KEY);
  applyTheme(settings.theme);
  openSettings();
  updateLiveClock();
  buildPhotoWall();
  showToast("已恢复示例内容");
}

async function importPhotos(fileList) {
  const files = [...fileList].filter((file) => file.type.startsWith("image/")).slice(0, 5);
  if (!files.length) {
    showToast("请选择图片文件");
    return;
  }
  const results = await Promise.all(files.map(compressPhoto));
  currentPhotos = [
    ...results,
    ...PHOTO_META.slice(results.length).map((_, index) => currentPhotos[index + results.length] || makePlaceholder(index)),
  ].slice(0, 5);
  const saved = persistPhotos();
  buildPhotoWall();
  showToast(
    saved
      ? `已加入 ${results.length} 张照片并保存在本浏览器`
      : `已加入 ${results.length} 张照片，图片较大，刷新后会重置`,
  );
  if (sceneStage !== "photos") {
    setTimeout(enterPhotoWall, 380);
  }
}

async function compressPhoto(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(async () => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    await image.decode();
    URL.revokeObjectURL(url);
    return image;
  });
  const maxEdge = 720;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const imageCanvas = document.createElement("canvas");
  imageCanvas.width = width;
  imageCanvas.height = height;
  const context = imageCanvas.getContext("2d");
  context.fillStyle = "#080609";
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  if (typeof bitmap.close === "function") bitmap.close();
  return imageCanvas.toDataURL("image/jpeg", 0.82);
}

function updateExperience(delta, elapsed) {
  if (sceneStage === "photos") layoutPhotoSphere(elapsed);
  pointer.x += (pointer.targetX - pointer.x) * 0.035;
  pointer.y += (pointer.targetY - pointer.y) * 0.035;
  camera.position.x += (pointer.x * 0.72 - camera.position.x) * 0.025;
  camera.position.y += (4.55 + pointer.y * 0.32 - camera.position.y) * 0.025;
  camera.lookAt(0, 2.1, 0);
  const cakeTargetX = sceneStage === "ending" ? (innerWidth < 920 ? 1.35 : 2.55) : 0;
  cakeGroup.position.x += (cakeTargetX - cakeGroup.position.x) * 0.035;

  backgroundGroup.rotation.y = elapsed * 0.004;
  backgroundGroup.rotation.z = Math.sin(elapsed * 0.07) * 0.015;
  backgroundDust.rotation.y = -elapsed * 0.009;

  bokehLights.children.forEach((sprite, index) => {
    sprite.position.y = sprite.userData.baseY + Math.sin(elapsed * 0.22 + sprite.userData.phase) * 0.4;
    const pulse = 1 + Math.sin(elapsed * 0.7 + sprite.userData.phase) * 0.08;
    sprite.scale.multiplyScalar(pulse > 0 ? 1 : 1);
    if (index % 3 === 0) sprite.material.opacity = 0.055 + Math.sin(elapsed * 0.45 + index) * 0.025;
  });

  const smoothing = 1 - Math.pow(0.0025, delta);
  explodeAmount += (explodeTarget - explodeAmount) * smoothing;
  const eased =
    explodeAmount < 0.5
      ? 2 * explodeAmount * explodeAmount
      : 1 - Math.pow(-2 * explodeAmount + 2, 2) / 2;
  const positionAttr = cake.points.geometry.getAttribute("position");

  for (let i = 0; i < cake.roles.length; i += 1) {
    const index = i * 3;
    const phase = cake.phases[i];
    const rate = cake.rates[i];
    const idle = (1 - eased) * 0.012;
    const x =
      cake.basePositions[index] * (1 - eased) +
      cake.scatterPositions[index] * eased +
      Math.sin(elapsed * rate + phase) * idle;
    const y =
      cake.basePositions[index + 1] * (1 - eased) +
      cake.scatterPositions[index + 1] * eased +
      Math.cos(elapsed * rate * 0.76 + phase) * idle;
    const z =
      cake.basePositions[index + 2] * (1 - eased) +
      cake.scatterPositions[index + 2] * eased +
      Math.sin(elapsed * rate * 0.64 + phase) * idle;
    positionAttr.setXYZ(i, x, y, z);
  }
  positionAttr.needsUpdate = true;

  const revealScale = 0.92 + Math.min(1, Math.max(0, elapsed - (experienceStarted ? 0.1 : -999))) * 0.08;
  cakeGroup.scale.lerp(new THREE.Vector3(revealScale, revealScale, revealScale), 0.035);
  if (experienceStarted) {
    cake.points.material.opacity = Math.min(1, cake.points.material.opacity + delta * 0.86);
  }
  cakeHalos.forEach((halo) => {
    halo.material.opacity = halo.userData.baseOpacity * cake.points.material.opacity * (1 - eased * 0.88);
  });
  cakeGroup.rotation.y += delta * (0.055 - eased * 0.035);
  cakeGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.012;

  cakeGlowFlames.forEach((flame) => {
    const flicker = 0.88 + Math.sin(elapsed * 8.4 + flame.userData.phase) * 0.08 + Math.random() * 0.06;
    flame.scale.set(flame.userData.baseScale * flicker, 0.7 * flicker, 1);
    flame.material.opacity = 0.24 + flicker * 0.1;
  });

  butterflies.forEach((butterfly) => {
    const { sprite, x, y, phase, scale, speed } = butterfly;
    sprite.position.x = x + Math.sin(elapsed * speed + phase) * 0.34;
    sprite.position.y = y + Math.cos(elapsed * speed * 1.18 + phase) * 0.2;
    sprite.position.z = 0.38 + Math.sin(elapsed * 0.9 + phase) * 0.15;
    const flutter = 0.88 + Math.abs(Math.sin(elapsed * 4.2 + phase)) * 0.2;
    sprite.scale.set(scale * flutter, scale, 1);
  });

  for (let f = fireworks.length - 1; f >= 0; f -= 1) {
    const burst = fireworks[f];
    burst.age += delta;
    const positions = burst.points.geometry.getAttribute("position");
    const gravity = burst.age * burst.age * 0.16;
    for (let i = 0; i < burst.velocities.length / 3; i += 1) {
      positions.setXYZ(
        i,
        burst.velocities[i * 3] * burst.age,
        burst.velocities[i * 3 + 1] * burst.age - gravity,
        burst.velocities[i * 3 + 2] * burst.age,
      );
    }
    positions.needsUpdate = true;
    burst.points.material.opacity = Math.max(0, 0.95 * (1 - burst.age / burst.life));
    if (burst.age >= burst.life) {
      scene.remove(burst.points);
      burst.points.geometry.dispose();
      burst.points.material.dispose();
      fireworks.splice(f, 1);
    }
  }

  if (sceneStage === "cake" && experienceStarted && !reducedMotion && elapsed - lastScatterAt > 4.8) {
    lastScatterAt = elapsed;
    if (Math.random() > 0.35) {
      const side = Math.random() > 0.5 ? 1 : -1;
      spawnFirework(side * (4.2 + Math.random() * 2), 5.7 + Math.random() * 1.9, THEMES[currentTheme].soft, 54);
    }
  }
}

function animate() {
  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime - clockStart;
  updateExperience(delta, elapsed);
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

function handleResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
}

$("#startButton").addEventListener("click", () => startExperience());
$("#scatterButton").addEventListener("click", enterPhotoWall);
$("#toggleButton").addEventListener("click", togglePhotoWall);
$("#replayButton").addEventListener("click", replaySequence);
$("#settingsButton").addEventListener("click", openSettings);
$("#focusCloseButton").addEventListener("click", closePhotoFocus);
filmStartButton.addEventListener("click", playFilmIntro);
skipIntroButton.addEventListener("click", finishFilmIntro);
introVideo.addEventListener("timeupdate", updateFilmProgress);
introVideo.addEventListener("ended", finishFilmIntro);
introVideo.addEventListener("playing", () => {
  videoPlayButton.hidden = true;
  markFilmPlaying();
});
introVideo.addEventListener("error", () => {
  filmStartButton.disabled = false;
  filmStartButton.querySelector("span").textContent = "重试";
  filmLoadStatus.hidden = false;
  filmLoadStatus.textContent = "片头载入失败，请检查网络后重试";
});
musicButton.addEventListener("click", () => {
  if (backgroundMusic.paused) startBackgroundMusic();
  else stopBackgroundMusic();
});
videoPlayButton.addEventListener("click", playFilmIntro);
backgroundMusic.addEventListener("play", () => setMusicUI(true));
backgroundMusic.addEventListener("pause", () => setMusicUI(false));

const unlockMusic = (event) => {
  if (event.target.closest?.("#musicButton")) return;
  if (!filmTransitionDone) return;
  if (musicWanted && backgroundMusic.paused) startBackgroundMusic();
};
window.addEventListener("pointerdown", unlockMusic, { capture: true });
window.addEventListener("keydown", unlockMusic, { capture: true });
backgroundMusic.addEventListener("play", () => {
  window.removeEventListener("pointerdown", unlockMusic, { capture: true });
  window.removeEventListener("keydown", unlockMusic, { capture: true });
});
$("#endingBackButton").addEventListener("click", leaveEnding);
$("#endingSkipButton").addEventListener("click", () => {
  creditsAnimation?.finish();
});
creditsToggleButton.addEventListener("click", toggleCreditsPlayback);
$(".ending-copy").addEventListener("click", (event) => {
  if (event.target.closest("button")) return;
  toggleCreditsPlayback();
});
$(".ending-copy").addEventListener("wheel", scrollCredits, { passive: false });
focusCard.addEventListener("click", togglePhotoFocus);
photoFocus.addEventListener("click", (event) => {
  if (event.target === photoFocus) closePhotoFocus();
});
$("#pureButton").addEventListener("click", (event) => {
  pureMode = !pureMode;
  document.body.classList.toggle("is-pure", pureMode);
  event.currentTarget.lastChild.textContent = pureMode ? " 退出纯净" : " 纯净";
});
$("#resetButton").addEventListener("click", resetSettings);

settingsForm.addEventListener("submit", (event) => {
  if (event.submitter?.value !== "default") return;
  event.preventDefault();
  saveSettingsFromForm();
  settingsDialog.close("saved");
});

settingsDialog.addEventListener("click", (event) => {
  if (event.target === settingsDialog) settingsDialog.close("cancel");
});

$$(".swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => applyTheme(swatch.dataset.themeChoice, true));
});

canvas.addEventListener(
  "pointerdown",
  (event) => {
    if (!experienceStarted || event.button !== 0) return;
    if (sceneStage === "ending") {
      if (creditsFinished) leaveEnding();
      return;
    }
    if (sceneStage !== "cake") return;
    enterPhotoWall();
  },
  { passive: true },
);

photoGrid.addEventListener("pointerdown", (event) => {
  orbitDrag.active = true;
  orbitDrag.pointerId = event.pointerId;
  orbitDrag.lastX = event.clientX;
  orbitDrag.lastY = event.clientY;
  orbitDrag.distance = 0;
  orbitDrag.pressedItem = sphereItems[Number(event.target.closest(".orbit-photo")?.dataset.index)];
  photoGrid.classList.add("is-dragging");
  photoGrid.setPointerCapture?.(event.pointerId);
});

photoGrid.addEventListener("pointermove", (event) => {
  if (!orbitDrag.active || event.pointerId !== orbitDrag.pointerId) return;
  const dx = event.clientX - orbitDrag.lastX;
  const dy = event.clientY - orbitDrag.lastY;
  orbitDrag.distance += Math.abs(dx) + Math.abs(dy);
  orbitDrag.lastX = event.clientX;
  orbitDrag.lastY = event.clientY;
  orbitYaw -= dx * 0.0068;
  orbitPitch -= dy * 0.005;
  orbitYaw %= Math.PI * 2;
  orbitPitch %= Math.PI * 2;
  layoutPhotoSphere(clock.elapsedTime - clockStart);
  event.preventDefault();
});

function endOrbitDrag(event) {
  if (!orbitDrag.active || event.pointerId !== orbitDrag.pointerId) return;
  orbitDrag.active = false;
  const wasDragged = orbitDrag.distance > 6;
  photoGrid.classList.remove("is-dragging");
  photoGrid.releasePointerCapture?.(event.pointerId);
  if (!wasDragged && orbitDrag.pressedItem) {
    const { photo, index } = orbitDrag.pressedItem;
    openPhotoFocus(photo, index);
  }
  orbitDrag.pressedItem = null;
}

photoGrid.addEventListener("pointerup", endOrbitDrag);
photoGrid.addEventListener("pointercancel", endOrbitDrag);

window.addEventListener("pointermove", (event) => {
  pointer.targetX = (event.clientX / innerWidth - 0.5) * 2;
  pointer.targetY = (event.clientY / innerHeight - 0.5) * 2;
});

window.addEventListener("resize", handleResize);
window.addEventListener("keydown", (event) => {
  if (settingsDialog.open) return;
  if (!filmTransitionDone) {
    if (event.code === "Space" || event.key === "Escape") {
      event.preventDefault();
      finishFilmIntro();
    }
    return;
  }
  if (sceneStage === "ending") {
    if (event.key === "Escape") leaveEnding();
    if (event.code === "Space") {
      event.preventDefault();
      toggleCreditsPlayback();
    }
    return;
  }
  if (photoFocus.classList.contains("is-visible")) {
    if (event.key === "Escape") closePhotoFocus();
    return;
  }
  if (event.code === "Space" && experienceStarted) {
    event.preventDefault();
    togglePhotoWall();
  }
  if (event.key.toLowerCase() === "p") {
    $("#pureButton").click();
  }
});

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  experienceStarted = false;
  sceneStage = "intro";
  explodeTarget = 0;
  cake.points.material.opacity = 0;
  setStageVisibility();
  updateLiveClock();
});

applyTheme(settings.theme);
buildPhotoWall();
updateLiveClock();
setInterval(updateLiveClock, 1000);
setStageVisibility();
introVideo.pause();
animate();
