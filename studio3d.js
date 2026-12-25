/* ==========================================================================
   L'ATELIER ROYAL 3D — True Three.js + @pixiv/three-vrm Real-Time 3D Studio
   - Loads real 3D rigged VRoid characters (AvatarSample_A & AvatarSample_B)
   - Luminance-preserving real-time 3D Hair, Iris, Skin & Couture retexturing
   - Real-time 3D UV Face Makeup (Lipstick, Ombre Eyeshadow, Blush, Freckles,
     Gold Leaf, Pearls, Stars) painted directly onto the 3D mesh Face texture
   - Sculpted 3D Royal Ballgown Overskirt, Cape, 3D Metallic Tiaras, Flower
     Crown, Pearl Halo, Floating 3D Glowing Sky Lantern & Highland Blue Wisps
   - Live 3D Poses (Humanoid Rig), 6 3D Facial Expressions, Auto Blink,
     Eye-Gaze Tracking & Real-Time SpringBone Hair Physics
   - Interactive 360° OrbitControls, Camera Presets, 3-Point 3D Lighting Rig,
     Fine-Art Film LUTs, Freehand Overlay Brush & High-Res Vogue PNG Export
   ========================================================================== */

const _setLoadMsg = (t, s, p) => {
  const te = document.getElementById('loading-title');
  const se = document.getElementById('loading-sub');
  const be = document.getElementById('loading-bar-fill');
  if (te && t) te.textContent = t;
  if (se && s) se.textContent = s;
  if (be && p !== undefined) be.style.width = p + '%';
};

_setLoadMsg('Đang nạp lõi đồ họa WebGL 3D...', 'Bước 1/3: Nạp Three.js & VRM...', 10);

let THREE, OrbitControls, GLTFLoader, VRMLoaderPlugin, VRMUtils;
try {
  THREE = await import('three');
  _setLoadMsg('Đang nạp lõi đồ họa WebGL 3D...', 'Bước 2/3: Nạp OrbitControls & GLTFLoader...', 24);
  ({ OrbitControls } = await import('three/addons/controls/OrbitControls.js'));
  ({ GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js'));
  _setLoadMsg('Đang nạp lõi đồ họa WebGL 3D...', 'Bước 3/3: Nạp bộ máy nhân vật 3D VRM...', 38);
  ({ VRMLoaderPlugin, VRMUtils } = await import('@pixiv/three-vrm'));
} catch (err) {
  _setLoadMsg('Lỗi nạp thư viện 3D', String(err && err.message ? err.message : err), 100);
  throw err;
}

/* ==========================================================================
   1. CATALOGS & PRESETS
   ========================================================================== */
const MODEL_URLS = {
  tocMay: [
    'https://cdn.jsdelivr.net/gh/madjin/vrm-samples@master/vroid/stable/AvatarSample_A.vrm',
    'https://raw.githubusercontent.com/madjin/vrm-samples/master/vroid/stable/AvatarSample_A.vrm'
  ],
  tocXu: [
    'https://cdn.jsdelivr.net/gh/madjin/vrm-samples@master/vroid/stable/AvatarSample_B.vrm',
    'https://raw.githubusercontent.com/madjin/vrm-samples/master/vroid/stable/AvatarSample_B.vrm'
  ]
};

const CATALOG = {
  LIPS: [
    { id: 'none', name: 'Môi Tự Nhiên', color: 'none' },
    { id: 'rose', name: 'Hồng Cánh Sen', color: '#E0487B' },
    { id: 'ruby', name: 'Đỏ Nhung Hoàng Gia', color: '#C01636' },
    { id: 'peach', name: 'Cam Đào Sữa', color: '#E86E5C' },
    { id: 'berry', name: 'Rượu Vang Berry', color: '#8F194B' },
    { id: 'coral', name: 'San Hô Ánh Nắng', color: '#F05A66' },
    { id: 'terracotta', name: 'Cam Đất Nghệ Thuật', color: '#C2513C' },
    { id: 'plum', name: 'Mận Chín Couture', color: '#7D225E' },
    { id: 'cherry', name: 'Anh Đào Mọng', color: '#D62052' },
    { id: 'nude', name: 'Hồng Đất Nhẹ', color: '#CC7D84' }
  ],
  EYESHADOWS: [
    { id: 'none', name: 'Không Đánh', color: 'none', shimmer: null },
    { id: 'lantern', name: 'Hoàng Hôn Đèn Lồng', color: '#8A3FA0', shimmer: '#FBD38D' },
    { id: 'highland', name: 'Ngọc Cao Nguyên', color: '#147A68', shimmer: '#F5D06B' },
    { id: 'rose', name: 'Cánh Hồng Nhung', color: '#C04474', shimmer: '#FBCFE8' },
    { id: 'gold', name: 'Vàng Đồng Cổ Điển', color: '#B37322', shimmer: '#FEF08A' },
    { id: 'smoky', name: 'Khói Tím Editorial', color: '#392B58', shimmer: '#D8B4FE' },
    { id: 'peach', name: 'Đào Sương Mai', color: '#D96B56', shimmer: '#FED7AA' },
    { id: 'celestial', name: 'Ngân Hà Xanh Đêm', color: '#2B4CB8', shimmer: '#BAE6FD' }
  ],
  BLUSHES: [
    { id: 'none', name: 'Không Đánh', color: 'none' },
    { id: 'petal', name: 'Hồng Phấn Sương', color: '#EE6D90' },
    { id: 'apricot', name: 'Cam Mơ Cao Nguyên', color: '#F08365' },
    { id: 'berry', name: 'Hồng Rượu Vang', color: '#CE3E6C' },
    { id: 'rosewood', name: 'Hồng Đất Sang Trọng', color: '#C75E72' },
    { id: 'lilac', name: 'Phấn Oải Hương', color: '#B87AE0' }
  ],
  EYE_COLORS: [
    { id: 'emerald', name: 'Lục Bảo Tóc Mây', hex: '#1CA672' },
    { id: 'sapphire', name: 'Lam Ngọc Tóc Xù', hex: '#2878E8' },
    { id: 'amethyst', name: 'Thạch Anh Tím', hex: '#9054F2' },
    { id: 'amber', name: 'Hổ Phách Hoàng Kim', hex: '#D9861C' },
    { id: 'glacier', name: 'Xanh Băng Pha Lê', hex: '#22B8CF' },
    { id: 'rose', name: 'Hồng Ngọc', hex: '#D94C8A' },
    { id: 'hazel', name: 'Nâu Hạt Dẻ', hex: '#8F603B' },
    { id: 'orig', name: 'Màu Gốc 3D', hex: null }
  ],
  SKIN_TONES: [
    { id: 'orig', name: 'Sứ Sáng Gốc', hex: '#FFFFFF' },
    { id: 'rosy', name: 'Trắng Hồng', hex: '#FFEBE8' },
    { id: 'warm', name: 'Ngà Ấm Áp', hex: '#FBE3CE' },
    { id: 'honey', name: 'Mật Ong Nắng', hex: '#EAC1A0' },
    { id: 'bronze', name: 'Đồng Nhung', hex: '#CC9874' }
  ],
  HAIR_COLORS: [
    { id: 'sunlit', name: 'Vàng Nắng Tóc Mây', hex: '#F6C64C', rim: '#FFF3B0' },
    { id: 'copper', name: 'Đỏ Cam Tóc Xù', hex: '#DB4B18', rim: '#FF9E66' },
    { id: 'rosegold', name: 'Vàng Hồng Couture', hex: '#E88EAE', rim: '#FFE0EC' },
    { id: 'platinum', name: 'Bạch Kim Ánh Trăng', hex: '#E4E8F5', rim: '#FFFFFF' },
    { id: 'lavender', name: 'Tím Oải Hương', hex: '#A482EB', rim: '#EDE3FF' },
    { id: 'chestnut', name: 'Nâu Hạt Dẻ', hex: '#7A472B', rim: '#C99874' },
    { id: 'burgundy', name: 'Đỏ Rượu Burgundy', hex: '#962246', rim: '#F29BB5' },
    { id: 'emerald', name: 'Xanh Rừng Cổ Tích', hex: '#248F7E', rim: '#9DF2E0' },
    { id: 'midnight', name: 'Đen Huyền Ánh Lam', hex: '#282A42', rim: '#8C92BD' },
    { id: 'orig', name: 'Màu Tóc Gốc', hex: null, rim: '#FFF5E0' }
  ],
  DRESSES: [
    { id: 'lantern-lilac', name: 'Váy Oải Hương Tóc Mây', sub: 'Lụa tím thêu vàng hoàng gia', main: '#9656C4', deep: '#4C2075', trim: '#F4CE74', metal: 0.25, rough: 0.42 },
    { id: 'highland-emerald', name: 'Nhung Ngọc Bích Tóc Xù', sub: 'Nhung cao nguyên viền chỉ vàng', main: '#0F6B60', deep: '#052E2A', trim: '#E5B24C', metal: 0.18, rough: 0.62 },
    { id: 'starlight-navy', name: 'Váy Đêm Ngân Hà', sub: 'Xanh thẫm ánh sao lấp lánh', main: '#242E78', deep: '#0D1138', trim: '#F8DF8C', metal: 0.35, rough: 0.35 },
    { id: 'ivory-pearl', name: 'Lụa Ngọc Trai Hoàng Kim', sub: 'Haute Couture ngà vàng quý phái', main: '#E8D8BE', deep: '#9C8360', trim: '#DBA744', metal: 0.3, rough: 0.32 },
    { id: 'crimson-queen', name: 'Nhung Đỏ Nữ Hoàng', sub: 'Đỏ ruby sâu lộng lẫy vũ hội', main: '#A61931', deep: '#4C0714', trim: '#F5CB72', metal: 0.2, rough: 0.55 },
    { id: 'rococo-rose', name: 'Váy Hồng Phấn Rococo', sub: 'Cánh hoa hồng lụa mềm mại', main: '#DE749E', deep: '#822C52', trim: '#FBE4B4', metal: 0.22, rough: 0.38 },
    { id: 'aurora-ice', name: 'Váy Băng Pha Lê', sub: 'Xanh băng lấp lánh trong suốt', main: '#38A2DB', deep: '#0E4870', trim: '#E8F7FF', metal: 0.45, rough: 0.24 },
    { id: 'modern-vroid', name: 'Trang Phục Gốc 3D', sub: 'Tắt váy dạ hội ngoài', main: null, deep: null, trim: '#DFC08A', metal: 0.1, rough: 0.5 }
  ],
  HEADPIECES: [
    { id: 'sun-tiara', name: 'Vương Miện Vàng Tóc Mây', sub: 'Vàng 3D đính hồng ngọc' },
    { id: 'flower-crown', name: 'Vòng Hoa Dại Tết Tóc', sub: 'Hoa cúc & oải hương 3D' },
    { id: 'emerald-crown', name: 'Vương Miện Ngọc Lục Bảo', sub: 'Phong cách Cao Nguyên' },
    { id: 'pearl-halo', name: 'Hào Quang Ngọc Trai', sub: 'Editorial Haute Couture' },
    { id: 'crystal-tiara', name: 'Vương Miện Kim Cương', sub: 'Bạc ánh băng sắc sảo' },
    { id: 'none', name: 'Không Đội Vương Miện', sub: 'Để mái tóc tự nhiên' }
  ],
  PROPS: [
    { id: 'lantern', name: 'Đèn Lồng Bay Phát Sáng 3D', sub: 'Chiếu ánh vàng thật lên da 3D' },
    { id: 'wisps', name: 'Đom Đóm Xanh Cao Nguyên', sub: 'Ánh sáng lam ma thuật bay quanh' },
    { id: 'butterflies', name: 'Đàn Bướm Ánh Kim 3D', sub: 'Bay vòng quanh công chúa' },
    { id: 'orb', name: 'Cầu Pha Lê Ánh Trăng', sub: 'Phản chiếu ánh sáng phép màu' },
    { id: 'none', name: 'Không Có Vật Phẩm', sub: 'Sân khấu tinh gọn' }
  ],
  EXPRESSIONS: [
    { id: 'gentle', name: 'Dịu Dàng' },
    { id: 'happy', name: 'Cười Tỏa Nắng' },
    { id: 'wink', name: 'Nháy Mắt Tinh Nghịch' },
    { id: 'relaxed', name: 'Mơ Màng Thơ Mộng' },
    { id: 'surprised', name: 'Ngạc Nhiên Dễ Thương' },
    { id: 'editorial', name: 'Kiêu Sa Tạp Chí' }
  ],
  POSES: [
    { id: 'royal', name: 'Dáng Hoàng Gia Thanh Lịch' },
    { id: 'heart', name: 'Nàng Thơ Đặt Tay Lên Tim' },
    { id: 'runway', name: 'Tạo Dáng Sàn Diễn Vogue' },
    { id: 'greeting', name: 'Chào Đêm Vũ Hội' },
    { id: 'confident', name: 'Kiêu Hãnh Cao Nguyên' }
  ],
  SCENES: [
    { id: 'lantern-dusk', name: 'Đêm Hội Đèn Lồng Bay', top: '#130A2B', bot: '#4A2158', fog: '#2A1442', pType: 'lantern' },
    { id: 'highland-mist', name: 'Rừng Cao Nguyên Huyền Bí', top: '#061B21', bot: '#124646', fog: '#0D2F33', pType: 'wisp' },
    { id: 'golden-tower', name: 'Tháp Nắng Hoàng Hôn', top: '#2E1638', bot: '#8A4848', fog: '#52283C', pType: 'dust' },
    { id: 'moonlit-ball', name: 'Đại Sảnh Trăng Bạc', top: '#070E26', bot: '#1D3363', fog: '#101F42', pType: 'star' },
    { id: 'vogue-noir', name: 'Phòng Studio Vogue Noir', top: '#110E18', bot: '#291E30', fog: '#181320', pType: 'petal' }
  ],
  LUTS: [
    { id: 'cinema', name: 'Điện Ảnh 3D Gốc', filter: '' },
    { id: 'golden', name: 'Hoàng Hôn Tangled', filter: 'sepia(0.16) saturate(1.18) contrast(1.06)' },
    { id: 'oil', name: 'Sơn Dầu Phục Hưng', filter: 'contrast(1.18) saturate(1.08) sepia(0.22) brightness(0.96)' },
    { id: 'portra', name: 'Phim Kodak Portra', filter: 'contrast(1.04) saturate(0.92) brightness(1.04) sepia(0.08)' },
    { id: 'moon', name: 'Ánh Trăng Lạnh', filter: 'hue-rotate(-14deg) saturate(0.92) contrast(1.12)' },
    { id: 'pastel', name: 'Mơ Màng Pastel', filter: 'brightness(1.08) contrast(0.96) saturate(1.12)' },
    { id: 'noir', name: 'Bảo Tàng Trắng Đen', filter: 'grayscale(0.92) contrast(1.22)' }
  ],
  LIGHT_COLORS: [
    { id: 'warm', name: 'Nắng Vàng Mật', hex: '#FFE1A8' },
    { id: 'lantern', name: 'Đèn Lồng Cam', hex: '#FFB366' },
    { id: 'moon', name: 'Trăng Bạc Lam', hex: '#A5D8FF' },
    { id: 'rose', name: 'Hoàng Hôn Hồng', hex: '#FFC2D9' },
    { id: 'jade', name: 'Ngọc Rừng', hex: '#99F6E4' },
    { id: 'white', name: 'Studio Trắng', hex: '#FFFFFF' }
  ],
  CHALLENGES: [
    {
      id: 'lantern-night',
      title: 'Đề Bài 01: Đêm Hội Đèn Lồng',
      brief: 'Dùng Công Chúa Tóc Mây (hoặc Tóc Xù), chọn váy Oải Hương/Hoàng Kim, thả Đèn Lồng Bay 3D, ánh sáng vàng ấm và trang điểm Hoàng Hôn Đèn Lồng!',
      wantScene: ['lantern-dusk', 'golden-tower'],
      wantProp: ['lantern', 'butterflies'],
      wantShadow: ['lantern', 'gold', 'rose']
    },
    {
      id: 'highland-queen',
      title: 'Đề Bài 02: Nữ Hoàng Cao Nguyên',
      brief: 'Mái tóc đỏ cam hoặc xoăn bồng, váy Nhung Ngọc Bích, Vương Miện Lục Bảo, bối cảnh Rừng Cao Nguyên cùng Đom Đóm Xanh 3D!',
      wantScene: ['highland-mist', 'moonlit-ball'],
      wantProp: ['wisps', 'orb'],
      wantShadow: ['highland', 'smoky', 'celestial']
    },
    {
      id: 'vogue-cover',
      title: 'Đề Bài 03: Bìa Tạp Chí Mỹ Thuật Vogue',
      brief: 'Góc máy bán thân hoặc nghiêng điện ảnh, biểu cảm Kiêu Sa, trang điểm đậm nghệ thuật kết hợp Dát Vàng Lá / Ngọc Trai và bộ lọc màu phim!',
      wantScene: ['vogue-noir', 'moonlit-ball', 'golden-tower'],
      wantProp: ['orb', 'butterflies', 'none'],
      wantShadow: ['smoky', 'gold', 'celestial', 'rose']
    }
  ]
};

const byId = (arr, id) => arr.find((x) => x.id === id) || arr[0];

const DEFAULTS = {
  tocMay: {
    name: 'Công Chúa Tóc Mây 3D',
    sub: 'Aurelia',
    lip: 'rose',
    lipGloss: true,
    eyeshadow: 'lantern',
    blush: 'petal',
    faceArt: 'stars',
    eye: 'emerald',
    skin: 'rosy',
    hairColor: 'sunlit',
    hairFlowers: true,
    extraCurls: false,
    dress: 'lantern-lilac',
    cape: true,
    headpiece: 'sun-tiara',
    prop: 'lantern',
    expression: 'gentle',
    pose: 'heart',
    scene: 'lantern-dusk'
  },
  tocXu: {
    name: 'Công Chúa Tóc Xù 3D',
    sub: 'Rowena',
    lip: 'peach',
    lipGloss: false,
    eyeshadow: 'highland',
    blush: 'apricot',
    faceArt: 'freckles',
    eye: 'sapphire',
    skin: 'orig',
    hairColor: 'copper',
    hairFlowers: false,
    extraCurls: false,
    dress: 'highland-emerald',
    cape: true,
    headpiece: 'emerald-crown',
    prop: 'wisps',
    expression: 'editorial',
    pose: 'confident',
    scene: 'highland-mist'
  }
};

const state = {
  muse: 'tocMay',
  mode: 'makeup',
  cam: 'full',
  turntable: false,
  exportStyle: 'vogue',
  activeChallenge: 'lantern-night',
  looks: {
    tocMay: { ...DEFAULTS.tocMay },
    tocXu: { ...DEFAULTS.tocXu }
  },
  lighting: {
    angle: 35,
    elevation: 28,
    intensity: 1.12,
    rimIntensity: 1.25,
    color: '#FFE1A8'
  },
  grading: {
    lut: 'cinema',
    contrast: 104,
    saturate: 108,
    grain: 5
  },
  brush: {
    tool: 'glitter',
    color: '#F7DFAC',
    size: 16
  }
};

const getLook = () => state.looks[state.muse];

/* ==========================================================================
   2. WEB AUDIO CHIMES
   ========================================================================== */
let soundOn = true;
let audioCtx = null;
function playChime(kind = 'tap') {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const notes = kind === 'shutter' ? [523, 784, 1046] : [587, 880];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, t + i * 0.05);
      g.gain.setValueAtTime(0.0001, t + i * 0.05);
      g.gain.exponentialRampToValueAtTime(0.038, t + i * 0.05 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.05 + 0.24);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t + i * 0.05);
      o.stop(t + i * 0.05 + 0.26);
    });
  } catch (_) {}
}

