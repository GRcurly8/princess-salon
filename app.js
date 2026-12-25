/* ==========================================================================
   L'ATELIER ROYAL 3D — Interactive Studio Controller
   Features:
   - Parametric Pro Makeup + Freehand Procreate-Style Makeup & Face-Art Brush
   - Live Draggable 3D Key-Light Orb + 3D Perspective Parallax Tilt
   - Camera Zoom (Full / Editorial / Beauty Close-Up) with accurate brush coords
   - Before / After Split Comparison Curtain
   - Live Animated 3D Depth Atmosphere (Lanterns / Wisps / Petals / Stardust)
   - Fine-Art Film LUTs + Contrast / Warmth / Bloom / 35mm Grain
   - 4 Curated Art-Direction Challenges with 4-Pillar Scoring
   - High-Res VOGUE Magazine Cover / Royal Duo / Museum Frame PNG Exporter
   ========================================================================== */
(function () {
  const C = window.AtelierCatalog;
  const byId = (arr, id) => arr.find((x) => x.id === id) || arr[0];

  /* ========================================================================
     1. SUBTLE WEB AUDIO STUDIO CHIMES
     ======================================================================== */
  let soundOn = true;
  let audioCtx = null;

  function playTone(kind = 'select') {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const seq =
        kind === 'shutter'
          ? [523.25, 783.99, 1046.5]
          : kind === 'brush'
          ? [659.25]
          : [440, 554.37, 659.25];
      seq.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.045);
        g.gain.setValueAtTime(0.0001, now + i * 0.045);
        g.gain.exponentialRampToValueAtTime(0.042, now + i * 0.045 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.24);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.26);
      });
    } catch (_) {}
  }

  /* ========================================================================
     2. DEFAULT MUSES, CHALLENGES & PRESETS
     ======================================================================== */
  const DEFAULTS = {
    tocMay: {
      name: 'Công Chúa Tóc Mây',
      sub: 'Aurelia',
      skin: 'ivory',
      dewy: true,
      eye: 'emerald',
      eyeshadow: 'lantern',
      liner: 'winged',
      lip: 'rose-velvet',
      lipFinish: 'glass',
      blush: 'petal',
      blushStyle: 'natural',
      faceArt: 'stars',
      hairStyle: 'sunlit-cascade',
      hairColor: 'sunlit',
      dress: 'tangled-corset',
      dressTint: 'orig',
      cape: false,
      headpiece: 'sun-tiara',
      necklace: 'sun-locket',
      earrings: true,
      companion: 'chameleon',
      prop: 'lantern',
      scene: 'lantern-dusk'
    },
    tocXu: {
      name: 'Công Chúa Tóc Xù',
      sub: 'Rowena',
      skin: 'porcelain',
      dewy: false,
      eye: 'sapphire',
      eyeshadow: 'highland',
      liner: 'natural',
      lip: 'peach-tea',
      lipFinish: 'velvet',
      blush: 'apricot',
      blushStyle: 'igari',
      faceArt: 'freckles',
      hairStyle: 'highland-curls',
      hairColor: 'copper',
      dress: 'highland-velvet',
      dressTint: 'orig',
      cape: true,
      headpiece: 'celtic-crown',
      necklace: 'emerald-drop',
      earrings: true,
      companion: 'wisps',
      prop: 'bow',
      scene: 'highland-mist'
    }
  };

  const MAKEUP_PRESETS = [
    { id: 'nang-tho', name: 'Nàng Thơ Sương Mai', patch: { eyeshadow: 'peach', liner: 'natural', lip: 'peach-tea', lipFinish: 'glass', blush: 'petal', blushStyle: 'natural', faceArt: 'none', dewy: true } },
    { id: 'den-long', name: 'Dạ Hội Đèn Lồng', patch: { eyeshadow: 'lantern', liner: 'winged', lip: 'rose-velvet', lipFinish: 'glass', blush: 'berry', blushStyle: 'editorial', faceArt: 'stars', dewy: true } },
    { id: 'vang-la', name: 'Editorial Dát Vàng', patch: { eyeshadow: 'champagne', liner: 'editorial', lip: 'dior-red', lipFinish: 'velvet', blush: 'terracotta', blushStyle: 'editorial', faceArt: 'gold-leaf', dewy: true } },
    { id: 'cao-nguyen', name: 'Nữ Thần Cao Nguyên', patch: { eyeshadow: 'highland', liner: 'winged', lip: 'terracotta', lipFinish: 'ombre', blush: 'apricot', blushStyle: 'igari', faceArt: 'freckles', dewy: false } },
    { id: 'ngoc-trai', name: 'Ngọc Trai Haute Couture', patch: { eyeshadow: 'celestial', liner: 'winged', lip: 'wine-berry', lipFinish: 'ombre', blush: 'lilac', blushStyle: 'editorial', faceArt: 'pearls', dewy: true } }
  ];

  const CHALLENGES = [
    {
      id: 'lantern-night',
      title: 'Đề Bài 01: Đêm Lễ Hội Đèn Lồng',
      brief: 'Tạo hình Công Chúa Tóc Mây hoặc Tóc Xù với ánh sáng đèn lồng vàng ấm, trang điểm lấp lánh và vật phẩm phép màu hài hòa bầu trời hoàng hôn.',
      wantScenes: ['lantern-dusk', 'tower-sunlight'],
      wantProps: ['lantern', 'rose'],
      wantShadows: ['lantern', 'champagne', 'rosewood'],
      wantLight: ['#FCD34D', '#FB923C']
    },
    {
      id: 'highland-spirit',
      title: 'Đề Bài 02: Linh Hồn Rừng Cao Nguyên',
      brief: 'Phối phục trang nhung cao nguyên hoặc tiên rừng, mái tóc bồng bềnh cùng ánh sáng sương mù và đom đóm xanh ma thuật.',
      wantScenes: ['highland-mist', 'moonlit-palace'],
      wantProps: ['bow', 'none'],
      wantShadows: ['highland', 'smoky', 'celestial'],
      wantLight: ['#7DD3FC', '#6EE7B7']
    },
    {
      id: 'vogue-editorial',
      title: 'Đề Bài 03: Bìa Tạp Chí Mỹ Thuật Vogue',
      brief: 'Thể hiện cá tính của sinh viên mỹ thuật: kẻ mắt Editorial hoặc dát vàng lá/ngọc trai, son nhung đậm, kết hợp bộ lọc màu phim nghệ thuật!',
      wantScenes: ['grand-atelier', 'rose-velvet', 'moonlit-palace'],
      wantProps: ['palette', 'rose'],
      wantShadows: ['champagne', 'smoky', 'crimson', 'celestial'],
      wantLight: ['#FCD34D', '#F9A8D4', '#E2E8F0']
    }
  ];

  const FREEHAND_COLORS = [
    '#D4577B', '#B91C3B', '#EA8C6E', '#F7DFAC', '#D99B38', '#A855F7',
    '#10B981', '#38BDF8', '#F472B6', '#181124', '#FFFFFF', '#7C285D'
  ];

  const LIGHT_COLORS = [
    { id: 'warm', name: 'Nắng Vàng', color: '#FCD34D' },
    { id: 'lantern', name: 'Đèn Lồng', color: '#FB923C' },
    { id: 'moon', name: 'Trăng Bạc', color: '#7DD3FC' },
    { id: 'rose', name: 'Hoàng Hôn', color: '#F9A8D4' },
    { id: 'jade', name: 'Ngọc Rừng', color: '#6EE7B7' },
    { id: 'studio', name: 'Đèn Studio', color: '#F8FAFC' }
  ];

  /* ========================================================================
     3. STUDIO STATE (Separate persistent looks + freehand layers per muse!)
     ======================================================================== */
  const state = {
    muse: 'tocMay',
    mode: 'makeup',
    cam: 'full',
    tiltEnabled: true,
    beforeAfter: false,
    splitPct: 50,
    exportStyle: 'vogue',
    activeChallenge: 'lantern-night',

    looks: {
      tocMay: { ...DEFAULTS.tocMay },
      tocXu: { ...DEFAULTS.tocXu }
    },
    lighting: {
      x: 0.28,
      y: 0.24,
      color: '#FCD34D',
      intensity: 0.85,
      showOrb: false
    },
    grading: {
      lut: 'cinema',
      contrast: 103,
      saturate: 104,
      bloom: 0,
      grain: 6
    },
    brush: {
      tool: 'airbrush', // airbrush | glitter | goldleaf | stamp | eraser
      stampType: 'pearl', // pearl | crystal | star | flower
      color: '#D4577B',
      size: 22,
      opacity: 0.45
    },
    // Offscreen freehand canvases & undo stacks per princess (900x1200)
    freehand: {
      tocMay: { history: [], redo: [] },
      tocXu: { history: [], redo: [] }
    }
  };

  const getLook = () => state.looks[state.muse];

  // Create persistent offscreen 900x1200 canvases storing each muse's freehand art
  ['tocMay', 'tocXu'].forEach((k) => {
    const c = document.createElement('canvas');
    c.width = 900;
    c.height = 1200;
    state.freehand[k].canvas = c;
    state.freehand[k].ctx = c.getContext('2d');
  });

  /* ========================================================================
     4. MASTER RENDERING, CAMERA ZOOM, LUT & BEFORE/AFTER PIPELINE
     ======================================================================== */
  const masterCanvas = document.getElementById('master-canvas');
  const makeupCanvas = document.getElementById('makeup-canvas');
  const makeupCtx = makeupCanvas.getContext('2d');
  makeupCanvas.width = 900;
  makeupCanvas.height = 1200;

  const beforeCanvas = document.getElementById('before-canvas');
  const tiltContainer = document.getElementById('tilt-container');
  const stageFrame = document.getElementById('stage-frame');
  const filmGrain = document.getElementById('film-grain');

  function getCombinedCSSFilter() {
    const lutObj = byId(C.LUTS, state.grading.lut);
    const parts = [];
    if (lutObj.filter) parts.push(lutObj.filter);
    parts.push(`contrast(${state.grading.contrast}%)`);
    parts.push(`saturate(${state.grading.saturate}%)`);
    if (state.grading.bloom > 0) {
      parts.push(`drop-shadow(0 0 ${Math.round(state.grading.bloom * 0.5)}px rgba(255,235,200,0.45))`);
    }
    return parts.join(' ');
  }

  function syncFreehandToVisible() {
    makeupCtx.clearRect(0, 0, 900, 1200);
    makeupCtx.drawImage(state.freehand[state.muse].canvas, 0, 0);
  }

  function renderAll() {
    const look = getLook();
    window.renderPrincessMaster(masterCanvas, look, state.lighting, state.grading);
    syncFreehandToVisible();

    // Render bare-face reference for Before/After comparison!
    if (state.beforeAfter) {
      const bareLook = {
        ...look,
        eyeshadow: 'none',
        liner: 'natural',
        lip: 'nude-petal',
        lipFinish: 'velvet',
        blush: 'none',
        faceArt: 'none',
        dewy: false
      };
      window.renderPrincessMaster(beforeCanvas, bareLook, state.lighting, state.grading);
    }

    const cssFilter = getCombinedCSSFilter();
    masterCanvas.style.filter = cssFilter;
    makeupCanvas.style.filter = cssFilter;
    filmGrain.style.opacity = (state.grading.grain / 100) * 0.22;

    // Update HUD
    document.getElementById('hud-muse-label').innerHTML = `${look.name} · <strong>${look.sub}</strong>`;
    const scores = evaluateArtScore(look);
    document.getElementById('hud-art-score').innerHTML = `Điểm Mỹ Thuật: <strong>${scores.total}/100</strong>`;

    applyCameraTransform(0, 0);
  }

  /* Camera zoom & 3D parallax transform */
  function applyCameraTransform(rx, ry) {
    let scale = 1;
    let ty = 0;
    if (state.cam === 'editorial') {
      scale = 1.28;
      ty = 11;
    } else if (state.cam === 'closeup') {
      scale = 2.05;
      ty = 26;
    }
    const tiltStr = state.tiltEnabled && state.mode !== 'brush' && !state.beforeAfter
      ? `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      : '';
    tiltContainer.style.transform = `${tiltStr} scale(${scale}) translateY(${ty}%)`;
    beforeCanvas.style.transform = `scale(${scale}) translateY(${ty}%)`;
  }

  stageFrame.addEventListener('pointermove', (e) => {
    if (!state.tiltEnabled || state.mode === 'brush' || state.beforeAfter) return;
    const r = stageFrame.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    applyCameraTransform(-ny * 8, nx * 9);
  });
  stageFrame.addEventListener('pointerleave', () => applyCameraTransform(0, 0));

  /* ========================================================================
     5. FREEHAND PROCREATE-STYLE MAKEUP & FACE-ART BRUSH ENGINE
     ======================================================================== */
  let painting = false;
  let lastPt = null;

  function pushUndo() {
    const store = state.freehand[state.muse];
    store.history.push(store.ctx.getImageData(0, 0, 900, 1200));
    if (store.history.length > 20) store.history.shift();
    store.redo.length = 0;
  }

  function undoBrush() {
    const store = state.freehand[state.muse];
    if (!store.history.length) return;
    store.redo.push(store.ctx.getImageData(0, 0, 900, 1200));
    const prev = store.history.pop();
    store.ctx.putImageData(prev, 0, 0);
    syncFreehandToVisible();
    renderInspector();
  }

  function redoBrush() {
    const store = state.freehand[state.muse];
    if (!store.redo.length) return;
    store.history.push(store.ctx.getImageData(0, 0, 900, 1200));
    const next = store.redo.pop();
    store.ctx.putImageData(next, 0, 0);
    syncFreehandToVisible();
    renderInspector();
  }

  function clearBrush() {
    pushUndo();
    state.freehand[state.muse].ctx.clearRect(0, 0, 900, 1200);
    syncFreehandToVisible();
    renderInspector();
  }

  function getCanvasCoords(e) {
    const rect = makeupCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 900,
      y: ((e.clientY - rect.top) / rect.height) * 1200
    };
  }

  function dabBrush(ctx, x, y) {
    const b = state.brush;
    ctx.save();
    if (b.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      const eg = ctx.createRadialGradient(x, y, 1, x, y, b.size * 1.4);
      eg.addColorStop(0, 'rgba(0,0,0,0.85)');
      eg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(x, y, b.size * 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.tool === 'airbrush') {
      const ag = ctx.createRadialGradient(x, y, 0, x, y, b.size);
      ag.addColorStop(0, b.color);
      ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = b.opacity * 0.35;
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(x, y, b.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.tool === 'glitter') {
      for (let i = 0; i < 6; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * b.size;
        const gx = x + Math.cos(ang) * dist;
        const gy = y + Math.sin(ang) * dist;
        const gr = 1.2 + Math.random() * 2.8;
        ctx.globalAlpha = 0.55 + Math.random() * 0.45;
        ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : b.color;
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (b.tool === 'goldleaf') {
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = Math.random() > 0.4 ? '#F7DFAC' : '#D99B38';
      ctx.translate(x, y);
      ctx.rotate(Math.random() * Math.PI);
      const s = b.size * 0.36;
      ctx.beginPath();
      ctx.moveTo(-s, -s * 0.5);
      ctx.lineTo(s * 0.8, -s * 0.9);
      ctx.lineTo(s, s * 0.6);
      ctx.lineTo(-s * 0.7, s * 0.8);
      ctx.closePath();
      ctx.fill();
    } else if (b.tool === 'stamp') {
      const r = b.size * 0.48;
      if (b.stampType === 'pearl') {
        const pg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
        pg.addColorStop(0, '#FFFFFF');
        pg.addColorStop(0.65, '#F5EDE4');
        pg.addColorStop(1, '#9E8FA8');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (b.stampType === 'crystal') {
        ctx.fillStyle = b.color;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x, y - r * 1.25);
        ctx.lineTo(x + r * 0.9, y);
        ctx.lineTo(x, y + r * 1.25);
        ctx.lineTo(x - r * 0.9, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (b.stampType === 'star') {
        ctx.fillStyle = '#FFF2B2';
        ctx.beginPath();
        ctx.moveTo(x, y - r * 1.3);
        ctx.lineTo(x + r * 0.32, y - r * 0.32);
        ctx.lineTo(x + r * 1.3, y);
        ctx.lineTo(x + r * 0.32, y + r * 0.32);
        ctx.lineTo(x, y + r * 1.3);
        ctx.lineTo(x - r * 0.32, y + r * 0.32);
        ctx.lineTo(x - r * 1.3, y);
        ctx.lineTo(x - r * 0.32, y - r * 0.32);
        ctx.closePath();
        ctx.fill();
      } else {
        // Pressed fairy blossom
        for (let p = 0; p < 5; p++) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate((p * Math.PI * 2) / 5);
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.ellipse(0, -r * 0.6, r * 0.38, r * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  makeupCanvas.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'brush') return;
    pushUndo();
    painting = true;
    makeupCanvas.setPointerCapture(e.pointerId);
    const p = getCanvasCoords(e);
    lastPt = p;
    dabBrush(state.freehand[state.muse].ctx, p.x, p.y);
    syncFreehandToVisible();
    playTone('brush');
  });

  makeupCanvas.addEventListener('pointermove', (e) => {
    if (!painting || state.mode !== 'brush' || state.brush.tool === 'stamp') return;
    const p = getCanvasCoords(e);
    const dist = Math.hypot(p.x - lastPt.x, p.y - lastPt.y);
    const step = Math.max(2, state.brush.size * 0.22);
    const steps = Math.max(1, Math.ceil(dist / step));
    const fCtx = state.freehand[state.muse].ctx;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      dabBrush(fCtx, lastPt.x + (p.x - lastPt.x) * t, lastPt.y + (p.y - lastPt.y) * t);
    }
    lastPt = p;
    syncFreehandToVisible();
  });

  const endPaint = () => {
    if (painting) {
      painting = false;
      renderInspector();
    }
  };
  makeupCanvas.addEventListener('pointerup', endPaint);
  makeupCanvas.addEventListener('pointercancel', endPaint);

  /* ========================================================================
     6. DRAGGABLE 3D KEY-LIGHT ORB & BEFORE/AFTER CURTAIN
     ======================================================================== */
  const lightOrb = document.getElementById('light-orb');
  let draggingLight = false;

  function syncLightOrbPos() {
    lightOrb.style.left = `${state.lighting.x * 100}%`;
    lightOrb.style.top = `${state.lighting.y * 100}%`;
    lightOrb.style.background = `radial-gradient(circle, #FFFFFF 0%, ${state.lighting.color} 52%, transparent 78%)`;
    lightOrb.classList.toggle('active', state.mode === 'lighting' || state.lighting.showOrb);
  }

  lightOrb.addEventListener('pointerdown', (e) => {
    draggingLight = true;
    lightOrb.setPointerCapture(e.pointerId);
  });
  lightOrb.addEventListener('pointermove', (e) => {
    if (!draggingLight) return;
    const r = stageFrame.getBoundingClientRect();
    state.lighting.x = Math.min(0.95, Math.max(0.05, (e.clientX - r.left) / r.width));
    state.lighting.y = Math.min(0.9, Math.max(0.06, (e.clientY - r.top) / r.height));
    syncLightOrbPos();
    renderAll();
  });
  lightOrb.addEventListener('pointerup', () => (draggingLight = false));

  // Before/After split slider
  const beforeClip = document.getElementById('before-clip');
  const splitHandle = document.getElementById('split-handle');
  let draggingSplit = false;

  function updateSplitPos() {
    beforeClip.style.clipPath = `inset(0 ${100 - state.splitPct}% 0 0)`;
    splitHandle.style.left = `${state.splitPct}%`;
  }

  splitHandle.addEventListener('pointerdown', (e) => {
    draggingSplit = true;
    splitHandle.setPointerCapture(e.pointerId);
  });
  splitHandle.addEventListener('pointermove', (e) => {
    if (!draggingSplit) return;
    const r = stageFrame.getBoundingClientRect();
    state.splitPct = Math.min(94, Math.max(6, ((e.clientX - r.left) / r.width) * 100));
    updateSplitPos();
  });
  splitHandle.addEventListener('pointerup', () => (draggingSplit = false));

  /* ========================================================================
     7. LIVE 3D DEPTH ATMOSPHERE PARTICLES (Lanterns / Wisps / Petals)
     ======================================================================== */
  const atmCanvas = document.getElementById('atmosphere-canvas');
  const atmCtx = atmCanvas.getContext('2d');
  atmCanvas.width = 600;
  atmCanvas.height = 800;

  const particles = Array.from({ length: 24 }, () => ({
    x: Math.random() * 600,
    y: Math.random() * 800,
    z: 0.4 + Math.random() * 0.9,
    vy: 0.25 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2
  }));

  let atmTime = 0;
  function animateAtmosphere() {
    atmTime += 0.018;
    atmCtx.clearRect(0, 0, 600, 800);
    const scene = getLook().scene;

    particles.forEach((p) => {
      p.y -= p.vy * p.z;
      p.x += Math.sin(atmTime + p.phase) * 0.35 * p.z;
      if (p.y < -30) { p.y = 830; p.x = Math.random() * 600; }

      const r = 3.2 * p.z;
      if (scene === 'lantern-dusk' || scene === 'tower-sunlight') {
        const g = atmCtx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, r * 4.5);
        g.addColorStop(0, 'rgba(255, 244, 184, 0.85)');
        g.addColorStop(0.5, 'rgba(245, 158, 11, 0.22)');
        g.addColorStop(1, 'rgba(245, 158, 11, 0)');
        atmCtx.fillStyle = g;
        atmCtx.beginPath();
        atmCtx.arc(p.x, p.y, r * 4.5, 0, Math.PI * 2);
        atmCtx.fill();
      } else if (scene === 'highland-mist' || scene === 'moonlit-palace') {
        const g = atmCtx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, r * 4.2);
        g.addColorStop(0, 'rgba(186, 230, 253, 0.92)');
        g.addColorStop(0.45, 'rgba(56, 189, 248, 0.28)');
        g.addColorStop(1, 'rgba(56, 189, 248, 0)');
        atmCtx.fillStyle = g;
        atmCtx.beginPath();
        atmCtx.arc(p.x, p.y, r * 4.2, 0, Math.PI * 2);
        atmCtx.fill();
      } else {
        atmCtx.save();
        atmCtx.translate(p.x, p.y);
        atmCtx.rotate(atmTime + p.phase);
        atmCtx.fillStyle = 'rgba(247, 195, 215, 0.65)';
        atmCtx.beginPath();
        atmCtx.ellipse(0, 0, r * 1.9, r * 0.9, 0, 0, Math.PI * 2);
        atmCtx.fill();
        atmCtx.restore();
      }
    });
    requestAnimationFrame(animateAtmosphere);
  }
  requestAnimationFrame(animateAtmosphere);

  /* ========================================================================
     8. ART-CRITIC SCORING ENGINE
     ======================================================================== */
  function evaluateArtScore(look) {
    const ch = byId(CHALLENGES, state.activeChallenge);
    const harmony = (look.eyeshadow !== 'none' ? 22 : 16) + (look.blush !== 'none' ? 3 : 0);
    const lighting = Math.round(18 + state.lighting.intensity * 6 + (ch.wantLight.includes(state.lighting.color) ? 1 : 0));
    const detail =
      18 +
      (look.headpiece !== 'none' ? 2 : 0) +
      (look.necklace !== 'none' ? 2 : 0) +
      (look.faceArt !== 'none' ? 2 : 0) +
      (state.freehand[state.muse].history.length > 0 ? 1 : 0);
    const theme =
      18 +
      (ch.wantScenes.includes(look.scene) ? 3 : 0) +
      (ch.wantShadows.includes(look.eyeshadow) ? 2 : 0) +
      (ch.wantProps.includes(look.prop) ? 2 : 0);
    const total = Math.min(100, harmony + lighting + detail + theme);
    return { harmony, lighting, detail, theme, total };
  }

  /* ========================================================================
     9. DYNAMIC RIGHT STUDIO INSPECTOR RENDERER (6 PRO TABS!)
     ======================================================================== */
  function swatchRow(items, currentId, attr, colorFn) {
    return `<div class="pigment-grid">${items
      .map((item) => {
        const col = colorFn(item);
        const bg = col === 'none'
          ? 'linear-gradient(135deg,#252036 45%,#EF4444 48%,#EF4444 52%,#252036 55%)'
          : col;
        return `<button type="button" class="pigment-dot ${currentId === item.id ? 'active' : ''}" data-${attr}="${item.id}" title="${item.name}" aria-label="${item.name}" style="background:${bg}"></button>`;
      })
      .join('')}</div>`;
  }

  function cardList(items, currentId, attr, swatchFn) {
    return `<div class="tool-grid">${items
      .map(
        (item) => `
      <button type="button" class="tool-card ${currentId === item.id ? 'active' : ''}" data-${attr}="${item.id}">
        <span class="tool-icon" style="${swatchFn(item)}"></span>
        <div><strong>${item.name}</strong>${item.sub ? `<small>${item.sub}</small>` : ''}</div>
      </button>`
      )
      .join('')}</div>`;
  }

  function setPatch(patch) {
    Object.assign(getLook(), patch);
    renderAll();
    renderInspector();
    playTone('select');
  }

  function renderInspector() {
    const look = getLook();
    const body = document.getElementById('inspector-body');
    const titleEl = document.getElementById('inspector-title');
    const subEl = document.getElementById('inspector-subtitle');

    if (state.mode === 'makeup') {
      titleEl.textContent = 'Trang Điểm Nghệ Thuật';
      subEl.textContent = 'Parametric Cosmetics';
      body.innerHTML = `
        <div>
          <div class="group-title">Combo 1 Chạm (Cho Người Mới &amp; Trẻ Em)</div>
          <div class="chip-wrap">
            ${MAKEUP_PRESETS.map((p) => `<button type="button" class="atelier-chip" data-preset="${p.id}">${p.name}</button>`).join('')}
          </div>
        </div>

        <div>
          <div class="group-title">Son Môi Cao Cấp <em>${byId(C.LIPS, look.lip).name}</em></div>
          ${swatchRow(C.LIPS, look.lip, 'lip', (x) => `linear-gradient(145deg,${x.color},${x.deep})`)}
          <div class="chip-wrap" style="margin-top:10px;">
            <button type="button" class="atelier-chip ${look.lipFinish === 'velvet' ? 'active' : ''}" data-lipfinish="velvet">Nhung Lì (Velvet)</button>
            <button type="button" class="atelier-chip ${look.lipFinish === 'glass' ? 'active' : ''}" data-lipfinish="glass">Bóng Kính (Glass)</button>
            <button type="button" class="atelier-chip ${look.lipFinish === 'ombre' ? 'active' : ''}" data-lipfinish="ombre">Ombre Lòng Môi</button>
          </div>
        </div>

        <div>
          <div class="group-title">Phấn Mắt Chuyển Sắc 2 Tông <em>${byId(C.EYESHADOWS, look.eyeshadow).name}</em></div>
          ${swatchRow(C.EYESHADOWS, look.eyeshadow, 'eyeshadow', (x) => (x.inner === 'none' ? 'none' : `linear-gradient(135deg,${x.inner},${x.outer})`))}
          <div class="chip-wrap" style="margin-top:10px;">
            <button type="button" class="atelier-chip ${look.liner === 'natural' ? 'active' : ''}" data-liner="natural">Mi Tự Nhiên</button>
            <button type="button" class="atelier-chip ${look.liner === 'winged' ? 'active' : ''}" data-liner="winged">Mắt Mèo Quyến Rũ</button>
            <button type="button" class="atelier-chip ${look.liner === 'editorial' ? 'active' : ''}" data-liner="editorial">Kẻ Mắt Vàng Lá Editorial</button>
          </div>
        </div>

        <div>
          <div class="group-title">Má Hồng &amp; Tạo Khối <em>${byId(C.BLUSHES, look.blush).name}</em></div>
          ${swatchRow(C.BLUSHES, look.blush, 'blush', (x) => x.color)}
          <div class="chip-wrap" style="margin-top:10px;">
            <button type="button" class="atelier-chip ${look.blushStyle === 'natural' ? 'active' : ''}" data-blushstyle="natural">Tự Nhiên</button>
            <button type="button" class="atelier-chip ${look.blushStyle === 'igari' ? 'active' : ''}" data-blushstyle="igari">Say Nắng Ngang Mũi</button>
            <button type="button" class="atelier-chip ${look.blushStyle === 'editorial' ? 'active' : ''}" data-blushstyle="editorial">Gò Má Cao Editorial</button>
          </div>
        </div>

        <div>
          <div class="group-title">Màu Mắt 32 Tia Iris <em>${byId(C.EYE_COLORS, look.eye).name}</em></div>
          ${swatchRow(C.EYE_COLORS, look.eye, 'eye', (x) => `radial-gradient(circle,${x.glow},${x.mid},${x.top})`)}
        </div>

        <div>
          <div class="group-title">Điểm Nhấn Mỹ Thuật Gương Mặt</div>
          <div class="chip-wrap">
            <button type="button" class="atelier-chip ${look.faceArt === 'none' ? 'active' : ''}" data-faceart="none">Mặt Mịn</button>
            <button type="button" class="atelier-chip ${look.faceArt === 'freckles' ? 'active' : ''}" data-faceart="freckles">Tàn Nhang Tóc Xù</button>
            <button type="button" class="atelier-chip ${look.faceArt === 'gold-leaf' ? 'active' : ''}" data-faceart="gold-leaf">Dát Vàng Lá</button>
            <button type="button" class="atelier-chip ${look.faceArt === 'pearls' ? 'active' : ''}" data-faceart="pearls">Đính Ngọc Trai</button>
            <button type="button" class="atelier-chip ${look.faceArt === 'stars' ? 'active' : ''}" data-faceart="stars">Sao Ngân Hà</button>
          </div>
        </div>

        <div>
          <div class="group-title">Tông Da &amp; Chất Da 3D <em>${byId(C.SKIN_TONES, look.skin).name}</em></div>
          ${swatchRow(C.SKIN_TONES, look.skin, 'skin', (x) => `radial-gradient(circle,${x.light},${x.base},${x.shadow})`)}
          <div class="chip-wrap" style="margin-top:10px;">
            <button type="button" class="atelier-chip ${look.dewy ? 'active' : ''}" id="toggle-dewy">Da Căng Bóng (Dewy Glow): ${look.dewy ? 'Bật' : 'Tắt'}</button>
          </div>
        </div>
      `;
    } else if (state.mode === 'brush') {
      titleEl.textContent = 'Cọ Vẽ Makeup & Face-Art';
      subEl.textContent = 'Procreate Mode';
      const store = state.freehand[state.muse];
      body.innerHTML = `
        <div class="atelier-note">
          <strong>Vẽ trực tiếp lên gương mặt công chúa!</strong> Hãy giữ &amp; kéo chuột (hoặc ngón tay) trên sân khấu bên trái để dặm phấn, rắc kim tuyến, dát vàng lá hoặc đính ngọc trai 3D theo ý thích.
        </div>

        <div>
          <div class="group-title">Chọn Loại Cọ Mỹ Thuật</div>
          <div class="tool-grid">
            <button type="button" class="tool-card ${state.brush.tool === 'airbrush' ? 'active' : ''}" data-btool="airbrush">
              <span class="tool-icon">✦</span><div><strong>Cọ Phấn Mềm</strong><small>Airbrush tán màu mịn</small></div>
            </button>
            <button type="button" class="tool-card ${state.brush.tool === 'glitter' ? 'active' : ''}" data-btool="glitter">
              <span class="tool-icon">✧</span><div><strong>Cọ Nhũ Kim Tuyến</strong><small>Bắt sáng mắt &amp; gò má</small></div>
            </button>
            <button type="button" class="tool-card ${state.brush.tool === 'goldleaf' ? 'active' : ''}" data-btool="goldleaf">
              <span class="tool-icon">◆</span><div><strong>Bút Dát Vàng Lá</strong><small>Chất liệu mỹ thuật</small></div>
            </button>
            <button type="button" class="tool-card ${state.brush.tool === 'stamp' ? 'active' : ''}" data-btool="stamp">
              <span class="tool-icon">❖</span><div><strong>Đính Ngọc &amp; Đá 3D</strong><small>Chạm từng điểm để đính</small></div>
            </button>
            <button type="button" class="tool-card ${state.brush.tool === 'eraser' ? 'active' : ''}" data-btool="eraser">
              <span class="tool-icon">⌫</span><div><strong>Tẩy Dịu Nhẹ</strong><small>Xóa nét vẽ tay</small></div>
            </button>
          </div>
        </div>

        ${state.brush.tool === 'stamp' ? `
          <div>
            <div class="group-title">Chọn Hạt Đính 3D</div>
            <div class="chip-wrap">
              <button type="button" class="atelier-chip ${state.brush.stampType === 'pearl' ? 'active' : ''}" data-stamp="pearl">Ngọc Trai 3D</button>
              <button type="button" class="atelier-chip ${state.brush.stampType === 'crystal' ? 'active' : ''}" data-stamp="crystal">Đá Pha Lê</button>
              <button type="button" class="atelier-chip ${state.brush.stampType === 'star' ? 'active' : ''}" data-stamp="star">Ngôi Sao Vàng</button>
              <button type="button" class="atelier-chip ${state.brush.stampType === 'flower' ? 'active' : ''}" data-stamp="flower">Hoa Ép Cổ Tích</button>
            </div>
          </div>` : ''}

        <div>
          <div class="group-title">Bảng Màu Sắc Tố (Pigments)</div>
          <div class="pigment-grid">
            ${FREEHAND_COLORS.map((col) => `<button type="button" class="pigment-dot ${state.brush.color === col ? 'active' : ''}" data-bcolor="${col}" style="background:${col}"></button>`).join('')}
          </div>
        </div>

        <div class="slider-stack">
          <div class="slider-row">
            <div class="slider-label"><span>Kích thước đầu cọ</span><span>${state.brush.size} px</span></div>
            <input type="range" id="b-size" min="6" max="58" value="${state.brush.size}" />
          </div>
          <div class="slider-row">
            <div class="slider-label"><span>Độ đậm sắc tố (Opacity)</span><span>${Math.round(state.brush.opacity * 100)}%</span></div>
            <input type="range" id="b-opacity" min="10" max="100" value="${Math.round(state.brush.opacity * 100)}" />
          </div>
        </div>

        <div class="chip-wrap">
          <button type="button" class="atelier-chip" id="undo-btn" ${store.history.length ? '' : 'disabled'}>↶ Hoàn tác (${store.history.length})</button>
          <button type="button" class="atelier-chip" id="redo-btn" ${store.redo.length ? '' : 'disabled'}>↷ Làm lại</button>
          <button type="button" class="atelier-chip" id="clear-brush-btn">Xóa Toàn Bộ Nét Vẽ Tay</button>
        </div>
      `;
    } else if (state.mode === 'hair') {
      titleEl.textContent = 'Salon Tóc 3D Từng Sợi';
      subEl.textContent = '200+ Silky Strands';
      body.innerHTML = `
        <div>
          <div class="group-title">Màu Tóc Nhuộm &amp; Ánh Nắng <em>${byId(C.HAIR_COLORS, look.hairColor).name}</em></div>
          ${swatchRow(C.HAIR_COLORS, look.hairColor, 'haircolor', (x) => `linear-gradient(135deg,${x.hi},${x.light},${x.deep})`)}
        </div>

        <div>
          <div class="group-title">Kiểu Tóc Công Chúa</div>
          ${cardList(C.HAIR_STYLES, look.hairStyle, 'hairstyle', () => {
            const hc = byId(C.HAIR_COLORS, look.hairColor);
            return `background:linear-gradient(135deg,${hc.hi},${hc.light},${hc.deep})`;
          })}
        </div>

        <div>
          <div class="group-title">Vương Miện &amp; Cài Tóc 3D</div>
          ${cardList(C.HEADPIECES, look.headpiece, 'headpiece', (x) =>
            x.id === 'wildflower'
              ? 'background:linear-gradient(135deg,#F7A1C4,#FDE08A)'
              : x.id === 'celtic-crown'
              ? 'background:linear-gradient(135deg,#10B981,#E5B24C)'
              : 'background:linear-gradient(135deg,#FFF2B2,#C48A18)'
          )}
        </div>
      `;
    } else if (state.mode === 'couture') {
      titleEl.textContent = 'Phòng Phục Trang Haute Couture';
      subEl.textContent = 'Silk, Velvet & Gold';
      body.innerHTML = `
        <div>
          <div class="group-title">Bộ Sưu Tập Váy Dạ Hội <em>${byId(C.DRESSES, look.dress).name}</em></div>
          ${cardList(C.DRESSES, look.dress, 'dress', (x) => `background:linear-gradient(135deg,${x.accent},${x.main},${x.deep})`)}
        </div>

        <div>
          <div class="group-title">Thuật Giả Kim Đổi Màu Vải &amp; Áo Choàng</div>
          <div class="chip-wrap">
            ${C.DRESS_TINTS.map((t) => `<button type="button" class="atelier-chip ${look.dressTint === t.id ? 'active' : ''}" data-tint="${t.id}">${t.name}</button>`).join('')}
          </div>
          <div class="chip-wrap" style="margin-top:10px;">
            <button type="button" class="atelier-chip ${look.cape ? 'active' : ''}" id="toggle-cape">Áo Choàng Voan Hoàng Gia: ${look.cape ? 'Đang mặc' : 'Tắt'}</button>
            <button type="button" class="atelier-chip ${look.earrings ? 'active' : ''}" id="toggle-earrings">Hoa Tai Ngọc Trai: ${look.earrings ? 'Bật' : 'Tắt'}</button>
          </div>
        </div>

        <div>
          <div class="group-title">Trang Sức Cổ</div>
          ${cardList(C.NECKLACES, look.necklace, 'necklace', () => 'background:linear-gradient(135deg,#FFF2B2,#D9A74A)')}
        </div>

        <div>
          <div class="group-title">Bạn Đồng Hành Phép Màu</div>
          ${cardList(C.COMPANIONS, look.companion, 'companion', (x) =>
            x.id === 'chameleon' ? 'background:linear-gradient(135deg,#86EFAC,#15803D)' : x.id === 'wisps' ? 'background:linear-gradient(135deg,#BAE6FD,#0284C7)' : 'background:linear-gradient(135deg,#FDE68A,#B45309)'
          )}
        </div>

        <div>
          <div class="group-title">Vật Phẩm Cầm Tay</div>
          ${cardList(C.PROPS, look.prop, 'prop', (x) =>
            x.id === 'lantern' ? 'background:linear-gradient(135deg,#FEF08A,#D97706)' : x.id === 'palette' ? 'background:linear-gradient(135deg,#F472B6,#6366F1)' : 'background:linear-gradient(135deg,#D99B38,#6B3A16)'
          )}
        </div>
      `;
    } else if (state.mode === 'lighting') {
      titleEl.textContent = 'Studio Ánh Sáng 3D & Màu Phim';
      subEl.textContent = 'Cinematography Lab';
      body.innerHTML = `
        <div class="atelier-note">
          <strong>Kéo quả cầu ánh sáng vàng trên khung hình bên trái</strong> để thay đổi góc chiếu sáng 3D thực lên gò má, sống mũi, độ bóng tóc và điểm sáng trong mắt công chúa!
        </div>

        <div>
          <div class="group-title">Màu Nguồn Sáng 3D (Key &amp; Rim Light)</div>
          <div class="pigment-grid">
            ${LIGHT_COLORS.map((l) => `<button type="button" class="pigment-dot ${state.lighting.color === l.color ? 'active' : ''}" data-lcolor="${l.color}" title="${l.name}" style="background:${l.color}"></button>`).join('')}
          </div>
        </div>

        <div>
          <div class="group-title">Bối Cảnh Điện Ảnh (Chiều Sâu DOF)</div>
          ${cardList(C.SCENES, look.scene, 'scene', (x) =>
            x.id === 'lantern-dusk' ? 'background:linear-gradient(180deg,#130A2A,#F59E0B)' : x.id === 'highland-mist' ? 'background:linear-gradient(180deg,#071B21,#2DD4BF)' : 'background:linear-gradient(180deg,#4A216B,#E58CA8)'
          )}
        </div>

        <div>
          <div class="group-title">Bộ Lọc Màu Phim Nghệ Thuật (Film LUTs)</div>
          <div class="chip-wrap">
            ${C.LUTS.map((l) => `<button type="button" class="atelier-chip ${state.grading.lut === l.id ? 'active' : ''}" data-lut="${l.id}">${l.name}</button>`).join('')}
          </div>
        </div>

        <div class="slider-stack">
          <div class="slider-row">
            <div class="slider-label"><span>Cường độ ánh sáng 3D</span><span>${Math.round(state.lighting.intensity * 100)}%</span></div>
            <input type="range" id="g-light" min="15" max="150" value="${Math.round(state.lighting.intensity * 100)}" />
          </div>
          <div class="slider-row">
            <div class="slider-label"><span>Tương phản điện ảnh (Contrast)</span><span>${state.grading.contrast}%</span></div>
            <input type="range" id="g-contrast" min="85" max="135" value="${state.grading.contrast}" />
          </div>
          <div class="slider-row">
            <div class="slider-label"><span>Độ bão hòa màu (Saturation)</span><span>${state.grading.saturate}%</span></div>
            <input type="range" id="g-saturate" min="50" max="140" value="${state.grading.saturate}" />
          </div>
          <div class="slider-row">
            <div class="slider-label"><span>Ánh sáng mơ màng (Bloom Glow)</span><span>${state.grading.bloom}%</span></div>
            <input type="range" id="g-bloom" min="0" max="100" value="${state.grading.bloom}" />
          </div>
          <div class="slider-row">
            <div class="slider-label"><span>Hạt phim 35mm (Analog Grain)</span><span>${state.grading.grain}%</span></div>
            <input type="range" id="g-grain" min="0" max="100" value="${state.grading.grain}" />
          </div>
        </div>
      `;
    } else {
      titleEl.textContent = 'Thử Thách Giám Tuyển';
      subEl.textContent = 'Art Direction';
      const ch = byId(CHALLENGES, state.activeChallenge);
      const sc = evaluateArtScore(look);
      body.innerHTML = `
        <div class="chip-wrap">
          ${CHALLENGES.map((item) => `<button type="button" class="atelier-chip ${state.activeChallenge === item.id ? 'active' : ''}" data-ch="${item.id}">${item.title.split(':')[1].trim()}</button>`).join('')}
        </div>

        <div class="challenge-card">
          <h3>${ch.title}</h3>
          <p>${ch.brief}</p>
          <div class="score-meter">
            <div class="meter-box"><span>Hòa Sắc Mỹ Phẩm</span><strong>${sc.harmony} / 25</strong></div>
            <div class="meter-box"><span>Ánh Sáng &amp; Khối 3D</span><strong>${sc.lighting} / 25</strong></div>
            <div class="meter-box"><span>Chi Tiết &amp; Vẽ Tay</span><strong>${sc.detail} / 25</strong></div>
            <div class="meter-box"><span>Tinh Thần Chủ Đề</span><strong>${sc.theme} / 25</strong></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border-subtle);">
            <span style="font-size:0.84rem;font-weight:600;">Tổng Điểm Giám Tuyển</span>
            <strong style="font-family:var(--font-editorial);font-size:1.65rem;color:var(--gold-bright);">${sc.total} / 100</strong>
          </div>
        </div>

        <button type="button" class="h-btn gold-cta" id="ch-export-btn" style="justify-content:center;min-height:44px;">
          Chụp Bìa Tạp Chí &amp; Lưu Tác Phẩm Này
        </button>
      `;
    }

    bindInspectorEvents(body);
  }

  function bindInspectorEvents(body) {
    body.querySelectorAll('[data-preset]').forEach((b) =>
      b.addEventListener('click', () => setPatch(byId(MAKEUP_PRESETS, b.dataset.preset).patch))
    );
    body.querySelectorAll('[data-lip]').forEach((b) => b.addEventListener('click', () => setPatch({ lip: b.dataset.lip })));
    body.querySelectorAll('[data-lipfinish]').forEach((b) => b.addEventListener('click', () => setPatch({ lipFinish: b.dataset.lipfinish })));
    body.querySelectorAll('[data-eyeshadow]').forEach((b) => b.addEventListener('click', () => setPatch({ eyeshadow: b.dataset.eyeshadow })));
    body.querySelectorAll('[data-liner]').forEach((b) => b.addEventListener('click', () => setPatch({ liner: b.dataset.liner })));
    body.querySelectorAll('[data-blush]').forEach((b) => b.addEventListener('click', () => setPatch({ blush: b.dataset.blush })));
    body.querySelectorAll('[data-blushstyle]').forEach((b) => b.addEventListener('click', () => setPatch({ blushStyle: b.dataset.blushstyle })));
    body.querySelectorAll('[data-eye]').forEach((b) => b.addEventListener('click', () => setPatch({ eye: b.dataset.eye })));
    body.querySelectorAll('[data-faceart]').forEach((b) => b.addEventListener('click', () => setPatch({ faceArt: b.dataset.faceart })));
    body.querySelectorAll('[data-skin]').forEach((b) => b.addEventListener('click', () => setPatch({ skin: b.dataset.skin })));

    body.querySelectorAll('[data-haircolor]').forEach((b) => b.addEventListener('click', () => setPatch({ hairColor: b.dataset.haircolor })));
    body.querySelectorAll('[data-hairstyle]').forEach((b) => b.addEventListener('click', () => setPatch({ hairStyle: b.dataset.hairstyle })));
    body.querySelectorAll('[data-headpiece]').forEach((b) => b.addEventListener('click', () => setPatch({ headpiece: b.dataset.headpiece })));

    body.querySelectorAll('[data-dress]').forEach((b) => b.addEventListener('click', () => setPatch({ dress: b.dataset.dress })));
    body.querySelectorAll('[data-tint]').forEach((b) => b.addEventListener('click', () => setPatch({ dressTint: b.dataset.tint })));
    body.querySelectorAll('[data-necklace]').forEach((b) => b.addEventListener('click', () => setPatch({ necklace: b.dataset.necklace })));
    body.querySelectorAll('[data-companion]').forEach((b) => b.addEventListener('click', () => setPatch({ companion: b.dataset.companion })));
    body.querySelectorAll('[data-prop]').forEach((b) => b.addEventListener('click', () => setPatch({ prop: b.dataset.prop })));
    body.querySelectorAll('[data-scene]').forEach((b) => b.addEventListener('click', () => setPatch({ scene: b.dataset.scene })));

    const dewyBtn = body.querySelector('#toggle-dewy');
    if (dewyBtn) dewyBtn.addEventListener('click', () => setPatch({ dewy: !getLook().dewy }));
    const capeBtn = body.querySelector('#toggle-cape');
    if (capeBtn) capeBtn.addEventListener('click', () => setPatch({ cape: !getLook().cape }));
    const earBtn = body.querySelector('#toggle-earrings');
    if (earBtn) earBtn.addEventListener('click', () => setPatch({ earrings: !getLook().earrings }));

    // Brush controls
    body.querySelectorAll('[data-btool]').forEach((b) => b.addEventListener('click', () => { state.brush.tool = b.dataset.btool; renderInspector(); }));
    body.querySelectorAll('[data-stamp]').forEach((b) => b.addEventListener('click', () => { state.brush.stampType = b.dataset.stamp; renderInspector(); }));
    body.querySelectorAll('[data-bcolor]').forEach((b) => b.addEventListener('click', () => { state.brush.color = b.dataset.bcolor; renderInspector(); }));
    const bSize = body.querySelector('#b-size');
    if (bSize) bSize.addEventListener('input', () => { state.brush.size = Number(bSize.value); renderInspector(); });
    const bOp = body.querySelector('#b-opacity');
    if (bOp) bOp.addEventListener('input', () => { state.brush.opacity = Number(bOp.value) / 100; renderInspector(); });
    const undoBtn = body.querySelector('#undo-btn');
    if (undoBtn) undoBtn.addEventListener('click', undoBrush);
    const redoBtn = body.querySelector('#redo-btn');
    if (redoBtn) redoBtn.addEventListener('click', redoBrush);
    const clearBtn = body.querySelector('#clear-brush-btn');
    if (clearBtn) clearBtn.addEventListener('click', clearBrush);

    // Lighting & grading controls
    body.querySelectorAll('[data-lcolor]').forEach((b) =>
      b.addEventListener('click', () => {
        state.lighting.color = b.dataset.lcolor;
        syncLightOrbPos();
        renderAll();
        renderInspector();
      })
    );
    body.querySelectorAll('[data-lut]').forEach((b) =>
      b.addEventListener('click', () => {
        state.grading.lut = b.dataset.lut;
        renderAll();
        renderInspector();
      })
    );
    const bindSlider = (id, cb) => {
      const el = body.querySelector(id);
      if (el) el.addEventListener('input', () => { cb(Number(el.value)); renderAll(); el.previousElementSibling.lastElementChild.textContent = el.value + '%'; });
    };
    bindSlider('#g-light', (v) => (state.lighting.intensity = v / 100));
    bindSlider('#g-contrast', (v) => (state.grading.contrast = v));
    bindSlider('#g-saturate', (v) => (state.grading.saturate = v));
    bindSlider('#g-bloom', (v) => (state.grading.bloom = v));
    bindSlider('#g-grain', (v) => (state.grading.grain = v));

    // Challenge controls
    body.querySelectorAll('[data-ch]').forEach((b) =>
      b.addEventListener('click', () => { state.activeChallenge = b.dataset.ch; renderAll(); renderInspector(); })
    );
    const chExp = body.querySelector('#ch-export-btn');
    if (chExp) chExp.addEventListener('click', openExportModal);
  }

  /* ========================================================================
     10. HEADER, RAIL & CAMERA DOCK EVENTS
     ======================================================================== */
  function setMuse(key) {
    state.muse = key;
    document.getElementById('muse-toc-may').classList.toggle('active', key === 'tocMay');
    document.getElementById('muse-toc-xu').classList.toggle('active', key === 'tocXu');
    renderAll();
    renderInspector();
    playTone('select');
  }

  document.getElementById('muse-toc-may').addEventListener('click', () => setMuse('tocMay'));
  document.getElementById('muse-toc-xu').addEventListener('click', () => setMuse('tocXu'));

  function setCamera(cam) {
    state.cam = cam;
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('active', b.dataset.cam === cam));
    applyCameraTransform(0, 0);
  }

  document.querySelectorAll('[data-cam]').forEach((b) => b.addEventListener('click', () => setCamera(b.dataset.cam)));

  document.querySelectorAll('.rail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('.rail-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      makeupCanvas.classList.toggle('view-only', state.mode !== 'brush');
      if (state.mode === 'brush' && state.cam === 'full') setCamera('closeup');
      if (state.mode === 'couture' && state.cam === 'closeup') setCamera('full');
      syncLightOrbPos();
      renderInspector();
    });
  });

  document.getElementById('before-after-btn').addEventListener('click', (e) => {
    state.beforeAfter = !state.beforeAfter;
    e.currentTarget.classList.toggle('active', state.beforeAfter);
    beforeClip.classList.toggle('active', state.beforeAfter);
    splitHandle.classList.toggle('active', state.beforeAfter);
    updateSplitPos();
    renderAll();
  });

  document.getElementById('tilt-toggle-btn').addEventListener('click', (e) => {
    state.tiltEnabled = !state.tiltEnabled;
    e.currentTarget.classList.toggle('active', state.tiltEnabled);
    applyCameraTransform(0, 0);
  });

  document.getElementById('reset-muse-btn').addEventListener('click', () => {
    state.looks[state.muse] = { ...DEFAULTS[state.muse] };
    state.freehand[state.muse].ctx.clearRect(0, 0, 900, 1200);
    renderAll();
    renderInspector();
    playTone('select');
  });

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
  document.getElementById('randomize-btn').addEventListener('click', () => {
    setPatch({
      eyeshadow: pick(C.EYESHADOWS),
      liner: ['natural', 'winged', 'editorial'][Math.floor(Math.random() * 3)],
      lip: pick(C.LIPS),
      lipFinish: ['velvet', 'glass', 'ombre'][Math.floor(Math.random() * 3)],
      blush: pick(C.BLUSHES),
      blushStyle: ['natural', 'igari', 'editorial'][Math.floor(Math.random() * 3)],
      faceArt: ['none', 'freckles', 'gold-leaf', 'pearls', 'stars'][Math.floor(Math.random() * 5)],
      hairStyle: pick(C.HAIR_STYLES),
      hairColor: pick(C.HAIR_COLORS),
      dress: pick(C.DRESSES),
      dressTint: pick(C.DRESS_TINTS),
      cape: Math.random() > 0.5,
      headpiece: pick(C.HEADPIECES),
      necklace: pick(C.NECKLACES),
      companion: pick(C.COMPANIONS),
      prop: pick(C.PROPS),
      scene: pick(C.SCENES)
    });
  });

  document.getElementById('sound-btn').addEventListener('click', (e) => {
    soundOn = !soundOn;
    e.currentTarget.style.opacity = soundOn ? '1' : '0.45';
  });

  /* ========================================================================
     11. HIGH-RES VOGUE EDITORIAL COVER / ROYAL DUO / MUSEUM FRAME EXPORTER
     ======================================================================== */
  const exportModal = document.getElementById('export-modal');
  const exportCanvas = document.getElementById('export-preview-canvas');
  const exportCtx = exportCanvas.getContext('2d');

  function renderExportPreview() {
    const style = state.exportStyle;
    const filter = getCombinedCSSFilter();

    if (style === 'duo') {
      exportCanvas.width = 1400;
      exportCanvas.height = 960;
      exportCtx.fillStyle = '#0D0916';
      exportCtx.fillRect(0, 0, 1400, 960);

      const c1 = document.createElement('canvas');
      const c2 = document.createElement('canvas');
      window.renderPrincessMaster(c1, state.looks.tocMay, state.lighting, state.grading);
      window.renderPrincessMaster(c2, state.looks.tocXu, state.lighting, state.grading);

      exportCtx.save();
      exportCtx.filter = filter;
      exportCtx.drawImage(c1, 30, 30, 650, 866);
      exportCtx.drawImage(state.freehand.tocMay.canvas, 30, 30, 650, 866);
      exportCtx.drawImage(c2, 720, 30, 650, 866);
      exportCtx.drawImage(state.freehand.tocXu.canvas, 720, 30, 650, 866);
      exportCtx.restore();

      exportCtx.strokeStyle = '#DFC08A';
      exportCtx.lineWidth = 5;
      exportCtx.strokeRect(20, 20, 1360, 920);
      exportCtx.fillStyle = 'rgba(12, 9, 20, 0.78)';
      exportCtx.fillRect(22, 874, 1356, 64);
      exportCtx.fillStyle = '#F7DFAC';
      exportCtx.font = '600 30px "Cormorant Garamond", Georgia, serif';
      exportCtx.textAlign = 'center';
      exportCtx.fillText("L'ATELIER ROYAL 3D  ·  CÔNG CHÚA TÓC MÂY & CÔNG CHÚA TÓC XÙ", 700, 916);
    } else {
      exportCanvas.width = 900;
      exportCanvas.height = 1200;
      exportCtx.save();
      exportCtx.filter = filter;
      exportCtx.drawImage(masterCanvas, 0, 0, 900, 1200);
      exportCtx.drawImage(state.freehand[state.muse].canvas, 0, 0, 900, 1200);
      exportCtx.restore();

      if (style === 'vogue') {
        // Editorial VOGUE Masthead & Typography
        const topFade = exportCtx.createLinearGradient(0, 0, 0, 250);
        topFade.addColorStop(0, 'rgba(8, 5, 16, 0.72)');
        topFade.addColorStop(1, 'rgba(8, 5, 16, 0)');
        exportCtx.fillStyle = topFade;
        exportCtx.fillRect(0, 0, 900, 250);

        exportCtx.fillStyle = '#FAF3E3';
        exportCtx.font = '700 112px "Cormorant Garamond", Georgia, serif';
        exportCtx.textAlign = 'center';
        exportCtx.fillText("L'ATELIER", 450, 124);

        exportCtx.fillStyle = '#DFC08A';
        exportCtx.font = '600 18px "Be Vietnam Pro", sans-serif';
        exportCtx.fillText('EDITION NO. 04 · HAUTE COUTURE & FINE ART MAKEUP', 450, 158);

        const botFade = exportCtx.createLinearGradient(0, 920, 0, 1200);
        botFade.addColorStop(0, 'rgba(8, 5, 16, 0)');
        botFade.addColorStop(1, 'rgba(8, 5, 16, 0.85)');
        exportCtx.fillStyle = botFade;
        exportCtx.fillRect(0, 920, 900, 280);

        exportCtx.textAlign = 'left';
        exportCtx.fillStyle = '#F7DFAC';
        exportCtx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
        exportCtx.fillText(getLook().name, 48, 1088);
        exportCtx.fillStyle = '#FAF3E3';
        exportCtx.font = '500 20px "Be Vietnam Pro", sans-serif';
        exportCtx.fillText(`${byId(C.DRESSES, getLook().dress).name}  ·  ${byId(C.LUTS, state.grading.lut).name}`, 48, 1126);

        exportCtx.strokeStyle = 'rgba(223, 192, 138, 0.65)';
        exportCtx.lineWidth = 3;
        exportCtx.strokeRect(24, 24, 852, 1152);
      } else {
        // Museum Oil-Painting Frame
        exportCtx.strokeStyle = '#DFC08A';
        exportCtx.lineWidth = 28;
        exportCtx.strokeRect(14, 14, 872, 1172);
        exportCtx.strokeStyle = '#5C3D12';
        exportCtx.lineWidth = 4;
        exportCtx.strokeRect(30, 30, 840, 1140);
      }
    }

    const sc = evaluateArtScore(getLook());
    document.getElementById('export-critique').textContent =
      `Điểm giám tuyển: ${sc.total}/100 · Hòa sắc ${sc.harmony}/25 · Ánh sáng ${sc.lighting}/25 · Chi tiết ${sc.detail}/25.`;
  }

  function openExportModal() {
    exportModal.classList.add('open');
    renderExportPreview();
    playTone('shutter');
  }

  document.getElementById('open-export-btn').addEventListener('click', openExportModal);
  document.getElementById('close-export-btn').addEventListener('click', () => exportModal.classList.remove('open'));
  exportModal.addEventListener('click', (e) => { if (e.target === exportModal) exportModal.classList.remove('open'); });
  document.querySelectorAll('[data-export-style]').forEach((b) => {
    b.addEventListener('click', () => {
      state.exportStyle = b.dataset.exportStyle;
      document.querySelectorAll('[data-export-style]').forEach((x) => x.classList.toggle('active', x === b));
      renderExportPreview();
    });
  });

  document.getElementById('download-png-btn').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = `atelier-royal-3d-${state.exportStyle}.png`;
    a.href = exportCanvas.toDataURL('image/png');
    a.click();
    playTone('shutter');
  });

  /* Initial Boot */
  syncLightOrbPos();
  renderAll();
  renderInspector();
})();