/* ==========================================================================
   3. THREE.JS SCENE, CAMERA, ORBIT CONTROLS & 3-POINT CINEMA LIGHTING
   ========================================================================== */
const mount = document.getElementById('webgl-mount');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2('#2A1442', 0.085);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.98;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(30, 3 / 4, 0.1, 40);
camera.position.set(0, 1.32, 2.35);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.14, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 0.52;
controls.maxDistance = 3.8;
controls.maxPolarAngle = Math.PI * 0.56;
controls.minPolarAngle = Math.PI * 0.18;
controls.update();

/* 3-Point Cinema Lighting Rig */
const hemiLight = new THREE.HemisphereLight('#FFF5F8', '#33204A', 0.68);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight('#FFE1A8', 1.12);
keyLight.position.set(1.6, 2.4, 2.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight('#F7C8FF', 1.25);
rimLight.position.set(-1.8, 2.2, -2.0);
scene.add(rimLight);

const fillLight = new THREE.PointLight('#E6B8FF', 0.35, 8);
fillLight.position.set(-1.5, 1.3, 1.4);
scene.add(fillLight);

/* Gradient Sky Dome */
const skyCanvas = document.createElement('canvas');
skyCanvas.width = 16;
skyCanvas.height = 256;
const skyTex = new THREE.CanvasTexture(skyCanvas);
skyTex.colorSpace = THREE.SRGBColorSpace;
const skyDome = new THREE.Mesh(
  new THREE.SphereGeometry(18, 24, 18),
  new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
);
scene.add(skyDome);

/* Royal Marble & Gold Pedestal */
const pedestalGroup = new THREE.Group();
const pedBase = new THREE.Mesh(
  new THREE.CylinderGeometry(0.76, 0.86, 0.12, 48),
  new THREE.MeshStandardMaterial({ color: '#1F182D', metalness: 0.35, roughness: 0.28 })
);
pedBase.position.y = -0.06;
pedBase.receiveShadow = true;
pedestalGroup.add(pedBase);

const pedRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.78, 0.016, 16, 64),
  new THREE.MeshStandardMaterial({ color: '#DFC08A', metalness: 0.9, roughness: 0.22 })
);
pedRing.rotation.x = Math.PI / 2;
pedRing.position.y = 0.005;
pedestalGroup.add(pedRing);
scene.add(pedestalGroup);

/* Floating 3D Atmospheric Particles (Sky Lanterns / Wisps / Stardust) */
const atmGroup = new THREE.Group();
scene.add(atmGroup);
const floatingItems = [];

function rebuildAtmosphere3D(pType) {
  while (atmGroup.children.length) atmGroup.remove(atmGroup.children[0]);
  floatingItems.length = 0;

  const count = 26;
  for (let i = 0; i < count; i++) {
    let mesh;
    if (pType === 'lantern') {
      const geo = new THREE.CylinderGeometry(0.045, 0.036, 0.095, 10);
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#FFE28A' : '#FFB94E', transparent: true, opacity: 0.88 });
      mesh = new THREE.Mesh(geo, mat);
    } else if (pType === 'wisp') {
      const geo = new THREE.SphereGeometry(0.032, 12, 12);
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#9EEBFF' : '#38BDF8', transparent: true, opacity: 0.85 });
      mesh = new THREE.Mesh(geo, mat);
    } else {
      const geo = new THREE.OctahedronGeometry(0.022, 0);
      const mat = new THREE.MeshBasicMaterial({
        color: pType === 'petal' ? '#F7A8C8' : '#FFF1B8',
        transparent: true,
        opacity: 0.8
      });
      mesh = new THREE.Mesh(geo, mat);
    }
    const radius = 1.1 + Math.random() * 3.8;
    const ang = Math.random() * Math.PI * 2;
    mesh.position.set(Math.cos(ang) * radius, 0.2 + Math.random() * 2.8, Math.sin(ang) * radius - 0.8);
    atmGroup.add(mesh);
    floatingItems.push({
      mesh,
      baseX: mesh.position.x,
      speed: 0.14 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function applySceneBackdrop(sceneId) {
  const s = byId(CATALOG.SCENES, sceneId);
  const ctx = skyCanvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, s.top);
  g.addColorStop(0.55, s.bot);
  g.addColorStop(1, '#090710');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  skyTex.needsUpdate = true;
  scene.fog.color.set(s.fog);
  rebuildAtmosphere3D(s.pType);
}

/* ==========================================================================
   4. PROCEDURAL 3D ROYAL ACCESSORIES (TIARAS, BALLGOWN, CURLS, PROPS)
   ========================================================================== */
function createBrocadeTexture(mainHex, deepHex, trimHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, mainHex);
  g.addColorStop(0.65, deepHex);
  g.addColorStop(1, mainHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical satin pleat highlights
  for (let i = 0; i < 16; i++) {
    const x = (i / 16) * 512;
    const fg = ctx.createLinearGradient(x, 0, x + 32, 0);
    fg.addColorStop(0, 'rgba(0,0,0,0.22)');
    fg.addColorStop(0.5, 'rgba(255,255,255,0.14)');
    fg.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = fg;
    ctx.fillRect(x, 0, 32, 512);
  }

  // Gold embroidered floral / royal brocade hem & waist trim
  ctx.strokeStyle = trimHex;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 28); ctx.lineTo(512, 28);
  ctx.moveTo(0, 470); ctx.lineTo(512, 470);
  ctx.stroke();

  ctx.lineWidth = 2.6;
  for (let i = 0; i < 8; i++) {
    const cx = i * 64 + 32;
    ctx.beginPath();
    ctx.arc(cx, 442, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, 412); ctx.lineTo(cx + 10, 428); ctx.lineTo(cx, 442); ctx.lineTo(cx - 10, 428);
    ctx.closePath();
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function build3DTiara(type) {
  const g = new THREE.Group();
  if (type === 'none') return g;

  const goldMat = new THREE.MeshStandardMaterial({ color: '#F5CB69', metalness: 0.92, roughness: 0.16 });
  const silverMat = new THREE.MeshStandardMaterial({ color: '#E8F2FF', metalness: 0.95, roughness: 0.12 });
  const gemRuby = new THREE.MeshStandardMaterial({ color: '#F43F5E', emissive: '#881337', emissiveIntensity: 0.45, metalness: 0.2, roughness: 0.1 });
  const gemEmerald = new THREE.MeshStandardMaterial({ color: '#10B981', emissive: '#064E3B', emissiveIntensity: 0.5, metalness: 0.2, roughness: 0.1 });
  const pearlMat = new THREE.MeshStandardMaterial({ color: '#FFFDF7', metalness: 0.25, roughness: 0.15 });

  if (type === 'flower-crown') {
    const vine = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.008, 10, 32),
      new THREE.MeshStandardMaterial({ color: '#1E6B42', roughness: 0.7 })
    );
    vine.rotation.x = Math.PI * 0.46;
    g.add(vine);
    const flowerCols = ['#F7A1C4', '#FFFFFF', '#D4B2FF', '#FDE08A', '#FCA5A5'];
    for (let i = 0; i < 11; i++) {
      const ang = -Math.PI * 0.82 + (i / 10) * Math.PI * 0.64 + Math.PI;
      const fl = new THREE.Group();
      const pMat = new THREE.MeshStandardMaterial({ color: flowerCols[i % flowerCols.length], roughness: 0.5 });
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), pMat);
        pet.position.set(Math.cos(pa) * 0.011, Math.sin(pa) * 0.011, 0);
        pet.scale.set(1, 1, 0.5);
        fl.add(pet);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), new THREE.MeshStandardMaterial({ color: '#F59E0B', emissive: '#B45309', emissiveIntensity: 0.3 }));
      fl.add(center);
      fl.position.set(Math.cos(ang) * 0.118, 0.012, Math.sin(ang) * 0.118);
      fl.lookAt(fl.position.x * 2, fl.position.y + 0.05, fl.position.z * 2);
      g.add(fl);
    }
    g.position.set(0, 0.145, 0.018);
    return g;
  }

  if (type === 'pearl-halo') {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.005, 12, 48, Math.PI * 1.1), goldMat);
    arc.rotation.z = -Math.PI * 0.05;
    arc.position.set(0, 0.09, -0.02);
    g.add(arc);
    for (let i = 0; i < 9; i++) {
      const a = (i / 8) * Math.PI;
      const p = new THREE.Mesh(new THREE.SphereGeometry(i === 4 ? 0.015 : 0.009, 12, 12), i % 2 === 0 ? pearlMat : goldMat);
      p.position.set(Math.cos(a) * 0.155, 0.09 + Math.sin(a) * 0.155, -0.02);
      g.add(p);
    }
    return g;
  }

  // Sun Tiara / Emerald Crown / Crystal Tiara
  const mat = type === 'crystal-tiara' ? silverMat : goldMat;
  const gemMat = type === 'emerald-crown' ? gemEmerald : type === 'crystal-tiara' ? pearlMat : gemRuby;

  const band = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.007, 12, 36, Math.PI * 1.15), mat);
  band.rotation.x = Math.PI * 0.45;
  band.rotation.z = -Math.PI * 0.075;
  g.add(band);

  // Sculpted royal spires
  const spires = [
    [0, 0.052, 0.105, 0.018, 0.072],
    [-0.042, 0.036, 0.095, 0.013, 0.048],
    [0.042, 0.036, 0.095, 0.013, 0.048],
    [-0.078, 0.022, 0.068, 0.01, 0.032],
    [0.078, 0.022, 0.068, 0.01, 0.032]
  ];
  spires.forEach(([x, y, z, r, h]) => {
    const s = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), mat);
    s.position.set(x, y, z);
    s.rotation.x = 0.22;
    g.add(s);
  });

  // Faceted center gemstone
  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 0), gemMat);
  centerGem.scale.set(0.85, 1.35, 0.6);
  centerGem.position.set(0, 0.046, 0.116);
  g.add(centerGem);

  g.position.set(0, 0.142, 0.012);
  return g;
}

function build3DExtraCurls(hairHex) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: hairHex || '#DB4B18',
    roughness: 0.42,
    metalness: 0.1
  });
  // Delicate sculpted helix ribbon curls flowing cleanly behind ears & shoulders
  const spirals = [
    [-0.125, -0.02, -0.06, -1], [0.125, -0.02, -0.06, 1],
    [-0.15, -0.08, -0.09, -1], [0.15, -0.08, -0.09, 1],
    [-0.10, -0.06, -0.12, -1], [0.10, -0.06, -0.12, 1],
    [0, -0.08, -0.135, 1]
  ];
  spirals.forEach(([bx, by, bz, dir]) => {
    const pts = [];
    for (let t = 0; t <= 24; t++) {
      const u = t / 24;
      const rad = 0.016 + u * 0.012;
      const ang = u * Math.PI * 5.2 * dir;
      pts.push(new THREE.Vector3(bx + Math.cos(ang) * rad, by - u * 0.28, bz + Math.sin(ang) * rad));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.012, 8, false), mat);
    g.add(tube);
  });
  return g;
}

function build3DHairFlowers() {
  const g = new THREE.Group();
  const cols = ['#F7A1C4', '#FFFFFF', '#D4B2FF', '#FDE08A'];
  const pts = [
    [-0.115, 0.06, 0.02], [0.115, 0.04, 0.01], [-0.125, -0.04, -0.01],
    [0.125, -0.08, -0.02], [-0.11, -0.16, -0.04], [0.105, -0.19, -0.04]
  ];
  pts.forEach(([x, y, z], i) => {
    const fl = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: cols[i % cols.length], emissive: cols[i % cols.length], emissiveIntensity: 0.18, roughness: 0.4 });
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      const pet = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), m);
      pet.position.set(Math.cos(a) * 0.01, Math.sin(a) * 0.01, 0);
      fl.add(pet);
    }
    fl.add(new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), new THREE.MeshBasicMaterial({ color: '#FEF08A' })));
    fl.position.set(x, y, z);
    g.add(fl);
  });
  return g;
}

function build3DBallgown(dressDef, capeOn) {
  const g = new THREE.Group();
  if (!dressDef.main) return g;

  const brocade = createBrocadeTexture(dressDef.main, dressDef.deep, dressDef.trim);
  const skirtMat = new THREE.MeshPhysicalMaterial({
    map: brocade,
    roughness: dressDef.rough,
    metalness: dressDef.metal,
    clearcoat: 0.22,
    clearcoatRoughness: 0.45,
    side: THREE.DoubleSide
  });

  // Sculpted pleated Royal Princess Ballgown Skirt sitting cleanly at natural waist
  const pts = [
    new THREE.Vector2(0.112, -0.01),
    new THREE.Vector2(0.145, -0.06),
    new THREE.Vector2(0.26, -0.24),
    new THREE.Vector2(0.41, -0.52),
    new THREE.Vector2(0.54, -0.80),
    new THREE.Vector2(0.60, -0.96)
  ];
  const skirtGeo = new THREE.LatheGeometry(pts, 48);
  // Subtle organic vertical drapery ripples
  const pos = skirtGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ang = Math.atan2(z, x);
    const flare = Math.max(0, (-y) / 0.96);
    const wave = 1 + Math.sin(ang * 10) * 0.045 * flare;
    pos.setX(i, x * wave);
    pos.setZ(i, z * wave);
  }
  skirtGeo.computeVertexNormals();

  const skirt = new THREE.Mesh(skirtGeo, skirtMat);
  skirt.castShadow = true;
  skirt.receiveShadow = true;
  g.add(skirt);

  // Royal Gold Jewel Belt at waist (facing +Z in hipAttach space)
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.128, 0.011, 12, 36),
    new THREE.MeshStandardMaterial({ color: dressDef.trim, metalness: 0.9, roughness: 0.18 })
  );
  belt.rotation.x = Math.PI / 2;
  belt.position.y = -0.01;
  g.add(belt);

  const clasp = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.02, 0),
    new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: dressDef.main, emissiveIntensity: 0.45, metalness: 0.3, roughness: 0.1 })
  );
  clasp.position.set(0, -0.01, 0.136);
  g.add(clasp);

  // Translucent Sheer Couture Cape flowing strictly BEHIND her back (-Z)!
  if (capeOn) {
    const capeGeo = new THREE.CylinderGeometry(0.15, 0.62, 1.24, 28, 1, true, Math.PI * 0.72, Math.PI * 0.56);
    const capeMat = new THREE.MeshPhysicalMaterial({
      color: dressDef.main,
      roughness: 0.28,
      metalness: 0.14,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide
    });
    const cape = new THREE.Mesh(capeGeo, capeMat);
    cape.position.set(0, -0.34, -0.08);
    g.add(cape);
  }

  return g;
}

/* Floating Interactive 3D Magic Prop (with REAL PointLight illuminating her 3D face!) */
const propRoot = new THREE.Group();
scene.add(propRoot);
let activePropAnim = null;

function rebuild3DProp(propId) {
  while (propRoot.children.length) propRoot.remove(propRoot.children[0]);
  activePropAnim = null;
  if (propId === 'none') return;

  if (propId === 'lantern') {
    const lantern = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.072, 0.185, 16),
      new THREE.MeshStandardMaterial({ color: '#FDE047', emissive: '#F59E0B', emissiveIntensity: 1.15, roughness: 0.4, transparent: true, opacity: 0.92 })
    );
    lantern.add(shell);
    const rimTop = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.006, 8, 24), new THREE.MeshStandardMaterial({ color: '#B45309', metalness: 0.8 }));
    rimTop.rotation.x = Math.PI / 2;
    rimTop.position.y = 0.092;
    lantern.add(rimTop);

    // REAL warm PointLight casting soft golden glow onto her 3D cheeks & hair!
    const pl = new THREE.PointLight('#FFBE55', 1.15, 3.6);
    lantern.add(pl);
    lantern.position.set(0.54, 1.38, 0.14);
    propRoot.add(lantern);
    activePropAnim = (t) => {
      lantern.position.y = 1.38 + Math.sin(t * 1.6) * 0.055;
      lantern.rotation.y = t * 0.5;
    };
  } else if (propId === 'wisps') {
    const wisps = [];
    const anchors = [
      [-0.56, 1.48, -0.22],
      [0.58, 1.34, -0.18],
      [-0.44, 0.98, -0.32],
      [0.48, 1.62, -0.38]
    ];
    anchors.forEach(([ax, ay, az], i) => {
      const w = new THREE.Group();
      w.add(new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), new THREE.MeshBasicMaterial({ color: '#E0FAFF' })));
      w.add(new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.32 })));
      if (i === 0) w.add(new THREE.PointLight('#56CCF2', 1.1, 3.2));
      w.position.set(ax, ay, az);
      propRoot.add(w);
      wisps.push({ w, ax, ay, az, i });
    });
    activePropAnim = (t) => {
      wisps.forEach(({ w, ax, ay, az, i }) => {
        w.position.set(ax + Math.sin(t * 0.9 + i) * 0.08, ay + Math.cos(t * 1.4 + i) * 0.09, az);
      });
    };
  } else if (propId === 'butterflies') {
    const bfs = [];
    const wingMat = new THREE.MeshStandardMaterial({ color: '#F7DFAC', emissive: '#D99B38', emissiveIntensity: 0.45, side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Group();
      const lw = new THREE.Mesh(new THREE.CircleGeometry(0.028, 6), wingMat);
      lw.position.x = -0.02;
      const rw = new THREE.Mesh(new THREE.CircleGeometry(0.028, 6), wingMat);
      rw.position.x = 0.02;
      b.add(lw, rw);
      propRoot.add(b);
      bfs.push({ b, lw, rw, idx: i });
    }
    activePropAnim = (t) => {
      bfs.forEach(({ b, lw, rw, idx }) => {
        const a = t * 0.65 + idx * 1.25;
        b.position.set(Math.cos(a) * 0.52, 1.32 + Math.sin(t * 2 + idx) * 0.14, Math.sin(a) * 0.45);
        b.rotation.y = -a;
        const flap = Math.sin(t * 14 + idx) * 0.7;
        lw.rotation.y = flap;
        rw.rotation.y = -flap;
      });
    };
  } else if (propId === 'orb') {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 28, 28),
      new THREE.MeshPhysicalMaterial({ color: '#E0F2FE', emissive: '#6366F1', emissiveIntensity: 0.4, metalness: 0.1, roughness: 0.05, transmission: 0.75 })
    );
    orb.add(new THREE.PointLight('#A5B4FC', 1.4, 3.2));
    orb.position.set(-0.46, 1.34, 0.34);
    propRoot.add(orb);
    activePropAnim = (t) => {
      orb.position.y = 1.34 + Math.sin(t * 1.8) * 0.05;
      orb.rotation.y = t * 0.8;
    };
  }
}

/* ==========================================================================
   5. VRM MODEL LOADER & REAL-TIME TEXTURE/MAKEUP/COUTURE ENGINE
   ========================================================================== */
const loader = new GLTFLoader();
loader.crossOrigin = 'anonymous';
loader.register((parser) => new VRMLoaderPlugin(parser));

const vrmCache = {};
let activeVrmRecord = null;
const loadingCurtain = document.getElementById('loading-curtain');
const loadingBar = document.getElementById('loading-bar-fill');
const loadingTitle = document.getElementById('loading-title');
const loadingSub = document.getElementById('loading-sub');

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/* Luminance-preserving tint so dark hair/eyes can cleanly become radiant golden blonde or fiery copper! */
function makeRecoloredTexture(origImg, targetHex, boost = 1.15) {
  const w = origImg.width || 512;
  const h = origImg.height || 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.drawImage(origImg, 0, 0, w, h);

  if (targetHex) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const { r: tr, g: tg, b: tb } = hexToRgb(targetHex);
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 8) continue;
      // Preserve micro-strand shading contrast while shifting into target hue
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const lifted = Math.min(1, Math.pow(lum, 0.58) * boost);
      d[i] = Math.min(255, tr * lifted);
      d[i + 1] = Math.min(255, tg * lifted);
      d[i + 2] = Math.min(255, tb * lifted);
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* Paint real-time cosmetics onto the 3D VRoid Face UV Texture! */
function paintFaceMakeupTexture(origImg, look) {
  const w = origImg.width || 1024;
  const h = origImg.height || 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.drawImage(origImg, 0, 0, w, h);

  // Subtle Skin Tone Tint
  const skin = byId(CATALOG.SKIN_TONES, look.skin);
  if (skin.hex !== '#FFFFFF') {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = skin.hex;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // Standard VRoid Studio 1024x1024 Face UV Atlas regions (flipY = false)
  // Blush on cheekbones
  const blush = byId(CATALOG.BLUSHES, look.blush);
  if (blush.color !== 'none') {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    [0.37, 0.63].forEach((cx) => {
      const g = ctx.createRadialGradient(cx * w, 0.64 * h, 0, cx * w, 0.64 * h, 0.085 * w);
      g.addColorStop(0, blush.color + '88');
      g.addColorStop(0.6, blush.color + '33');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx * w, 0.64 * h, 0.085 * w, 0.05 * h, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // Eyeshadow along upper eyelid arch
  const sh = byId(CATALOG.EYESHADOWS, look.eyeshadow);
  if (sh.color !== 'none') {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    [0.39, 0.61].forEach((cx) => {
      const g = ctx.createRadialGradient(cx * w, 0.53 * h, 0, cx * w, 0.53 * h, 0.065 * w);
      g.addColorStop(0, sh.color + 'AA');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx * w, 0.53 * h, 0.065 * w, 0.032 * h, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
    if (sh.shimmer) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      [0.40, 0.60].forEach((cx) => {
        const sg = ctx.createRadialGradient(cx * w, 0.535 * h, 0, cx * w, 0.535 * h, 0.036 * w);
        sg.addColorStop(0, sh.shimmer + '99');
        sg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(cx * w, 0.535 * h, 0.036 * w, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }
  }

  // Lipstick on 3D lips UV (precision-aligned to VRoid mouth center)
  const lip = byId(CATALOG.LIPS, look.lip);
  if (lip.color !== 'none') {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const lg = ctx.createRadialGradient(0.5 * w, 0.742 * h, 0, 0.5 * w, 0.742 * h, 0.044 * w);
    lg.addColorStop(0, lip.color + 'E0');
    lg.addColorStop(0.7, lip.color + '99');
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.ellipse(0.5 * w, 0.742 * h, 0.044 * w, 0.019 * h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (look.lipGloss) {
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.beginPath();
      ctx.ellipse(0.496 * w, 0.748 * h, 0.015 * w, 0.0045 * h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Face Art: Freckles / Gold Leaf / Pearls / Stars
  if (look.faceArt === 'freckles') {
    ctx.fillStyle = 'rgba(148, 76, 48, 0.52)';
    const pts = [
      [0.37, 0.62], [0.39, 0.635], [0.41, 0.625], [0.38, 0.648], [0.43, 0.638],
      [0.63, 0.62], [0.61, 0.635], [0.59, 0.625], [0.62, 0.648], [0.57, 0.638],
      [0.48, 0.63], [0.50, 0.625], [0.52, 0.632]
    ];
    pts.forEach(([fx, fy]) => {
      ctx.beginPath();
      ctx.arc(fx * w, fy * h, 0.0032 * w, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (look.faceArt === 'gold-leaf') {
    ctx.fillStyle = '#F7DFAC';
    [
      [0.34, 0.58, 0.012], [0.355, 0.60, 0.009], [0.33, 0.615, 0.008],
      [0.66, 0.58, 0.012], [0.645, 0.60, 0.009], [0.67, 0.615, 0.008]
    ].forEach(([gx, gy, gs]) => {
      ctx.fillRect(gx * w, gy * h, gs * w, gs * 0.7 * h);
    });
  } else if (look.faceArt === 'pearls') {
    ctx.fillStyle = '#FFFFFF';
    [
      [0.345, 0.59, 0.006], [0.36, 0.605, 0.005], [0.335, 0.575, 0.0045],
      [0.655, 0.59, 0.006], [0.64, 0.605, 0.005], [0.665, 0.575, 0.0045]
    ].forEach(([px, py, pr]) => {
      ctx.beginPath();
      ctx.arc(px * w, py * h, pr * w, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (look.faceArt === 'stars') {
    ctx.fillStyle = '#FFF2B2';
    [0.35, 0.65].forEach((sx) => {
      const cx = sx * w, cy = 0.605 * h, r = 0.011 * w;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.3, cy - r * 0.3); ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx + r * 0.3, cy + r * 0.3); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.3, cy + r * 0.3);
      ctx.lineTo(cx - r, cy); ctx.lineTo(cx - r * 0.3, cy - r * 0.3);
      ctx.closePath();
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function classifyVrmMaterials(vrm) {
  const buckets = { hair: [], iris: [], face: [], skin: [], cloth: [], all: [] };
  const seen = new Set();

  vrm.scene.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((mat) => {
      if (!mat || seen.has(mat.uuid)) return;
      seen.add(mat.uuid);
      const name = `${mat.name || ''} ${obj.name || ''}`.toLowerCase();
      const origImg = mat.map && mat.map.image ? mat.map.image : null;
      const entry = { mat, name, origMap: mat.map, origImg, origColor: mat.color ? mat.color.clone() : null };
      buckets.all.push(entry);

      if (name.includes('hair')) buckets.hair.push(entry);
      else if (name.includes('eyeiris') || name.includes('iris')) buckets.iris.push(entry);
      else if (name.includes('face_00_skin') || (name.includes('face') && !name.includes('eye') && !name.includes('mouth') && !name.includes('brow') && !name.includes('lash'))) buckets.face.push(entry);
      else if (name.includes('body_00_skin') || name.includes('skin')) buckets.skin.push(entry);
      else if (name.includes('tops') || name.includes('bottom') || name.includes('onepiece') || name.includes('cloth') || name.includes('dress') || name.includes('coat') || name.includes('shirt') || name.includes('skirt')) buckets.cloth.push(entry);
    });
  });

  window.__vrmDebug = {
    hair: buckets.hair.map((x) => x.name),
    iris: buckets.iris.map((x) => x.name),
    face: buckets.face.map((x) => x.name),
    cloth: buckets.cloth.map((x) => x.name)
  };
  return buckets;
}

function applyMaterialTexture(entry, tex) {
  if (entry.mat.map && entry.mat.map !== entry.origMap) entry.mat.map.dispose();
  entry.mat.map = tex;
  if (entry.mat.shadeMultiplyTexture !== undefined) {
    entry.mat.shadeMultiplyTexture = tex;
  }
  entry.mat.needsUpdate = true;
}

function applyLookToVRM(rec, look) {
  if (!rec) return;
  const { vrm, buckets, headAttach, hipAttach } = rec;

  // 1. Hair Color
  const hc = byId(CATALOG.HAIR_COLORS, look.hairColor);
  buckets.hair.forEach((entry) => {
    if (hc.hex && entry.origImg) {
      applyMaterialTexture(entry, makeRecoloredTexture(entry.origImg, hc.hex, 1.28));
      if (entry.mat.rimColorFactor) entry.mat.rimColorFactor.set(hc.rim);
    } else if (entry.origMap) {
      applyMaterialTexture(entry, entry.origMap);
    }
  });

  // 2. Eye Iris Color
  const ec = byId(CATALOG.EYE_COLORS, look.eye);
  buckets.iris.forEach((entry) => {
    if (ec.hex && entry.origImg) {
      applyMaterialTexture(entry, makeRecoloredTexture(entry.origImg, ec.hex, 1.35));
    } else if (entry.origMap) {
      applyMaterialTexture(entry, entry.origMap);
    }
  });

  // 3. Face Makeup UV Texture
  buckets.face.forEach((entry) => {
    if (entry.origImg) {
      applyMaterialTexture(entry, paintFaceMakeupTexture(entry.origImg, look));
    }
  });

  // 4. Body Skin Tone Match
  const sk = byId(CATALOG.SKIN_TONES, look.skin);
  buckets.skin.forEach((entry) => {
    if (entry.mat.color) entry.mat.color.set(sk.hex);
  });

  // 5. Couture Bodice Recolor + 3D Ballgown Overskirt
  const dress = byId(CATALOG.DRESSES, look.dress);
  buckets.cloth.forEach((entry) => {
    if (dress.main && entry.origImg) {
      applyMaterialTexture(entry, makeRecoloredTexture(entry.origImg, dress.main, 1.15));
    } else if (entry.origMap) {
      applyMaterialTexture(entry, entry.origMap);
    }
  });

  // Rebuild 3D attachments on Head (Tiara, Hair Flowers, Extra Wild Curls)
  while (headAttach.children.length) headAttach.remove(headAttach.children[0]);
  headAttach.add(build3DTiara(look.headpiece));
  if (look.hairFlowers) headAttach.add(build3DHairFlowers());
  if (look.extraCurls) headAttach.add(build3DExtraCurls(hc.hex || '#DB4B18'));

  // Rebuild 3D Ballgown Skirt on Hips
  while (hipAttach.children.length) hipAttach.remove(hipAttach.children[0]);
  hipAttach.add(build3DBallgown(dress, look.cape));

  // 6. Scene, 3D Props, Expression & Pose
  applySceneBackdrop(look.scene);
  rebuild3DProp(look.prop);
  applyVrmPose(vrm, look.pose);
  applyVrmExpression(vrm, look.expression);
}

/* 3D Humanoid Poses (Natural, graceful — NEVER stiff T-pose!) */
function applyVrmPose(vrm, poseId) {
  const h = vrm.humanoid;
  if (!h) return;
  const setRot = (boneName, x, y, z) => {
    const node = h.getNormalizedBoneNode(boneName);
    if (node) node.rotation.set(x, y, z);
  };

  // Reset core bones first
  ['spine', 'chest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg'].forEach((b) => setRot(b, 0, 0, 0));

  if (poseId === 'heart') {
    setRot('spine', 0.03, 0.08, 0.02);
    setRot('head', -0.04, -0.1, 0.06);
    setRot('leftUpperArm', 0.28, 0.15, 1.18);
    setRot('leftLowerArm', 0.15, 0.85, 0.45);
    setRot('rightUpperArm', 0.12, -0.08, -1.25);
    setRot('rightLowerArm', 0.05, -0.25, -0.15);
  } else if (poseId === 'runway') {
    setRot('spine', -0.04, -0.16, 0.04);
    setRot('head', 0.02, 0.16, -0.05);
    setRot('leftUpperArm', 0.15, 0.12, 1.05);
    setRot('leftLowerArm', 0.1, 0.65, 0.55);
    setRot('rightUpperArm', -0.08, -0.1, -1.28);
    setRot('rightLowerArm', 0.08, -0.2, -0.1);
  } else if (poseId === 'greeting') {
    setRot('spine', 0.04, 0.04, 0);
    setRot('head', -0.05, -0.04, 0.05);
    setRot('leftUpperArm', 0.1, 0.1, 1.24);
    setRot('leftLowerArm', 0.05, 0.25, 0.12);
    setRot('rightUpperArm', 0.55, -0.22, -0.58);
    setRot('rightLowerArm', 0.2, -0.9, -0.45);
  } else if (poseId === 'confident') {
    setRot('spine', -0.03, 0.14, -0.03);
    setRot('head', 0.02, -0.12, 0.04);
    setRot('leftUpperArm', 0.1, 0.22, 0.92);
    setRot('leftLowerArm', 0.1, 0.95, 0.55);
    setRot('rightUpperArm', 0.1, -0.22, -0.92);
    setRot('rightLowerArm', 0.1, -0.95, -0.55);
  } else {
    // royal natural pose
    setRot('spine', 0.02, 0.05, 0.01);
    setRot('head', -0.02, -0.05, 0.04);
    setRot('leftUpperArm', 0.1, 0.08, 1.22);
    setRot('leftLowerArm', 0.08, 0.28, 0.18);
    setRot('rightUpperArm', 0.1, -0.08, -1.22);
    setRot('rightLowerArm', 0.08, -0.28, -0.18);
  }
}

function applyVrmExpression(vrm, exprId) {
  const em = vrm.expressionManager;
  if (!em) return;
  ['happy', 'angry', 'sad', 'relaxed', 'surprised', 'blinkLeft', 'blinkRight', 'aa', 'oh'].forEach((k) => {
    try { em.setValue(k, 0); } catch (_) {}
  });
  if (exprId === 'happy') em.setValue('happy', 0.78);
  else if (exprId === 'wink') { em.setValue('happy', 0.45); em.setValue('blinkLeft', 1.0); }
  else if (exprId === 'relaxed') em.setValue('relaxed', 0.8);
  else if (exprId === 'surprised') { em.setValue('surprised', 0.75); em.setValue('oh', 0.3); }
  else if (exprId === 'editorial') em.setValue('relaxed', 0.28);
  else em.setValue('happy', 0.24);
}

async function loadMuseVRM(museKey) {
  // Hide previously active model
  if (activeVrmRecord) activeVrmRecord.vrm.scene.visible = false;

  if (vrmCache[museKey]) {
    activeVrmRecord = vrmCache[museKey];
    activeVrmRecord.vrm.scene.visible = true;
    applyLookToVRM(activeVrmRecord, getLook());
    loadingCurtain.classList.add('hidden');
    return;
  }

  loadingCurtain.classList.remove('hidden');
  loadingTitle.textContent = `Đang tải mô hình 3D ${state.looks[museKey].name}...`;
  loadingBar.style.width = '12%';

  const urls = MODEL_URLS[museKey];
  let gltf = null;
  for (let i = 0; i < urls.length; i++) {
    try {
      gltf = await new Promise((resolve, reject) => {
        loader.load(
          urls[i],
          resolve,
          (ev) => {
            if (ev.total > 0) {
              const pct = Math.min(96, Math.round((ev.loaded / ev.total) * 100));
              loadingBar.style.width = pct + '%';
              loadingSub.textContent = `Đang nạp hình khối 3D & vật lý tóc (${pct}%)...`;
            }
          },
          reject
        );
      });
      break;
    } catch (err) {
      if (i === urls.length - 1) throw err;
    }
  }

  const vrm = gltf.userData.vrm;
  VRMUtils.removeUnnecessaryVertices(gltf.scene);
  VRMUtils.removeUnnecessaryJoints(gltf.scene);
  VRMUtils.rotateVRM0(vrm);

  scene.add(vrm.scene);

  const headBone = vrm.humanoid?.getNormalizedBoneNode('head') || vrm.scene;
  const hipsBone = vrm.humanoid?.getNormalizedBoneNode('hips') || vrm.scene;

  const headAttach = new THREE.Group();
  // VRM0 rotates root 180deg around Y, so flip attach group so +Z faces forward toward viewer!
  headAttach.rotation.y = Math.PI;
  headBone.add(headAttach);

  const hipAttach = new THREE.Group();
  hipAttach.rotation.y = Math.PI;
  hipsBone.add(hipAttach);

  const rec = {
    vrm,
    buckets: classifyVrmMaterials(vrm),
    headAttach,
    hipAttach
  };
  vrmCache[museKey] = rec;
  activeVrmRecord = rec;

  applyLookToVRM(rec, getLook());
  loadingBar.style.width = '100%';
  setTimeout(() => loadingCurtain.classList.add('hidden'), 260);
}

/* ==========================================================================
   6. CAMERA PRESETS, 3D LIGHTING RIG & FILM GRADING
   ========================================================================== */
let camTween = null;
function setCameraPreset(preset) {
  state.cam = preset;
  document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('active', b.dataset.cam === preset));

  const presets = {
    full: { pos: new THREE.Vector3(0, 1.22, 2.55), target: new THREE.Vector3(0, 0.96, 0) },
    bust: { pos: new THREE.Vector3(0.12, 1.38, 1.58), target: new THREE.Vector3(0, 1.32, 0) },
    face: { pos: new THREE.Vector3(0, 1.46, 0.86), target: new THREE.Vector3(0, 1.43, 0) },
    side: { pos: new THREE.Vector3(0.92, 1.40, 1.25), target: new THREE.Vector3(0, 1.32, 0) }
  };
  const goal = presets[preset] || presets.full;
  camTween = {
    startPos: camera.position.clone(),
    endPos: goal.pos,
    startTarget: controls.target.clone(),
    endTarget: goal.target,
    t: 0
  };
}

function syncLighting() {
  const rad = (state.lighting.angle * Math.PI) / 180;
  const el = (state.lighting.elevation * Math.PI) / 180;
  keyLight.position.set(Math.sin(rad) * Math.cos(el) * 3.2, Math.sin(el) * 3.2 + 1.0, Math.cos(rad) * Math.cos(el) * 3.2);
  keyLight.color.set(state.lighting.color);
  keyLight.intensity = state.lighting.intensity;
  rimLight.intensity = state.lighting.rimIntensity;
}

function syncGrading() {
  const lut = byId(CATALOG.LUTS, state.grading.lut);
  const f = [lut.filter, `contrast(${state.grading.contrast}%)`, `saturate(${state.grading.saturate}%)`].filter(Boolean).join(' ');
  renderer.domElement.style.filter = f;
  document.getElementById('film-grain').style.opacity = (state.grading.grain / 100) * 0.2;
}

/* ==========================================================================
   7. FREEHAND ART OVERLAY CANVAS (Glitter, Gold Foil, Magic Sparkles)
   ========================================================================== */
const overlayCanvas = document.getElementById('art-overlay-canvas');
const oCtx = overlayCanvas.getContext('2d');
let paintingOverlay = false;

function resizeStage() {
  const r = mount.getBoundingClientRect();
  if (!r.width || !r.height) return;
  camera.aspect = r.width / r.height;
  camera.updateProjectionMatrix();
  renderer.setSize(r.width, r.height, false);
  overlayCanvas.width = r.width * 2;
  overlayCanvas.height = r.height * 2;
}
window.addEventListener('resize', resizeStage);
resizeStage();

overlayCanvas.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'brush') return;
  paintingOverlay = true;
  overlayCanvas.setPointerCapture(e.pointerId);
  paintSparkle(e);
});
overlayCanvas.addEventListener('pointermove', (e) => {
  if (paintingOverlay && state.mode === 'brush') paintSparkle(e);
});
overlayCanvas.addEventListener('pointerup', () => (paintingOverlay = false));

function paintSparkle(e) {
  const r = overlayCanvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * overlayCanvas.width;
  const y = ((e.clientY - r.top) / r.height) * overlayCanvas.height;
  const b = state.brush;
  oCtx.save();
  if (b.tool === 'eraser') {
    oCtx.globalCompositeOperation = 'destination-out';
    oCtx.beginPath();
    oCtx.arc(x, y, b.size * 2.2, 0, Math.PI * 2);
    oCtx.fill();
  } else if (b.tool === 'glitter') {
    for (let i = 0; i < 5; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * b.size * 1.6;
      oCtx.fillStyle = i % 2 === 0 ? '#FFFFFF' : b.color;
      oCtx.globalAlpha = 0.5 + Math.random() * 0.5;
      oCtx.beginPath();
      oCtx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.8 + Math.random() * 3.5, 0, Math.PI * 2);
      oCtx.fill();
    }
  } else {
    // 4-point fairy star stamp
    oCtx.fillStyle = b.color;
    const s = b.size * 1.1;
    oCtx.beginPath();
    oCtx.moveTo(x, y - s); oCtx.lineTo(x + s * 0.28, y - s * 0.28); oCtx.lineTo(x + s, y);
    oCtx.lineTo(x + s * 0.28, y + s * 0.28); oCtx.lineTo(x, y + s); oCtx.lineTo(x - s * 0.28, y + s * 0.28);
    oCtx.lineTo(x - s, y); oCtx.lineTo(x - s * 0.28, y - s * 0.28);
    oCtx.closePath();
    oCtx.fill();
  }
  oCtx.restore();
}

/* ==========================================================================
   8. STUDIO INSPECTOR UI & SCORING
   ========================================================================== */
function scoreLook(look) {
  const ch = byId(CATALOG.CHALLENGES, state.activeChallenge);
  const makeup = 18 + (look.lip !== 'none' ? 3 : 0) + (look.eyeshadow !== 'none' ? 2 : 0) + (look.blush !== 'none' ? 2 : 0);
  const couture = 18 + (look.dress !== 'modern-vroid' ? 4 : 1) + (look.headpiece !== 'none' ? 3 : 0);
  const lighting = Math.min(25, Math.round(16 + state.lighting.intensity * 4 + state.lighting.rimIntensity * 2));
  const theme = 18 + (ch.wantScene.includes(look.scene) ? 3 : 0) + (ch.wantProp.includes(look.prop) ? 2 : 0) + (ch.wantShadow.includes(look.eyeshadow) ? 2 : 0);
  return { makeup, couture, lighting, theme, total: Math.min(100, makeup + couture + lighting + theme) };
}

function updateHUD() {
  const look = getLook();
  document.getElementById('hud-muse-label').innerHTML = `${look.name} · <strong>${look.sub}</strong>`;
  const sc = scoreLook(look);
  document.getElementById('hud-art-score').innerHTML = `Điểm Mỹ Thuật: <strong>${sc.total}/100</strong>`;
}

function updateLook(patch) {
  Object.assign(getLook(), patch);
  applyLookToVRM(activeVrmRecord, getLook());
  updateHUD();
  renderInspector();
  playChime('tap');
}

function swatchRow(items, curId, attr, colFn) {
  return `<div class="pigment-grid">${items
    .map((item) => {
      const bg = colFn(item);
      const st = bg === 'none' || !bg ? 'linear-gradient(135deg,#252036 45%,#EF4444 48%,#EF4444 52%,#252036 55%)' : bg;
      return `<button type="button" class="pigment-dot ${curId === item.id ? 'active' : ''}" data-${attr}="${item.id}" title="${item.name}" aria-label="${item.name}" style="background:${st}"></button>`;
    })
    .join('')}</div>`;
}

function cardGrid(items, curId, attr, bgFn) {
  return `<div class="tool-grid">${items
    .map(
      (item) => `<button type="button" class="tool-card ${curId === item.id ? 'active' : ''}" data-${attr}="${item.id}">
        <span class="tool-icon" style="${bgFn(item)}"></span>
        <div><strong>${item.name}</strong>${item.sub ? `<small>${item.sub}</small>` : ''}</div>
      </button>`
    )
    .join('')}</div>`;
}

function renderInspector() {
  const look = getLook();
  const body = document.getElementById('inspector-body');
  const titleEl = document.getElementById('inspector-title');
  const subEl = document.getElementById('inspector-subtitle');

  if (state.mode === 'makeup') {
    titleEl.textContent = 'Trang Điểm 3D Trực Tiếp';
    subEl.textContent = 'Real-Time UV Cosmetics';
    body.innerHTML = `
      <div class="atelier-note">
        Mỹ phẩm được phủ trực tiếp lên bề mặt da 3D! Bấm <strong>Cận Mặt Trang Điểm</strong> bên dưới hoặc cuộn chuột để phóng to khuôn mặt công chúa.
      </div>
      <div>
        <div class="group-title">Son Môi 3D <em>${byId(CATALOG.LIPS, look.lip).name}</em></div>
        ${swatchRow(CATALOG.LIPS, look.lip, 'lip', (x) => x.color)}
        <div class="chip-wrap" style="margin-top:9px;">
          <button type="button" class="atelier-chip ${look.lipGloss ? 'active' : ''}" id="toggle-gloss">Son Bóng Bắt Sáng: ${look.lipGloss ? 'Bật' : 'Tắt'}</button>
        </div>
      </div>
      <div>
        <div class="group-title">Phấn Mắt Nhũ <em>${byId(CATALOG.EYESHADOWS, look.eyeshadow).name}</em></div>
        ${swatchRow(CATALOG.EYESHADOWS, look.eyeshadow, 'eyeshadow', (x) => (x.color === 'none' ? 'none' : `linear-gradient(135deg,${x.shimmer || x.color},${x.color})`))}
      </div>
      <div>
        <div class="group-title">Má Hồng 3D <em>${byId(CATALOG.BLUSHES, look.blush).name}</em></div>
        ${swatchRow(CATALOG.BLUSHES, look.blush, 'blush', (x) => x.color)}
      </div>
      <div>
        <div class="group-title">Màu Mắt 3D <em>${byId(CATALOG.EYE_COLORS, look.eye).name}</em></div>
        ${swatchRow(CATALOG.EYE_COLORS, look.eye, 'eye', (x) => x.hex || 'linear-gradient(135deg,#94A3B8,#475569)')}
      </div>
      <div>
        <div class="group-title">Họa Tiết Gương Mặt</div>
        <div class="chip-wrap">
          <button type="button" class="atelier-chip ${look.faceArt === 'none' ? 'active' : ''}" data-faceart="none">Mặt Mộc</button>
          <button type="button" class="atelier-chip ${look.faceArt === 'freckles' ? 'active' : ''}" data-faceart="freckles">Tàn Nhang Tóc Xù</button>
          <button type="button" class="atelier-chip ${look.faceArt === 'gold-leaf' ? 'active' : ''}" data-faceart="gold-leaf">Dát Vàng Lá</button>
          <button type="button" class="atelier-chip ${look.faceArt === 'pearls' ? 'active' : ''}" data-faceart="pearls">Đính Ngọc Trai</button>
          <button type="button" class="atelier-chip ${look.faceArt === 'stars' ? 'active' : ''}" data-faceart="stars">Sao Ngân Hà</button>
        </div>
      </div>
      <div>
        <div class="group-title">Tông Da 3D <em>${byId(CATALOG.SKIN_TONES, look.skin).name}</em></div>
        ${swatchRow(CATALOG.SKIN_TONES, look.skin, 'skin', (x) => x.hex)}
      </div>
    `;
  } else if (state.mode === 'hair') {
    titleEl.textContent = 'Mái Tóc 3D & Vương Miện';
    subEl.textContent = 'Spring-Bone Physics';
    body.innerHTML = `
      <div>
        <div class="group-title">Nhuộm Màu Tóc 3D <em>${byId(CATALOG.HAIR_COLORS, look.hairColor).name}</em></div>
        ${swatchRow(CATALOG.HAIR_COLORS, look.hairColor, 'haircolor', (x) => x.hex ? `linear-gradient(135deg,${x.rim},${x.hex})` : 'linear-gradient(135deg,#CBD5E1,#475569)')}
        <div class="chip-wrap" style="margin-top:10px;">
          <button type="button" class="atelier-chip ${look.hairFlowers ? 'active' : ''}" id="toggle-flowers">Đính Hoa Dại Tóc Mây: ${look.hairFlowers ? 'Bật' : 'Tắt'}</button>
          <button type="button" class="atelier-chip ${look.extraCurls ? 'active' : ''}" id="toggle-curls">Lọn Xoăn Bồng Tóc Xù: ${look.extraCurls ? 'Bật' : 'Tắt'}</button>
        </div>
      </div>
      <div>
        <div class="group-title">Vương Miện &amp; Cài Tóc Kim Loại 3D</div>
        ${cardGrid(CATALOG.HEADPIECES, look.headpiece, 'headpiece', (x) => x.id === 'flower-crown' ? 'background:linear-gradient(135deg,#F7A1C4,#FDE08A)' : x.id === 'emerald-crown' ? 'background:linear-gradient(135deg,#10B981,#F5CB69)' : 'background:linear-gradient(135deg,#FFF2B2,#C48A18)')}
      </div>
    `;
  } else if (state.mode === 'couture') {
    titleEl.textContent = 'Phục Trang Haute Couture 3D';
    subEl.textContent = 'PBR Satin & Velvet';
    body.innerHTML = `
      <div>
        <div class="group-title">Bộ Sưu Tập Váy Dạ Hội 3D</div>
        ${cardGrid(CATALOG.DRESSES, look.dress, 'dress', (x) => x.main ? `background:linear-gradient(135deg,${x.trim},${x.main},${x.deep})` : 'background:linear-gradient(135deg,#94A3B8,#334155)')}
        <div class="chip-wrap" style="margin-top:10px;">
          <button type="button" class="atelier-chip ${look.cape ? 'active' : ''}" id="toggle-cape">Áo Choàng Voan Trong Suốt: ${look.cape ? 'Đang mặc' : 'Tắt'}</button>
        </div>
      </div>
      <div>
        <div class="group-title">Vật Phẩm &amp; Ánh Sáng Phép Màu 3D</div>
        ${cardGrid(CATALOG.PROPS, look.prop, 'prop', (x) => x.id === 'lantern' ? 'background:linear-gradient(135deg,#FEF08A,#D97706)' : x.id === 'wisps' ? 'background:linear-gradient(135deg,#BAE6FD,#0284C7)' : 'background:linear-gradient(135deg,#F7DFAC,#9333EA)')}
      </div>
    `;
  } else if (state.mode === 'pose') {
    titleEl.textContent = 'Tạo Dáng & Biểu Cảm 3D';
    subEl.textContent = 'VRM Humanoid Rig';
    body.innerHTML = `
      <div>
        <div class="group-title">Biểu Cảm Khuôn Mặt 3D (Live Blendshapes)</div>
        <div class="chip-wrap">
          ${CATALOG.EXPRESSIONS.map((e) => `<button type="button" class="atelier-chip ${look.expression === e.id ? 'active' : ''}" data-expr="${e.id}">${e.name}</button>`).join('')}
        </div>
      </div>
      <div>
        <div class="group-title">Tạo Dáng Người Mẫu 3D</div>
        <div class="tool-grid">
          ${CATALOG.POSES.map((p) => `<button type="button" class="tool-card ${look.pose === p.id ? 'active' : ''}" data-pose="${p.id}"><span class="tool-icon">✦</span><div><strong>${p.name}</strong></div></button>`).join('')}
        </div>
      </div>
    `;
  } else if (state.mode === 'lighting') {
    titleEl.textContent = 'Studio Ánh Sáng 3D & LUT';
    subEl.textContent = '3-Point Cinema Rig';
    body.innerHTML = `
      <div>
        <div class="group-title">Màu Đèn Chính 3D (Key Light)</div>
        ${swatchRow(CATALOG.LIGHT_COLORS, CATALOG.LIGHT_COLORS.find((x) => x.hex === state.lighting.color)?.id, 'lcolor', (x) => x.hex)}
      </div>
      <div class="slider-stack">
        <div class="slider-row">
          <div class="slider-label"><span>Góc xoay đèn 3D (Azimuth)</span><span>${state.lighting.angle}°</span></div>
          <input type="range" id="l-angle" min="-180" max="180" value="${state.lighting.angle}" />
        </div>
        <div class="slider-row">
          <div class="slider-label"><span>Cường độ đèn chính</span><span>${Math.round(state.lighting.intensity * 100)}%</span></div>
          <input type="range" id="l-int" min="40" max="240" value="${Math.round(state.lighting.intensity * 100)}" />
        </div>
        <div class="slider-row">
          <div class="slider-label"><span>Đèn viền tóc (Rim Light)</span><span>${Math.round(state.lighting.rimIntensity * 100)}%</span></div>
          <input type="range" id="l-rim" min="0" max="260" value="${Math.round(state.lighting.rimIntensity * 100)}" />
        </div>
      </div>
      <div>
        <div class="group-title">Bối Cảnh 3D &amp; Hạt Bay</div>
        ${cardGrid(CATALOG.SCENES, look.scene, 'scene', (x) => `background:linear-gradient(180deg,${x.top},${x.bot})`)}
      </div>
      <div>
        <div class="group-title">Màu Phim Nghệ Thuật (Film LUTs)</div>
        <div class="chip-wrap">
          ${CATALOG.LUTS.map((l) => `<button type="button" class="atelier-chip ${state.grading.lut === l.id ? 'active' : ''}" data-lut="${l.id}">${l.name}</button>`).join('')}
        </div>
      </div>
    `;
  } else if (state.mode === 'brush') {
    titleEl.textContent = 'Vẽ Bụi Sao & Phép Màu';
    subEl.textContent = 'Editorial Overlay';
    body.innerHTML = `
      <div class="atelier-note">
        Khi bật tab này, bạn có thể <strong>vẽ trực tiếp nhũ sao &amp; ánh kim lên khung hình 3D</strong> trước khi chụp bìa tạp chí! Chuyển sang tab khác để tiếp tục xoay 3D 360°.
      </div>
      <div class="chip-wrap">
        <button type="button" class="atelier-chip ${state.brush.tool === 'glitter' ? 'active' : ''}" data-btool="glitter">Cọ Bụi Kim Tuyến</button>
        <button type="button" class="atelier-chip ${state.brush.tool === 'star' ? 'active' : ''}" data-btool="star">Ngôi Sao Phép Màu</button>
        <button type="button" class="atelier-chip ${state.brush.tool === 'eraser' ? 'active' : ''}" data-btool="eraser">Tẩy</button>
      </div>
      <div class="pigment-grid">
        ${['#F7DFAC', '#F472B6', '#BAE6FD', '#C084FC', '#FFFFFF', '#F59E0B'].map((c) => `<button type="button" class="pigment-dot ${state.brush.color === c ? 'active' : ''}" data-bcol="${c}" style="background:${c}"></button>`).join('')}
      </div>
      <button type="button" class="atelier-chip" id="clear-overlay-btn">Xóa Lớp Vẽ Hiệu Ứng</button>
    `;
  } else {
    titleEl.textContent = 'Thử Thách Giám Tuyển 3D';
    subEl.textContent = 'Art Direction';
    const ch = byId(CATALOG.CHALLENGES, state.activeChallenge);
    const sc = scoreLook(look);
    body.innerHTML = `
      <div class="chip-wrap">
        ${CATALOG.CHALLENGES.map((c) => `<button type="button" class="atelier-chip ${state.activeChallenge === c.id ? 'active' : ''}" data-ch="${c.id}">${c.title.split(':')[1].trim()}</button>`).join('')}
      </div>
      <div class="challenge-card">
        <h3>${ch.title}</h3>
        <p>${ch.brief}</p>
        <div class="score-meter">
          <div class="meter-box"><span>Trang Điểm 3D</span><strong>${sc.makeup} / 25</strong></div>
          <div class="meter-box"><span>Phục Trang Couture</span><strong>${sc.couture} / 25</strong></div>
          <div class="meter-box"><span>Ánh Sáng 3D</span><strong>${sc.lighting} / 25</strong></div>
          <div class="meter-box"><span>Tinh Thần Chủ Đề</span><strong>${sc.theme} / 25</strong></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border-subtle);">
          <span>Tổng Điểm Giám Tuyển</span>
          <strong style="font-family:var(--font-editorial);font-size:1.65rem;color:var(--gold-bright);">${sc.total} / 100</strong>
        </div>
      </div>
      <button type="button" class="h-btn gold-cta" id="ch-export-btn" style="justify-content:center;min-height:44px;">Chụp Bìa Tạp Chí 3D Ngay</button>
    `;
  }

  bindInspector(body);
}

function bindInspector(body) {
  body.querySelectorAll('[data-lip]').forEach((b) => b.addEventListener('click', () => updateLook({ lip: b.dataset.lip })));
  body.querySelectorAll('[data-eyeshadow]').forEach((b) => b.addEventListener('click', () => updateLook({ eyeshadow: b.dataset.eyeshadow })));
  body.querySelectorAll('[data-blush]').forEach((b) => b.addEventListener('click', () => updateLook({ blush: b.dataset.blush })));
  body.querySelectorAll('[data-eye]').forEach((b) => b.addEventListener('click', () => updateLook({ eye: b.dataset.eye })));
  body.querySelectorAll('[data-faceart]').forEach((b) => b.addEventListener('click', () => updateLook({ faceArt: b.dataset.faceart })));
  body.querySelectorAll('[data-skin]').forEach((b) => b.addEventListener('click', () => updateLook({ skin: b.dataset.skin })));
  body.querySelectorAll('[data-haircolor]').forEach((b) => b.addEventListener('click', () => updateLook({ hairColor: b.dataset.haircolor })));
  body.querySelectorAll('[data-headpiece]').forEach((b) => b.addEventListener('click', () => updateLook({ headpiece: b.dataset.headpiece })));
  body.querySelectorAll('[data-dress]').forEach((b) => b.addEventListener('click', () => updateLook({ dress: b.dataset.dress })));
  body.querySelectorAll('[data-prop]').forEach((b) => b.addEventListener('click', () => updateLook({ prop: b.dataset.prop })));
  body.querySelectorAll('[data-expr]').forEach((b) => b.addEventListener('click', () => updateLook({ expression: b.dataset.expr })));
  body.querySelectorAll('[data-pose]').forEach((b) => b.addEventListener('click', () => updateLook({ pose: b.dataset.pose })));
  body.querySelectorAll('[data-scene]').forEach((b) => b.addEventListener('click', () => updateLook({ scene: b.dataset.scene })));

  body.querySelector('#toggle-gloss')?.addEventListener('click', () => updateLook({ lipGloss: !getLook().lipGloss }));
  body.querySelector('#toggle-flowers')?.addEventListener('click', () => updateLook({ hairFlowers: !getLook().hairFlowers }));
  body.querySelector('#toggle-curls')?.addEventListener('click', () => updateLook({ extraCurls: !getLook().extraCurls }));
  body.querySelector('#toggle-cape')?.addEventListener('click', () => updateLook({ cape: !getLook().cape }));

  body.querySelectorAll('[data-lcolor]').forEach((b) => b.addEventListener('click', () => {
    state.lighting.color = byId(CATALOG.LIGHT_COLORS, b.dataset.lcolor).hex;
    syncLighting();
    renderInspector();
  }));
  body.querySelectorAll('[data-lut]').forEach((b) => b.addEventListener('click', () => {
    state.grading.lut = b.dataset.lut;
    syncGrading();
    renderInspector();
  }));
  body.querySelector('#l-angle')?.addEventListener('input', (e) => {
    state.lighting.angle = Number(e.target.value);
    e.target.previousElementSibling.lastElementChild.textContent = e.target.value + '°';
    syncLighting();
  });
  body.querySelector('#l-int')?.addEventListener('input', (e) => {
    state.lighting.intensity = Number(e.target.value) / 100;
    e.target.previousElementSibling.lastElementChild.textContent = e.target.value + '%';
    syncLighting();
  });
  body.querySelector('#l-rim')?.addEventListener('input', (e) => {
    state.lighting.rimIntensity = Number(e.target.value) / 100;
    e.target.previousElementSibling.lastElementChild.textContent = e.target.value + '%';
    syncLighting();
  });

  body.querySelectorAll('[data-btool]').forEach((b) => b.addEventListener('click', () => { state.brush.tool = b.dataset.btool; renderInspector(); }));
  body.querySelectorAll('[data-bcol]').forEach((b) => b.addEventListener('click', () => { state.brush.color = b.dataset.bcol; renderInspector(); }));
  body.querySelector('#clear-overlay-btn')?.addEventListener('click', () => oCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height));

  body.querySelectorAll('[data-ch]').forEach((b) => b.addEventListener('click', () => { state.activeChallenge = b.dataset.ch; updateHUD(); renderInspector(); }));
  body.querySelector('#ch-export-btn')?.addEventListener('click', openExportModal);
}

/* ==========================================================================
   9. GLOBAL NAVIGATION & VOGUE MAGAZINE 3D EXPORT
   ========================================================================== */
function switchMuse(key) {
  state.muse = key;
  document.getElementById('muse-toc-may').classList.toggle('active', key === 'tocMay');
  document.getElementById('muse-toc-xu').classList.toggle('active', key === 'tocXu');
  document.getElementById('muse-toc-may').setAttribute('aria-selected', String(key === 'tocMay'));
  document.getElementById('muse-toc-xu').setAttribute('aria-selected', String(key === 'tocXu'));
  loadMuseVRM(key);
  updateHUD();
  renderInspector();
  playChime('tap');
}

document.getElementById('muse-toc-may').addEventListener('click', () => switchMuse('tocMay'));
document.getElementById('muse-toc-xu').addEventListener('click', () => switchMuse('tocXu'));

document.querySelectorAll('.rail-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll('.rail-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', String(b === btn));
    });
    const isBrush = state.mode === 'brush';
    overlayCanvas.classList.toggle('view-only', !isBrush);
    controls.enabled = !isBrush;
    document.getElementById('orbit-hint').textContent = isBrush
      ? 'Chế độ Vẽ Phép Màu: kéo chuột trực tiếp trên ảnh để rắc sao & nhũ!'
      : 'Kéo để xoay 3D 360° · Cuộn chuột để phóng to cận mặt';
    if (state.mode === 'makeup' && state.cam === 'full') setCameraPreset('face');
    if (state.mode === 'couture' && state.cam === 'face') setCameraPreset('full');
    renderInspector();
  });
});

document.querySelectorAll('[data-cam]').forEach((b) => b.addEventListener('click', () => setCameraPreset(b.dataset.cam)));

document.getElementById('turntable-btn').addEventListener('click', (e) => {
  state.turntable = !state.turntable;
  e.currentTarget.classList.toggle('active', state.turntable);
});

document.getElementById('reset-muse-btn').addEventListener('click', () => {
  state.looks[state.muse] = { ...DEFAULTS[state.muse] };
  oCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
  applyLookToVRM(activeVrmRecord, getLook());
  updateHUD();
  renderInspector();
  playChime('tap');
});

const pick = (a) => a[Math.floor(Math.random() * a.length)].id;
document.getElementById('randomize-btn').addEventListener('click', () => {
  updateLook({
    lip: pick(CATALOG.LIPS),
    lipGloss: Math.random() > 0.4,
    eyeshadow: pick(CATALOG.EYESHADOWS),
    blush: pick(CATALOG.BLUSHES),
    eye: pick(CATALOG.EYE_COLORS),
    faceArt: ['none', 'freckles', 'gold-leaf', 'pearls', 'stars'][Math.floor(Math.random() * 5)],
    hairColor: pick(CATALOG.HAIR_COLORS),
    dress: pick(CATALOG.DRESSES.slice(0, 7)),
    cape: Math.random() > 0.4,
    headpiece: pick(CATALOG.HEADPIECES),
    prop: pick(CATALOG.PROPS),
    expression: pick(CATALOG.EXPRESSIONS),
    pose: pick(CATALOG.POSES),
    scene: pick(CATALOG.SCENES)
  });
});

document.getElementById('sound-btn').addEventListener('click', (e) => {
  soundOn = !soundOn;
  e.currentTarget.style.opacity = soundOn ? '1' : '0.45';
});

/* Export Modal (Captures REAL live WebGL 3D buffer!) */
const exportModal = document.getElementById('export-modal');
const expCanvas = document.getElementById('export-preview-canvas');
const expCtx = expCanvas.getContext('2d');

function renderExport() {
  renderer.render(scene, camera);
  expCanvas.width = 900;
  expCanvas.height = 1200;
  expCtx.clearRect(0, 0, 900, 1200);
  expCtx.save();
  expCtx.filter = renderer.domElement.style.filter || 'none';
  expCtx.drawImage(renderer.domElement, 0, 0, 900, 1200);
  expCtx.restore();
  expCtx.drawImage(overlayCanvas, 0, 0, 900, 1200);

  if (state.exportStyle === 'vogue') {
    const tf = expCtx.createLinearGradient(0, 0, 0, 230);
    tf.addColorStop(0, 'rgba(8,5,16,0.72)');
    tf.addColorStop(1, 'rgba(8,5,16,0)');
    expCtx.fillStyle = tf;
    expCtx.fillRect(0, 0, 900, 230);
    expCtx.fillStyle = '#FAF3E3';
    expCtx.font = '700 108px "Cormorant Garamond", Georgia, serif';
    expCtx.textAlign = 'center';
    expCtx.fillText("L'ATELIER", 450, 122);
    expCtx.fillStyle = '#DFC08A';
    expCtx.font = '600 17px "Be Vietnam Pro", sans-serif';
    expCtx.fillText('REAL-TIME 3D HAUTE COUTURE & BEAUTY EDITION', 450, 155);

    const bf = expCtx.createLinearGradient(0, 960, 0, 1200);
    bf.addColorStop(0, 'rgba(8,5,16,0)');
    bf.addColorStop(1, 'rgba(8,5,16,0.85)');
    expCtx.fillStyle = bf;
    expCtx.fillRect(0, 960, 900, 240);
    expCtx.textAlign = 'left';
    expCtx.fillStyle = '#F7DFAC';
    expCtx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
    expCtx.fillText(getLook().name, 46, 1105);
    expCtx.fillStyle = '#FAF3E3';
    expCtx.font = '500 19px "Be Vietnam Pro", sans-serif';
    expCtx.fillText(byId(CATALOG.DRESSES, getLook().dress).name, 46, 1142);
    expCtx.strokeStyle = 'rgba(223,192,138,0.68)';
    expCtx.lineWidth = 3;
    expCtx.strokeRect(24, 24, 852, 1152);
  } else if (state.exportStyle === 'museum') {
    expCtx.strokeStyle = '#DFC08A';
    expCtx.lineWidth = 26;
    expCtx.strokeRect(13, 13, 874, 1174);
  }
  const sc = scoreLook(getLook());
  document.getElementById('export-critique').textContent = `Điểm giám tuyển 3D: ${sc.total}/100 · Ảnh kết xuất trực tiếp từ mô hình WebGL 3D.`;
}

function openExportModal() {
  exportModal.classList.add('open');
  renderExport();
  playChime('shutter');
}
document.getElementById('open-export-btn').addEventListener('click', openExportModal);
document.getElementById('close-export-btn').addEventListener('click', () => exportModal.classList.remove('open'));
exportModal.addEventListener('click', (e) => { if (e.target === exportModal) exportModal.classList.remove('open'); });
document.querySelectorAll('[data-export-style]').forEach((b) => {
  b.addEventListener('click', () => {
    state.exportStyle = b.dataset.exportStyle;
    document.querySelectorAll('[data-export-style]').forEach((x) => x.classList.toggle('active', x === b));
    renderExport();
  });
});
document.getElementById('download-png-btn').addEventListener('click', () => {
  const a = document.createElement('a');
  a.download = `atelier-royal-3d-${state.muse}.png`;
  a.href = expCanvas.toDataURL('image/png');
  a.click();
  playChime('shutter');
});

/* ==========================================================================
   10. REAL-TIME 60FPS ANIMATION LOOP (SpringBone Physics, Blink, Breath)
   ========================================================================== */
const clock = new THREE.Clock();
let nextBlink = 2.8;
let blinkTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // Smooth camera preset tween
  if (camTween) {
    camTween.t = Math.min(1, camTween.t + dt * 2.8);
    const ease = 1 - Math.pow(1 - camTween.t, 3);
    camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
    controls.target.lerpVectors(camTween.startTarget, camTween.endTarget, ease);
    if (camTween.t >= 1) camTween = null;
  }

  // Optional 360° Turntable Rotation
  if (state.turntable && activeVrmRecord) {
    activeVrmRecord.vrm.scene.rotation.y += dt * 0.55;
  } else if (activeVrmRecord) {
    // Gentle return toward front when turntable stopped? Keep user orientation via OrbitControls!
  }

  // Lifelike subtle breathing + automatic eye blinking + VRM SpringBone hair physics
  if (activeVrmRecord) {
    const vrm = activeVrmRecord.vrm;
    const chest = vrm.humanoid?.getNormalizedBoneNode('chest');
    if (chest) chest.rotation.x = Math.sin(elapsed * 1.6) * 0.025;

    // Auto natural blink (except when winking)
    if (getLook().expression !== 'wink' && vrm.expressionManager) {
      blinkTimer += dt;
      if (blinkTimer > nextBlink) {
        const phase = (blinkTimer - nextBlink) / 0.16;
        const val = phase < 0.5 ? phase * 2 : Math.max(0, 2 - phase * 2);
        try { vrm.expressionManager.setValue('blink', val); } catch (_) {}
        if (phase >= 1) {
          blinkTimer = 0;
          nextBlink = 2.6 + Math.random() * 3.4;
          try { vrm.expressionManager.setValue('blink', 0); } catch (_) {}
        }
      }
    }
    vrm.update(dt);
  }

  // Animate 3D atmospheric sky lanterns / wisps
  floatingItems.forEach((it) => {
    it.mesh.position.y += it.speed * dt;
    it.mesh.position.x = it.baseX + Math.sin(elapsed + it.phase) * 0.14;
    if (it.mesh.position.y > 3.2) it.mesh.position.y = 0.1;
  });

  if (activePropAnim) activePropAnim(elapsed);

  controls.update();
  renderer.render(scene, camera);
}

/* Boot */
syncLighting();
syncGrading();
updateHUD();
renderInspector();
animate();
loadMuseVRM('tocMay').catch((err) => {
  _setLoadMsg('Không thể tải mô hình 3D', String(err && err.message ? err.message : err), 100);
});
