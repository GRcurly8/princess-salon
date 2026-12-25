/* ==========================================================================
   L'ATELIER ROYAL 3D — High-DPI Painterly 3D Digital Portrait & Couture Engine
   Renders 900x1200 cinema-shaded portraits with:
   - Subsurface-scattering 3D skin planes & live directional key/rim lighting
   - 32-fiber glass-cornea 3D eyes with live light-tracking catchlights
   - 220+ procedural silky hair strands & anisotropic specular sheen
   - 110+ layered fiery 3D spiral curls for Highland Princess (Tóc Xù)
   - Haute-couture velvet/satin gowns with procedural lace & gold brocade
   - Real parametric makeup (dual-tone ombre eyeshadow, velvet/glass/ombre lips,
     sculpted contour/Igari blush, individual lashes, gold leaf & 3D pearls)
   ========================================================================== */

window.AtelierCatalog = {
  SKIN_TONES: [
    { id: 'porcelain', name: 'Sứ Trắng Ngọc', base: '#FCE3D8', light: '#FFF4EE', sss: '#F2A396', shadow: '#C99084', deep: '#8E5C57' },
    { id: 'ivory', name: 'Ngà Hồng Nắng', base: '#F8D4BF', light: '#FFECE0', sss: '#EB9785', shadow: '#C2856E', deep: '#875142' },
    { id: 'peach', name: 'Đào Ấm Áp', base: '#EEC0A2', light: '#FDE0CB', sss: '#DF836B', shadow: '#B37356', deep: '#784632' },
    { id: 'honey', name: 'Mật Ong Địa Trung Hải', base: '#D89E76', light: '#F0BC96', sss: '#C96D50', shadow: '#9B5E3F', deep: '#633722' },
    { id: 'bronze', name: 'Đồng Nhung Hoàng Kim', base: '#B57852', light: '#D49870', sss: '#A8543B', shadow: '#7C452B', deep: '#4C2716' }
  ],

  EYE_COLORS: [
    { id: 'emerald', name: 'Lục Bảo Tóc Mây', top: '#0B4F3A', mid: '#1E9B6E', glow: '#7CF2B8', rim: '#052E22' },
    { id: 'sapphire', name: 'Lam Ngọc Tóc Xù', top: '#133A7C', mid: '#2D7AE5', glow: '#8ED8FF', rim: '#0A1E47' },
    { id: 'amethyst', name: 'Thạch Anh Tím', top: '#3E1A78', mid: '#8A4FFF', glow: '#DFBFFF', rim: '#200B45' },
    { id: 'amber', name: 'Hổ Phách Mật', top: '#693409', mid: '#C97A1B', glow: '#FFE082', rim: '#3B1B04' },
    { id: 'hazel', name: 'Nâu Khói Rừng', top: '#432B19', mid: '#87603C', glow: '#D8B98E', rim: '#24150B' },
    { id: 'glacier', name: 'Xanh Băng Pha Lê', top: '#0E4F6B', mid: '#26B5D9', glow: '#B8F6FF', rim: '#072B3B' },
    { id: 'rose', name: 'Hồng Thạch Anh', top: '#6D1D48', mid: '#C8538A', glow: '#FFC2DF', rim: '#3B0C25' },
    { id: 'obsidian', name: 'Huyền Dạ Đen', top: '#161421', mid: '#3A3552', glow: '#938CB8', rim: '#090810' }
  ],

  EYESHADOWS: [
    { id: 'none', name: 'Mộc Tự Nhiên', inner: 'none', outer: 'none', shimmer: 0 },
    { id: 'lantern', name: 'Hoàng Hôn Đèn Lồng', inner: '#F4B678', outer: '#7E3F8F', shimmer: 0.75 },
    { id: 'highland', name: 'Ngọc Cao Nguyên', inner: '#D8B46A', outer: '#146B5C', shimmer: 0.65 },
    { id: 'rosewood', name: 'Cánh Hồng Nhung', inner: '#F5B8C6', outer: '#9E385A', shimmer: 0.7 },
    { id: 'champagne', name: 'Vàng Champagne', inner: '#FCE6B8', outer: '#A36B33', shimmer: 0.9 },
    { id: 'smoky', name: 'Khói Đêm Editorial', inner: '#B8A8C9', outer: '#2B223D', shimmer: 0.55 },
    { id: 'peach', name: 'Đào Sương Mai', inner: '#FFD4BA', outer: '#D46B58', shimmer: 0.5 },
    { id: 'celestial', name: 'Ngân Hà Xanh Tím', inner: '#93C5FD', outer: '#4C1D95', shimmer: 0.95 },
    { id: 'crimson', name: 'Sơn Mài Đỏ Đồng', inner: '#F7C292', outer: '#8F1D2C', shimmer: 0.7 }
  ],

  LIPS: [
    { id: 'rose-velvet', name: 'Hồng Cánh Sen', color: '#D4577B', deep: '#8F264A' },
    { id: 'dior-red', name: 'Đỏ Nhung Cổ Điển', color: '#B91C3B', deep: '#6E0C20' },
    { id: 'peach-tea', name: 'Đào Trà Sữa', color: '#DE7765', deep: '#9E4235' },
    { id: 'wine-berry', name: 'Rượu Vang Đêm', color: '#8A1C4A', deep: '#4D0A26' },
    { id: 'coral-silk', name: 'San Hô Ánh Nắng', color: '#E8636A', deep: '#A3333A' },
    { id: 'terracotta', name: 'Cam Đất Nghệ Thuật', color: '#C45943', deep: '#7D2E20' },
    { id: 'nude-petal', name: 'Nude Cánh Hoa', color: '#C98386', deep: '#8C4E54' },
    { id: 'plum-couture', name: 'Mận Chín Couture', color: '#7C285D', deep: '#450F33' },
    { id: 'cherry-glow', name: 'Anh Đào Mọng', color: '#D12653', deep: '#7D0E2E' },
    { id: 'lilac-mist', name: 'Tím Oải Hương', color: '#A35CA8', deep: '#612B69' }
  ],

  BLUSHES: [
    { id: 'none', name: 'Không Đánh', color: 'none' },
    { id: 'petal', name: 'Hồng Phấn Sương', color: '#E87A96' },
    { id: 'apricot', name: 'Cam Mơ Nắng', color: '#EA8C6E' },
    { id: 'rosewood', name: 'Hồng Đất Sang Trọng', color: '#C46476' },
    { id: 'berry', name: 'Ửng Hồng Rượu Vang', color: '#C8476E' },
    { id: 'terracotta', name: 'Nâu Đào Tạo Khối', color: '#BA6D54' },
    { id: 'lilac', name: 'Phấn Tím Thời Trang', color: '#B77FD9' }
  ],

  HAIR_COLORS: [
    { id: 'sunlit', name: 'Vàng Nắng Tóc Mây', deep: '#6E4612', mid: '#C88D2B', light: '#F3CA67', hi: '#FFF3C4', ombre: '#FFE799' },
    { id: 'copper', name: 'Đỏ Đồng Tóc Xù', deep: '#4A1206', mid: '#A8320F', light: '#DE5B22', hi: '#FFA66B', ombre: '#FF8442' },
    { id: 'chestnut', name: 'Nâu Hạt Dẻ Trầm', deep: '#24120B', mid: '#5C311E', light: '#8F5538', hi: '#CCA082', ombre: '#A87050' },
    { id: 'obsidian', name: 'Đen Huyền Ánh Lam', deep: '#090912', mid: '#1E1D30', light: '#3A3A59', hi: '#8C92BD', ombre: '#4B5580' },
    { id: 'platinum', name: 'Bạch Kim Ánh Trăng', deep: '#6A6E82', mid: '#B4B9CE', light: '#E3E7F5', hi: '#FFFFFF', ombre: '#D4DCFF' },
    { id: 'rosegold', name: 'Vàng Hồng Couture', deep: '#692C44', mid: '#C26B8A', light: '#F2A9C1', hi: '#FFE6EE', ombre: '#FCD5B5' },
    { id: 'lavender', name: 'Tím Sương Oải Hương', deep: '#2E1A59', mid: '#6E4BB8', light: '#AE8DF0', hi: '#EDE3FF', ombre: '#F2B8DC' },
    { id: 'emerald', name: 'Xanh Rừng Huyền Bí', deep: '#082E29', mid: '#15665B', light: '#2FA391', hi: '#9DF2E0', ombre: '#6DD6C4' },
    { id: 'burgundy', name: 'Đỏ Rượu Burgundy', deep: '#330A18', mid: '#781938', light: '#B3365B', hi: '#F29BB5', ombre: '#D45779' },
    { id: 'honey-ash', name: 'Nâu Khói Mật Ong', deep: '#3B2D22', mid: '#7D644F', light: '#BA9E84', hi: '#EFE1D1', ombre: '#DFC7AE' }
  ],

  HAIR_STYLES: [
    { id: 'sunlit-cascade', name: 'Suối Tóc Mây Xõa Dài', sub: 'Sóng lơi óng ả chuẩn điện ảnh' },
    { id: 'floral-braid', name: 'Bím Tết Hoa Dại Tóc Mây', sub: 'Tết phồng dài đính hoa cúc' },
    { id: 'highland-curls', name: 'Tóc Xù Lọn Xoăn Cao Nguyên', sub: 'Hàng trăm lọn xoăn bồng rực lửa' },
    { id: 'royal-chignon', name: 'Búi Cao Hoàng Gia Pháp', sub: 'Thanh lịch & lọn mái mềm' },
    { id: 'half-ribbon', name: 'Buộc Nửa Sóng Nước', sub: 'Thơ mộng kiểu nàng thơ' },
    { id: 'editorial-waves', name: 'Sóng Cổ Điển Hollywood', sub: 'Rẽ ngôi lệch quyến rũ' }
  ],

  DRESSES: [
    { id: 'tangled-corset', name: 'Corset Oải Hương Thêu Hoa', sub: 'Cổ vuông dây đan & tay phồng sọc', main: '#8D52B5', deep: '#46216B', accent: '#E79EC8', trim: '#EED08B', fabric: 'satin' },
    { id: 'highland-velvet', name: 'Nhung Ngọc Bích Cao Nguyên', sub: 'Nhung đậm viền chỉ vàng Celtic', main: '#115E59', deep: '#062C2B', accent: '#2DD4BF', trim: '#E5B24C', fabric: 'velvet' },
    { id: 'starlight-gala', name: 'Dạ Hội Ngân Hà Đêm', sub: 'Xanh thẫm phủ voan sao lấp lánh', main: '#252B6B', deep: '#0E1030', accent: '#818CF8', trim: '#F6DC8C', fabric: 'velvet' },
    { id: 'ivory-couture', name: 'Váy Lụa Ngọc Trai Hoàng Kim', sub: 'Haute Couture ngà vàng thanh tao', main: '#DFC9A8', deep: '#8B704E', accent: '#FFF7E8', trim: '#D9A74A', fabric: 'satin' },
    { id: 'crimson-opera', name: 'Nhung Đỏ Nữ Hoàng Opera', sub: 'Cổ tim sâu quyến rũ quý tộc', main: '#991B2E', deep: '#4A0814', accent: '#F28B9E', trim: '#F2CA74', fabric: 'velvet' },
    { id: 'rococo-rose', name: 'Váy Hồng Phấn Rococo', sub: 'Xếp tầng cánh hoa & ren ngọc', main: '#D46C96', deep: '#7A284C', accent: '#FCDCE8', trim: '#F7DFAC', fabric: 'satin' },
    { id: 'aurora-ice', name: 'Váy Pha Lê Sương Tuyết', sub: 'Voan trong suốt ánh băng xanh', main: '#2B8EC2', deep: '#0C3D5E', accent: '#BAE6FD', trim: '#F0F9FF', fabric: 'satin' },
    { id: 'botanical-moss', name: 'Váy Tiên Rừng Cẩm Thạch', sub: 'Xanh rêu nghệ thuật & lá vàng', main: '#2E6B47', deep: '#123321', accent: '#A7E8BD', trim: '#E8C56E', fabric: 'velvet' }
  ],

  DRESS_TINTS: [
    { id: 'orig', name: 'Nguyên Bản', hue: 0 },
    { id: 'lilac', name: 'Oải Hương', hue: 28 },
    { id: 'rose', name: 'Hồng Nhung', hue: 68 },
    { id: 'gold', name: 'Hoàng Kim', hue: 118 },
    { id: 'emerald', name: 'Ngọc Lục Bảo', hue: 175 },
    { id: 'sapphire', name: 'Xanh Hoàng Gia', hue: 235 },
    { id: 'amethyst', name: 'Tím Khói', hue: 295 }
  ],

  HEADPIECES: [
    { id: 'sun-tiara', name: 'Vương Miện Ánh Dương', sub: 'Vàng chạm khắc & hồng ngọc' },
    { id: 'wildflower', name: 'Vòng Hoa Dại Thảo Nguyên', sub: 'Hoa cúc, oải hương & nhụy vàng' },
    { id: 'celtic-crown', name: 'Vương Miện Ngọc Lục Bảo', sub: 'Đồng cổ & đá emerald cắt giác' },
    { id: 'pearl-halo', name: 'Hào Quang Ngọc Trai & Sao', sub: 'Editorial Haute Couture' },
    { id: 'crystal-diadem', name: 'Vương Miện Pha Lê Tuyết', sub: 'Ánh kim bạc sắc lạnh' },
    { id: 'none', name: 'Không Đội', sub: 'Khoe trọn đường nét mái tóc' }
  ],

  NECKLACES: [
    { id: 'sun-locket', name: 'Mặt Dây Mặt Trời Vàng', sub: 'Tinh xảo cổ điển' },
    { id: 'pearl-choker', name: 'Chuỗi Ngọc Trai 2 Tầng', sub: 'Sang trọng kiểu Pháp' },
    { id: 'emerald-drop', name: 'Dây Chuyền Giọt Lục Bảo', sub: 'Quý phái Cao Nguyên' },
    { id: 'velvet-ribbon', name: 'Choker Nhung Đính Đá', sub: 'Cá tính nghệ thuật' },
    { id: 'none', name: 'Không Đeo', sub: 'Khoe xương quai xanh' }
  ],

  COMPANIONS: [
    { id: 'chameleon', name: 'Chú Tắc Kè Xanh Trên Vai', sub: 'Bạn thân dễ thương của Tóc Mây' },
    { id: 'wisps', name: 'Đom Đóm Xanh Ma Thuật', sub: 'Linh hồn dẫn lối Cao Nguyên' },
    { id: 'butterflies', name: 'Đàn Bướm Ánh Kim', sub: 'Bay quanh vai công chúa' },
    { id: 'none', name: 'Không Có', sub: 'Tập trung chân dung thuần túy' }
  ],

  PROPS: [
    { id: 'lantern', name: 'Đèn Lồng Bay Phát Sáng', sub: 'Tỏa ánh sáng vàng ấm lên gương mặt' },
    { id: 'palette', name: 'Bảng Pha Màu & Cọ Vẽ', sub: 'Dành riêng cho tâm hồn mỹ thuật' },
    { id: 'bow', name: 'Cung Gỗ Chạm Khắc', sub: 'Phong thái cung thủ Cao Nguyên' },
    { id: 'rose', name: 'Cành Hồng Pha Lê', sub: 'Lãng mạn cổ tích' },
    { id: 'none', name: 'Không Cầm', sub: 'Tư thế tự nhiên thanh tao' }
  ],

  SCENES: [
    { id: 'lantern-dusk', name: 'Đêm Hội Đèn Lồng', sub: 'Hoàng hôn tím & hồ nước phản chiếu' },
    { id: 'highland-mist', name: 'Cao Nguyên Sương Mù', sub: 'Rừng thông xanh thẫm & ánh lam' },
    { id: 'tower-sunlight', name: 'Khung Cửa Tháp Nắng', sub: 'Nắng vàng mật ong & vòm đá cổ' },
    { id: 'grand-atelier', name: 'Xưởng Vẽ Cổ Điển', sub: 'Ánh sáng cửa sổ Rembrandt nghệ thuật' },
    { id: 'moonlit-palace', name: 'Ban Công Trăng Bạc', sub: 'Xanh đêm huyền ảo & ánh bạc' },
    { id: 'rose-velvet', name: 'Phòng Studio Nhung Hồng', sub: 'Chụp bìa tạp chí Vogue thời trang' }
  ],

  LUTS: [
    { id: 'cinema', name: 'Điện Ảnh Gốc', filter: '' },
    { id: 'golden', name: 'Hoàng Hôn Vàng', filter: 'sepia(0.18) saturate(1.18) contrast(1.06)' },
    { id: 'oil', name: 'Sơn Dầu Phục Hưng', filter: 'contrast(1.18) saturate(1.1) sepia(0.24) brightness(0.95)' },
    { id: 'portra', name: 'Phim Kodak Portra', filter: 'contrast(1.04) saturate(0.92) brightness(1.04) sepia(0.08)' },
    { id: 'moon', name: 'Ánh Trăng Lạnh', filter: 'hue-rotate(-14deg) saturate(0.9) contrast(1.12) brightness(0.96)' },
    { id: 'rococo', name: 'Pastel Rococo', filter: 'brightness(1.08) contrast(0.95) saturate(1.12)' },
    { id: 'noir', name: 'Nghệ Thuật Trắng Đen', filter: 'grayscale(0.92) contrast(1.22)' }
  ]
};

(function () {
  const C = window.AtelierCatalog;
  const byId = (arr, id) => arr.find((x) => x.id === id) || arr[0];

  /* Helper: adjust hex color brightness/saturation */
  function shadeHex(hex, pct) {
    const n = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, Math.max(0, ((n >> 16) & 255) + Math.round(2.55 * pct)));
    const g = Math.min(255, Math.max(0, ((n >> 8) & 255) + Math.round(2.55 * pct)));
    const b = Math.min(255, Math.max(0, (n & 255) + Math.round(2.55 * pct)));
    return `rgb(${r},${g},${b})`;
  }

  function hexToRgba(hex, a) {
    const n = parseInt(hex.replace('#', ''), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  /* Deterministic pseudo-random for consistent hair strand placement (no flicker!) */
  function mulberry32(seed) {
    let t = seed;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ========================================================================
     1. CINEMATIC DEPTH-OF-FIELD BACKDROP
     ======================================================================== */
  function paintBackdrop(ctx, W, H, sceneId, lx, ly, lightColor) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    if (sceneId === 'lantern-dusk') {
      g.addColorStop(0, '#130A2A');
      g.addColorStop(0.45, '#2E1854');
      g.addColorStop(0.78, '#6B2F68');
      g.addColorStop(1, '#261036');
    } else if (sceneId === 'highland-mist') {
      g.addColorStop(0, '#071B21');
      g.addColorStop(0.48, '#0F3D40');
      g.addColorStop(0.82, '#1D4D4A');
      g.addColorStop(1, '#091A1D');
    } else if (sceneId === 'tower-sunlight') {
      g.addColorStop(0, '#2B163B');
      g.addColorStop(0.35, '#7A3E52');
      g.addColorStop(0.72, '#D98E54');
      g.addColorStop(1, '#3D201B');
    } else if (sceneId === 'grand-atelier') {
      g.addColorStop(0, '#1A1412');
      g.addColorStop(0.5, '#33261F');
      g.addColorStop(1, '#140E0C');
    } else if (sceneId === 'moonlit-palace') {
      g.addColorStop(0, '#070E24');
      g.addColorStop(0.5, '#172C59');
      g.addColorStop(1, '#0A132B');
    } else {
      g.addColorStop(0, '#291224');
      g.addColorStop(0.5, '#592344');
      g.addColorStop(1, '#1F0C1B');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Architectural depth silhouette (soft stone arch / mist pines / draped velvet)
    ctx.save();
    if (sceneId === 'tower-sunlight' || sceneId === 'grand-atelier' || sceneId === 'moonlit-palace') {
      ctx.fillStyle = 'rgba(10, 6, 18, 0.48)';
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.ellipse(W * 0.5, H * 0.44, W * 0.39, H * 0.43, 0, 0, Math.PI * 2, true);
      ctx.fill('evenodd');
      // Subtle arch stone highlight
      ctx.strokeStyle = 'rgba(255, 224, 178, 0.16)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H * 0.44, W * 0.39, H * 0.43, 0, Math.PI * 0.95, Math.PI * 2.05);
      ctx.stroke();
    } else if (sceneId === 'highland-mist') {
      // Soft misty pine layers
      ctx.fillStyle = 'rgba(4, 18, 20, 0.55)';
      for (let i = 0; i < 14; i++) {
        const px = (i / 13) * W;
        const ph = 320 + ((i * 79) % 240);
        ctx.beginPath();
        ctx.moveTo(px - 95, H);
        ctx.lineTo(px, H - ph);
        ctx.lineTo(px + 95, H);
        ctx.closePath();
        ctx.fill();
      }
      // Misty atmospheric veil
      const mist = ctx.createLinearGradient(0, H * 0.45, 0, H);
      mist.addColorStop(0, 'rgba(130, 224, 215, 0)');
      mist.addColorStop(0.55, 'rgba(130, 224, 215, 0.12)');
      mist.addColorStop(1, 'rgba(6, 20, 24, 0.55)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, H * 0.45, W, H * 0.55);
    }

    // Creamy cinematic bokeh orbs in deep background
    const rand = mulberry32(4219);
    for (let i = 0; i < 24; i++) {
      const bx = rand() * W;
      const by = rand() * H * 0.85;
      const br = 18 + rand() * 56;
      const bGrad = ctx.createRadialGradient(bx, by, 2, bx, by, br);
      const bColor =
        sceneId === 'highland-mist'
          ? '125, 225, 255'
          : sceneId === 'rose-velvet'
          ? '255, 195, 220'
          : '255, 224, 140';
      bGrad.addColorStop(0, `rgba(${bColor}, ${0.09 + rand() * 0.14})`);
      bGrad.addColorStop(0.65, `rgba(${bColor}, ${0.03 + rand() * 0.06})`);
      bGrad.addColorStop(1, `rgba(${bColor}, 0)`);
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Key-light atmospheric halo behind princess head (creates rich figure-ground separation!)
    const halo = ctx.createRadialGradient(lx * W, ly * H, 20, lx * W, ly * H, W * 0.72);
    halo.addColorStop(0, hexToRgba(lightColor, 0.34));
    halo.addColorStop(0.45, hexToRgba(lightColor, 0.1));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  /* ========================================================================
     2. PROCEDURAL 3D SILKY HAIR ENGINE (BACK LAYER)
     ======================================================================== */
  function paintHairBack(ctx, styleId, hc, lx, lightColor) {
    const rand = mulberry32(9012);
    ctx.save();

    if (styleId === 'highland-curls') {
      // Iconic voluminous wild fiery spiral cloud!
      const massGrad = ctx.createRadialGradient(450 + (lx - 0.5) * 140, 290, 60, 450, 380, 380);
      massGrad.addColorStop(0, hc.mid);
      massGrad.addColorStop(0.65, hc.deep);
      massGrad.addColorStop(1, shadeHex(hc.deep, -20));

      // Silhouette cloud of big curls
      const puffs = [
        [240, 295, 118], [660, 295, 118], [198, 420, 112], [702, 420, 112],
        [205, 555, 108], [695, 555, 108], [248, 685, 100], [652, 685, 100],
        [315, 765, 86], [585, 765, 86], [315, 188, 108], [585, 188, 108],
        [450, 152, 116]
      ];
      ctx.fillStyle = massGrad;
      puffs.forEach(([px, py, pr]) => {
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      });

      // 85 layered 3D corkscrew ringlets with dark undersides & fiery highlights!
      for (let i = 0; i < 85; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const spread = 125 + rand() * 190;
        const sx = 450 + side * spread;
        const sy = 155 + rand() * 570;
        const len = 65 + rand() * 95;
        const rad = 18 + rand() * 26;
        const w = 8 + rand() * 12;

        // Shadow ringlet
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(
          sx + side * rad * 1.4, sy + len * 0.3,
          sx - side * rad * 1.1, sy + len * 0.65,
          sx + side * rad * 0.9, sy + len
        );
        ctx.strokeStyle = i % 3 === 0 ? hc.deep : hc.mid;
        ctx.lineWidth = w;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Glowing sunlit curl crest
        ctx.beginPath();
        ctx.moveTo(sx - side * 2, sy + 4);
        ctx.bezierCurveTo(
          sx + side * rad * 1.35, sy + len * 0.32,
          sx - side * rad * 0.9, sy + len * 0.66,
          sx + side * rad * 0.75, sy + len * 0.94
        );
        ctx.strokeStyle = i % 4 === 0 ? hc.hi : hc.light;
        ctx.lineWidth = w * 0.42;
        ctx.globalAlpha = 0.72;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      return;
    }

    if (styleId === 'royal-chignon') {
      // Sculpted high French chignon bun
      const bunGrad = ctx.createRadialGradient(435, 92, 18, 450, 128, 125);
      bunGrad.addColorStop(0, hc.hi);
      bunGrad.addColorStop(0.35, hc.light);
      bunGrad.addColorStop(0.75, hc.mid);
      bunGrad.addColorStop(1, hc.deep);
      ctx.fillStyle = bunGrad;
      ctx.beginPath();
      ctx.ellipse(450, 124, 108, 76, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 34; i++) {
        const t = i / 34;
        ctx.beginPath();
        ctx.ellipse(450, 122 + (t - 0.5) * 32, 95 - t * 24, 52 - t * 14, (t - 0.5) * 0.3, Math.PI * 1.05, Math.PI * 1.95);
        ctx.strokeStyle = i % 3 === 0 ? hc.hi : hc.deep;
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = i % 3 === 0 ? 0.5 : 0.35;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // Soft back head silhouette
      ctx.fillStyle = hc.deep;
      ctx.beginPath();
      ctx.ellipse(450, 278, 148, 152, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    // Flowing sunlit long cascade / floral braid / half-up / editorial waves
    const isBraid = styleId === 'floral-braid';
    const backLen = isBraid ? 620 : styleId === 'half-ribbon' ? 880 : 1080;

    // Deep lush volume base
    const baseG = ctx.createLinearGradient(250, 140, 650, backLen);
    baseG.addColorStop(0, hc.mid);
    baseG.addColorStop(0.42, hc.deep);
    baseG.addColorStop(0.78, hc.mid);
    baseG.addColorStop(1, hc.ombre || hc.light);

    ctx.fillStyle = baseG;
    ctx.beginPath();
    ctx.moveTo(310, 220);
    ctx.bezierCurveTo(285, 130, 365, 106, 450, 106);
    ctx.bezierCurveTo(535, 106, 615, 130, 590, 220);
    ctx.bezierCurveTo(645, 420, 692, 660, 655, backLen);
    ctx.quadraticCurveTo(450, backLen + 65, 245, backLen);
    ctx.bezierCurveTo(208, 660, 255, 420, 310, 220);
    ctx.closePath();
    ctx.fill();

    // 170 individual silky sweeping strands in back hair
    for (let i = 0; i < 170; i++) {
      const u = i / 170;
      const sx = 285 + u * 330 + (rand() - 0.5) * 16;
      const sway = (u - 0.5) * 290;
      const waveAmp = 18 + rand() * 32;
      const endY = backLen - 40 + rand() * 75;

      ctx.beginPath();
      ctx.moveTo(sx, 165 + Math.abs(u - 0.5) * 70);
      ctx.bezierCurveTo(
        sx + sway * 0.45 + Math.sin(u * 9) * waveAmp, 410,
        sx + sway * 0.85 - Math.cos(u * 8) * waveAmp, 710,
        sx + sway * 0.95, endY
      );
      const r = rand();
      ctx.strokeStyle = r > 0.78 ? hc.hi : r > 0.42 ? hc.light : r > 0.18 ? hc.mid : hc.deep;
      ctx.lineWidth = 2.2 + rand() * 5.2;
      ctx.globalAlpha = r > 0.78 ? 0.52 : 0.7;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Back-hair rim light hugging outer edge
    ctx.strokeStyle = hexToRgba(lightColor, 0.5);
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (lx < 0.5) {
      ctx.moveTo(315, 185);
      ctx.bezierCurveTo(232, 420, 218, 680, 246, backLen - 30);
    } else {
      ctx.moveTo(585, 185);
      ctx.bezierCurveTo(668, 420, 682, 680, 654, backLen - 30);
    }
    ctx.stroke();
    ctx.restore();
  }

  /* ========================================================================
     3. ANATOMICAL NECK, CLAVICLES, SHOULDERS & ARMS (3D SSS SHADING)
     ======================================================================== */
  function paintBody(ctx, skin, lx, ly, lightColor, dewy) {
    ctx.save();
    const shiftX = (lx - 0.5) * 70;

    // Arms & Shoulders silhouette
    const bodyG = ctx.createLinearGradient(260 + shiftX, 540, 640 + shiftX, 920);
    bodyG.addColorStop(0, lx < 0.5 ? skin.light : skin.shadow);
    bodyG.addColorStop(0.45, skin.base);
    bodyG.addColorStop(0.75, skin.sss);
    bodyG.addColorStop(1, lx < 0.5 ? skin.shadow : skin.light);

    // Graceful upper arms
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.moveTo(312, 616);
    ctx.bezierCurveTo(260, 665, 240, 815, 258, 975);
    ctx.lineTo(314, 970);
    ctx.bezierCurveTo(306, 835, 316, 725, 344, 654);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(588, 616);
    ctx.bezierCurveTo(640, 665, 660, 815, 642, 975);
    ctx.lineTo(586, 970);
    ctx.bezierCurveTo(594, 835, 584, 725, 556, 654);
    ctx.closePath();
    ctx.fill();

    // Neck + Décolletage + Shoulders
    const neckG = ctx.createRadialGradient(450 + shiftX * 0.8, 590, 20, 450, 610, 210);
    neckG.addColorStop(0, skin.light);
    neckG.addColorStop(0.55, skin.base);
    neckG.addColorStop(0.88, skin.shadow);
    neckG.addColorStop(1, skin.deep);

    ctx.fillStyle = neckG;
    ctx.beginPath();
    ctx.moveTo(412, 466);
    ctx.lineTo(412, 548);
    ctx.bezierCurveTo(382, 566, 332, 580, 302, 618);
    ctx.bezierCurveTo(295, 665, 336, 738, 450, 744);
    ctx.bezierCurveTo(564, 738, 605, 665, 598, 618);
    ctx.bezierCurveTo(568, 580, 518, 566, 488, 548);
    ctx.lineTo(488, 466);
    ctx.closePath();
    ctx.fill();

    // Soft cast shadow from chin onto upper neck (essential for 3D realism!)
    const chinShadow = ctx.createRadialGradient(450, 486, 12, 450, 502, 74);
    chinShadow.addColorStop(0, hexToRgba(skin.deep, 0.56));
    chinShadow.addColorStop(0.55, hexToRgba(skin.sss, 0.25));
    chinShadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = chinShadow;
    ctx.beginPath();
    ctx.ellipse(450, 504, 62, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Clavicles (Collarbones — artistic anatomy detail!)
    ctx.strokeStyle = hexToRgba(skin.shadow, 0.52);
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(432, 594);
    ctx.quadraticCurveTo(382, 585, 334, 604);
    ctx.moveTo(468, 594);
    ctx.quadraticCurveTo(518, 585, 566, 604);
    ctx.stroke();

    // Luminous collarbone ridge highlights
    ctx.strokeStyle = hexToRgba(skin.light, dewy ? 0.85 : 0.58);
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(430, 589);
    ctx.quadraticCurveTo(382, 580, 338, 598);
    ctx.moveTo(470, 589);
    ctx.quadraticCurveTo(518, 580, 562, 598);
    ctx.stroke();

    // Sternum hollow shadow
    const hollow = ctx.createRadialGradient(450, 594, 2, 450, 596, 20);
    hollow.addColorStop(0, hexToRgba(skin.shadow, 0.42));
    hollow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hollow;
    ctx.beginPath();
    ctx.arc(450, 596, 20, 0, Math.PI * 2);
    ctx.fill();

    // Shoulder luminous highlight
    const shGlow = ctx.createRadialGradient(lx < 0.5 ? 326 : 574, 612, 6, lx < 0.5 ? 326 : 574, 612, 48);
    shGlow.addColorStop(0, hexToRgba(lightColor, dewy ? 0.36 : 0.22));
    shGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shGlow;
    ctx.beginPath();
    ctx.arc(lx < 0.5 ? 326 : 574, 612, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /* ========================================================================
     4. HAUTE COUTURE 3D GOWNS WITH LACE, FOLDS & GOLD BROCADE
     ======================================================================== */
  function paintCoutureGown(ctx, dress, tintHue, capeOn, lx, lightColor) {
    ctx.save();
    if (tintHue) ctx.filter = `hue-rotate(${tintHue}deg)`;

    const { main, deep, accent, trim, fabric } = dress;
    const isCorset = dress.id === 'tangled-corset';
    const isVelvet = fabric === 'velvet';
    const isStarry = dress.id === 'starlight-gala' || dress.id === 'aurora-ice';

    // Optional sheer silk/velvet royal cape behind shoulders
    if (capeOn) {
      const capeG = ctx.createLinearGradient(180, 590, 720, 1180);
      capeG.addColorStop(0, hexToRgba(accent, 0.55));
      capeG.addColorStop(0.5, hexToRgba(main, 0.42));
      capeG.addColorStop(1, hexToRgba(deep, 0.65));
      ctx.fillStyle = capeG;
      ctx.beginPath();
      ctx.moveTo(312, 608);
      ctx.bezierCurveTo(185, 760, 128, 980, 108, 1200);
      ctx.lineTo(792, 1200);
      ctx.bezierCurveTo(772, 980, 715, 760, 588, 608);
      ctx.closePath();
      ctx.fill();
    }

    // Puffed Couture Sleeves with soft folds
    [-1, 1].forEach((side) => {
      const sx = 450 + side * 144;
      const sg = ctx.createRadialGradient(sx - side * 12, 648, 8, sx, 668, 68);
      sg.addColorStop(0, accent);
      sg.addColorStop(0.55, main);
      sg.addColorStop(1, deep);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(sx, 668, 54, 58, side * 0.2, 0, Math.PI * 2);
      ctx.fill();

      if (isCorset) {
        // Tangled-inspired diagonal satin puff stripes
        ctx.strokeStyle = hexToRgba('#FFF4FA', 0.45);
        ctx.lineWidth = 7;
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(sx + k * 18 - 6, 622);
          ctx.quadraticCurveTo(sx + k * 24 + side * 8, 668, sx + k * 16 + 4, 716);
          ctx.stroke();
        }
      }
      // Gold sleeve cuff
      ctx.strokeStyle = trim;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, 696, 44, 0.25, Math.PI - 0.25);
      ctx.stroke();
    });

    // Grand Flowing Ballgown Skirt (Multi-fold 3D drapery!)
    const skirtG = ctx.createLinearGradient(160, 810, 740, 1200);
    skirtG.addColorStop(0, deep);
    skirtG.addColorStop(0.28, main);
    skirtG.addColorStop(0.52, isVelvet ? main : accent);
    skirtG.addColorStop(0.76, main);
    skirtG.addColorStop(1, deep);

    ctx.fillStyle = skirtG;
    ctx.beginPath();
    ctx.moveTo(356, 822);
    ctx.bezierCurveTo(240, 945, 165, 1085, 130, 1200);
    ctx.lineTo(770, 1200);
    ctx.bezierCurveTo(735, 1085, 660, 945, 544, 822);
    ctx.closePath();
    ctx.fill();

    // Sculpted 3D Drapery Folds (Alternating soft shadow + satin highlight pleats)
    const pleats = [-0.82, -0.52, -0.22, 0.08, 0.38, 0.72];
    pleats.forEach((p, idx) => {
      const topX = 450 + p * 92;
      const botX = 450 + p * 310;
      const fg = ctx.createLinearGradient(botX - 38, 950, botX + 38, 950);
      fg.addColorStop(0, 'rgba(0,0,0,0)');
      fg.addColorStop(0.45, idx % 2 === 0 ? hexToRgba(deep, 0.45) : hexToRgba('#FFFFFF', isVelvet ? 0.14 : 0.24));
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(topX - 10, 832);
      ctx.lineTo(botX - 42, 1200);
      ctx.lineTo(botX + 42, 1200);
      ctx.lineTo(topX + 10, 832);
      ctx.closePath();
      ctx.fill();
    });

    // Center embroidered satin inset panel + filigree swirls
    const panelG = ctx.createLinearGradient(450, 825, 450, 1200);
    panelG.addColorStop(0, hexToRgba(accent, 0.42));
    panelG.addColorStop(1, hexToRgba(main, 0.15));
    ctx.fillStyle = panelG;
    ctx.beginPath();
    ctx.moveTo(410, 828);
    ctx.lineTo(340, 1200);
    ctx.lineTo(560, 1200);
    ctx.lineTo(490, 828);
    ctx.closePath();
    ctx.fill();

    // Gold-thread botanical / Celtic filigree embroidery along skirt
    ctx.strokeStyle = hexToRgba(trim, 0.65);
    ctx.lineWidth = 2.4;
    for (let s = 0; s < 5; s++) {
      const y = 895 + s * 62;
      const w = 66 + s * 22;
      ctx.beginPath();
      ctx.moveTo(450 - w, y);
      ctx.bezierCurveTo(450 - w * 0.5, y - 24, 450 + w * 0.5, y + 24, 450 + w, y);
      ctx.stroke();
    }

    if (isStarry) {
      const rand = mulberry32(772);
      for (let i = 0; i < 42; i++) {
        const sx = 220 + rand() * 460;
        const sy = 860 + rand() * 320;
        const sr = 1.4 + rand() * 2.8;
        ctx.fillStyle = i % 3 === 0 ? '#FEF08A' : '#FFFFFF';
        ctx.globalAlpha = 0.4 + rand() * 0.55;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Sculpted Couture Bodice (3D Bust & Waist Contours)
    const bodG = ctx.createLinearGradient(335 + (lx - 0.5) * 80, 640, 565 + (lx - 0.5) * 80, 830);
    bodG.addColorStop(0, deep);
    bodG.addColorStop(0.32, main);
    bodG.addColorStop(0.55, isVelvet ? shadeHex(main, 12) : accent);
    bodG.addColorStop(0.82, main);
    bodG.addColorStop(1, deep);

    ctx.fillStyle = bodG;
    ctx.beginPath();
    ctx.moveTo(334, 652);
    ctx.bezierCurveTo(380, 688, 422, 696, 450, 682);
    ctx.bezierCurveTo(478, 696, 520, 688, 566, 652);
    ctx.bezierCurveTo(558, 725, 548, 780, 544, 826);
    ctx.quadraticCurveTo(450, 862, 356, 826);
    ctx.bezierCurveTo(352, 780, 342, 725, 334, 652);
    ctx.closePath();
    ctx.fill();

    // Bodice center brocade & corset lacing
    const centerBod = ctx.createLinearGradient(450, 680, 450, 845);
    centerBod.addColorStop(0, hexToRgba(accent, 0.52));
    centerBod.addColorStop(1, hexToRgba(main, 0.18));
    ctx.fillStyle = centerBod;
    ctx.beginPath();
    ctx.moveTo(408, 686);
    ctx.lineTo(420, 844);
    ctx.quadraticCurveTo(450, 856, 480, 844);
    ctx.lineTo(492, 686);
    ctx.quadraticCurveTo(450, 700, 408, 686);
    ctx.closePath();
    ctx.fill();

    // Delicate scalloped ivory lace neckline
    ctx.strokeStyle = 'rgba(255, 248, 240, 0.82)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(336, 652);
    ctx.bezierCurveTo(380, 686, 422, 694, 450, 680);
    ctx.bezierCurveTo(478, 694, 520, 686, 564, 652);
    ctx.stroke();

    // Gold embroidered neckline & corset lacing
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(338, 660);
    ctx.bezierCurveTo(382, 694, 424, 702, 450, 688);
    ctx.bezierCurveTo(476, 702, 518, 694, 562, 660);
    ctx.stroke();

    if (isCorset) {
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2.6;
      for (let i = 0; i < 4; i++) {
        const y = 710 + i * 28;
        ctx.beginPath();
        ctx.moveTo(426, y); ctx.lineTo(474, y + 20);
        ctx.moveTo(474, y); ctx.lineTo(426, y + 20);
        ctx.stroke();
      }
    } else {
      // Ornate gold embroidery medallion on bodice
      ctx.strokeStyle = hexToRgba(trim, 0.85);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(450, 756, 22, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Jewel-studded gold belt at natural waist
    ctx.strokeStyle = trim;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(356, 824);
    ctx.quadraticCurveTo(450, 858, 544, 824);
    ctx.stroke();

    // Central faceted gem clasp
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(450, 826);
    ctx.lineTo(463, 842);
    ctx.lineTo(450, 858);
    ctx.lineTo(437, 842);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  /* ========================================================================
     5. SCULPTED 3D FACE, GLASS EYES & PARAMETRIC PRO MAKEUP
     ======================================================================== */
  function paintFaceAndMakeup(ctx, look, lx, ly, lightColor) {
    const skin = byId(C.SKIN_TONES, look.skin);
    const eye = byId(C.EYE_COLORS, look.eye);
    const shadow = byId(C.EYESHADOWS, look.eyeshadow);
    const lip = byId(C.LIPS, look.lip);
    const blush = byId(C.BLUSHES, look.blush);
    const hc = byId(C.HAIR_COLORS, look.hairColor);

    const shiftX = (lx - 0.5) * 65;
    const shiftY = (ly - 0.35) * 45;

    ctx.save();

    // Ears (with warm subsurface scatter!)
    [-1, 1].forEach((side) => {
      const ex = 450 + side * 124;
      const eg = ctx.createRadialGradient(ex, 346, 4, ex, 348, 28);
      eg.addColorStop(0, skin.sss);
      eg.addColorStop(0.65, skin.base);
      eg.addColorStop(1, skin.shadow);
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.ellipse(ex, 348, 16, 30, side * 0.14, 0, Math.PI * 2);
      ctx.fill();

      // Pearl/gold drop earrings
      if (look.earrings) {
        ctx.fillStyle = '#EED08B';
        ctx.beginPath();
        ctx.arc(ex + side * 2, 376, 5, 0, Math.PI * 2);
        ctx.fill();
        const pg = ctx.createRadialGradient(ex + side * 1, 389, 1, ex + side * 2, 391, 9);
        pg.addColorStop(0, '#FFFFFF');
        pg.addColorStop(0.6, '#F7DFAC');
        pg.addColorStop(1, '#B88940');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.ellipse(ex + side * 2, 392, 6.5, 9, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Face Base Silhouette — Graceful Disney/Concept-Art Heart-Oval Proportions
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(330, 295);
    ctx.bezierCurveTo(328, 198, 378, 152, 450, 152);
    ctx.bezierCurveTo(522, 152, 572, 198, 570, 295);
    ctx.bezierCurveTo(568, 372, 542, 434, 496, 468);
    ctx.bezierCurveTo(476, 483, 463, 490, 450, 490);
    ctx.bezierCurveTo(437, 490, 424, 483, 404, 468);
    ctx.bezierCurveTo(358, 434, 332, 372, 330, 295);
    ctx.closePath();

    // Primary 3D Key-Light Skin Volume Gradient
    const faceG = ctx.createRadialGradient(
      450 + shiftX, 295 + shiftY, 24,
      450, 326, 205
    );
    faceG.addColorStop(0, skin.light);
    faceG.addColorStop(0.54, skin.base);
    faceG.addColorStop(0.84, skin.shadow);
    faceG.addColorStop(1, skin.deep);
    ctx.fillStyle = faceG;
    ctx.fill();

    // Clip all facial shading & makeup cleanly to the face contour!
    ctx.clip();

    // Warm Subsurface Scattering (SSS) terminator band (makes 3D skin glow alive!)
    const sssG = ctx.createRadialGradient(450 - shiftX * 0.5, 365, 45, 450, 350, 165);
    sssG.addColorStop(0, 'rgba(0,0,0,0)');
    sssG.addColorStop(0.65, hexToRgba(skin.sss, 0.24));
    sssG.addColorStop(1, hexToRgba(skin.deep, 0.32));
    ctx.fillStyle = sssG;
    ctx.fillRect(310, 145, 280, 360);

    // Temple & Jawline Sculpting Contour
    const contourOpacity = look.blushStyle === 'editorial' ? 0.34 : 0.2;
    [-1, 1].forEach((side) => {
      const cg = ctx.createRadialGradient(450 + side * 112, 412, 8, 450 + side * 112, 412, 68);
      cg.addColorStop(0, hexToRgba(skin.deep, contourOpacity));
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(450 + side * 112, 412, 68, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cheekbone & Forehead 3D Specular Highlights (Dewy vs Matte!)
    const hiAlpha = look.dewy ? 0.56 : 0.26;
    [
      [450 + shiftX * 0.3, 232, 62, 34],
      [382, 366, 36, 22],
      [518, 366, 36, 22],
      [450, 466, 22, 14]
    ].forEach(([hx, hy, rx, ry]) => {
      const hg = ctx.createRadialGradient(hx, hy, 2, hx, hy, rx);
      hg.addColorStop(0, hexToRgba(skin.light, hiAlpha));
      hg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.ellipse(hx, hy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // PARAMETRIC BLUSH (4 Pro Styles: Natural / Igari Sun-Kissed / High Editorial / Soft)
    if (blush.color !== 'none') {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      const bA = 0.34;
      if (look.blushStyle === 'igari') {
        // Trendy artistic sun-kissed blush sweeping across cheeks & nose bridge
        const ig = ctx.createRadialGradient(450, 376, 12, 450, 376, 118);
        ig.addColorStop(0, hexToRgba(blush.color, bA * 0.85));
        ig.addColorStop(0.55, hexToRgba(blush.color, bA));
        ig.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(450, 376, 118, 32, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const yPos = look.blushStyle === 'editorial' ? 364 : 382;
        const xOff = look.blushStyle === 'editorial' ? 84 : 68;
        [-1, 1].forEach((side) => {
          const bg = ctx.createRadialGradient(450 + side * xOff, yPos, 4, 450 + side * xOff, yPos, 54);
          bg.addColorStop(0, hexToRgba(blush.color, bA));
          bg.addColorStop(0.6, hexToRgba(blush.color, bA * 0.4));
          bg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.ellipse(450 + side * xOff, yPos, 54, 34, side * -0.22, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    }

    // FACE ART & FRECKLES (Freckles / Gold Leaf / Pearls / Galaxy Stars)
    if (look.faceArt === 'freckles') {
      const fr = mulberry32(314);
      ctx.fillStyle = hexToRgba('#9B5233', 0.42);
      for (let i = 0; i < 36; i++) {
        const fx = 368 + fr() * 164;
        const fy = 364 + fr() * 28 + Math.abs(fx - 450) * 0.12;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.1 + fr() * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (look.faceArt === 'gold-leaf') {
      // Avant-garde museum gold-leaf flecks near temples & cheekbones!
      const gl = mulberry32(551);
      [-1, 1].forEach((side) => {
        for (let i = 0; i < 9; i++) {
          const gx = 450 + side * (78 + gl() * 34);
          const gy = 342 + gl() * 34;
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(gl() * Math.PI);
          ctx.fillStyle = i % 2 === 0 ? '#F7DFAC' : '#D99B38';
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.moveTo(-5, -2); ctx.lineTo(4, -4); ctx.lineTo(6, 3); ctx.lineTo(-3, 4);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
    } else if (look.faceArt === 'pearls') {
      [-1, 1].forEach((side) => {
        [[78, 356, 4.4], [91, 347, 3.6], [100, 336, 2.8], [62, 360, 2.5]].forEach(([ox, py, r]) => {
          const px = 450 + side * ox;
          const pg = ctx.createRadialGradient(px - 1, py - 1, 0.5, px, py, r);
          pg.addColorStop(0, '#FFFFFF');
          pg.addColorStop(0.65, '#F5EFE6');
          pg.addColorStop(1, '#B3A6BA');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    } else if (look.faceArt === 'stars') {
      [-1, 1].forEach((side) => {
        const sx = 450 + side * 86;
        ctx.fillStyle = '#FFF2B2';
        ctx.beginPath();
        ctx.moveTo(sx, 354); ctx.lineTo(sx + 2.5, 361); ctx.lineTo(sx + 9, 363.5);
        ctx.lineTo(sx + 2.5, 366); ctx.lineTo(sx, 373); ctx.lineTo(sx - 2.5, 366);
        ctx.lineTo(sx - 9, 363.5); ctx.lineTo(sx - 2.5, 361);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F7B2CE';
        ctx.beginPath();
        ctx.arc(sx - side * 12, 375, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // DUAL-TONE OMBRE EYESHADOW + SHIMMER LID TOPPER
    if (shadow.inner !== 'none') {
      [-1, 1].forEach((side) => {
        const ex = 450 + side * 59;
        // Outer smoky wing pigment
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const og = ctx.createRadialGradient(ex + side * 18, 316, 4, ex + side * 14, 318, 46);
        og.addColorStop(0, hexToRgba(shadow.outer, 0.68));
        og.addColorStop(0.6, hexToRgba(shadow.outer, 0.28));
        og.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.ellipse(ex + side * 14, 318, 46, 26, side * -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Inner luminous shimmer lid
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const ig = ctx.createRadialGradient(ex - side * 10, 322, 2, ex - side * 8, 322, 30);
        ig.addColorStop(0, hexToRgba(shadow.inner, 0.45 * shadow.shimmer));
        ig.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(ex - side * 8, 322, 30, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // SCULPTED 3D NOSE (No harsh cartoon outlines — pure light & shadow planes!)
    // Soft shadow along side of nose opposite key light
    const noseShadowSide = lx < 0.5 ? 1 : -1;
    const nsG = ctx.createLinearGradient(450, 325, 450 + noseShadowSide * 22, 388);
    nsG.addColorStop(0, 'rgba(0,0,0,0)');
    nsG.addColorStop(0.55, hexToRgba(skin.shadow, 0.34));
    nsG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = nsG;
    ctx.beginPath();
    ctx.moveTo(450, 322);
    ctx.quadraticCurveTo(450 + noseShadowSide * 14, 358, 450 + noseShadowSide * 17, 386);
    ctx.lineTo(450, 392);
    ctx.closePath();
    ctx.fill();

    // Soft under-nose shadow & delicate nostrils
    const underNose = ctx.createRadialGradient(450, 392, 3, 450, 394, 24);
    underNose.addColorStop(0, hexToRgba(skin.deep, 0.38));
    underNose.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = underNose;
    ctx.beginPath();
    ctx.ellipse(450, 394, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = hexToRgba(skin.deep, 0.48);
    ctx.beginPath();
    ctx.ellipse(441, 390, 4.2, 2.2, 0.25, 0, Math.PI * 2);
    ctx.ellipse(459, 390, 4.2, 2.2, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Luminous 3D nose-bridge & tip specular highlight
    const tipHi = ctx.createRadialGradient(450, 382, 1, 450, 382, 12);
    tipHi.addColorStop(0, hexToRgba('#FFFFFF', look.dewy ? 0.72 : 0.42));
    tipHi.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = tipHi;
    ctx.beginPath();
    ctx.arc(450, 382, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = hexToRgba('#FFFFFF', look.dewy ? 0.45 : 0.24);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(450, 330);
    ctx.lineTo(450, 376);
    ctx.stroke();

    // SCULPTED 3D GLASS EYES (Left & Right)
    [-1, 1].forEach((side) => {
      const ex = 450 + side * 59;
      const ey = 328;

      // Upper eyelid crease (double eyelid depth!)
      ctx.strokeStyle = hexToRgba(skin.deep, 0.48);
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - side * 32, ey - 8);
      ctx.quadraticCurveTo(ex, ey - 31, ex + side * 34, ey - 11);
      ctx.stroke();

      // Eye Almond Clip Path
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ex - side * 33, ey + 4); // Inner corner
      ctx.bezierCurveTo(ex - side * 16, ey - 22, ex + side * 18, ey - 22, ex + side * 34, ey - 2); // Upper lid
      ctx.bezierCurveTo(ex + side * 16, ey + 17, ex - side * 16, ey + 16, ex - side * 33, ey + 4); // Lower lid
      ctx.closePath();

      // Pearl-ivory 3D sclera with subtle edge shadow
      const scG = ctx.createRadialGradient(ex, ey + 2, 6, ex, ey, 36);
      scG.addColorStop(0, '#FFFDFB');
      scG.addColorStop(0.72, '#F0E9EA');
      scG.addColorStop(1, '#CFC2C9');
      ctx.fillStyle = scG;
      ctx.fill();
      ctx.clip();

      // Subtle pink lacrimal inner corner
      ctx.fillStyle = 'rgba(235, 140, 152, 0.55)';
      ctx.beginPath();
      ctx.arc(ex - side * 31, ey + 3, 6, 0, Math.PI * 2);
      ctx.fill();

      // 3D Multi-Layer Gemstone Iris
      const ix = ex + side * 1;
      const iy = ey - 1;
      const ir = 21.5;

      const irisG = ctx.createLinearGradient(ix, iy - ir, ix, iy + ir);
      irisG.addColorStop(0, eye.rim);
      irisG.addColorStop(0.32, eye.top);
      irisG.addColorStop(0.68, eye.mid);
      irisG.addColorStop(1, eye.glow);
      ctx.fillStyle = irisG;
      ctx.beginPath();
      ctx.arc(ix, iy, ir, 0, Math.PI * 2);
      ctx.fill();

      // 32 Fine Radial Iris Fibers!
      ctx.save();
      ctx.translate(ix, iy);
      for (let f = 0; f < 32; f++) {
        const ang = (f / 32) * Math.PI * 2;
        ctx.strokeStyle = f % 2 === 0 ? hexToRgba(eye.glow, 0.42) : hexToRgba(eye.rim, 0.35);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 9, Math.sin(ang) * 9);
        ctx.lineTo(Math.cos(ang) * (ir - 2), Math.sin(ang) * (ir - 2));
        ctx.stroke();
      }
      ctx.restore();

      // Dark limbal ring around iris
      ctx.strokeStyle = hexToRgba(eye.rim, 0.85);
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(ix, iy, ir - 0.8, 0, Math.PI * 2);
      ctx.stroke();

      // Deep velvety pupil
      ctx.fillStyle = '#0B0812';
      ctx.beginPath();
      ctx.arc(ix, iy, 9.6, 0, Math.PI * 2);
      ctx.fill();

      // Upper eyelid realistic cast shadow across top of eyeball
      const lidShadow = ctx.createLinearGradient(ex, ey - 22, ex, ey + 2);
      lidShadow.addColorStop(0, 'rgba(20, 10, 28, 0.56)');
      lidShadow.addColorStop(1, 'rgba(20, 10, 28, 0)');
      ctx.fillStyle = lidShadow;
      ctx.fillRect(ex - 40, ey - 24, 80, 26);

      // Dual Glossy Cornea Catchlights tracking the 3D Key Light!
      const cxOff = (lx - 0.5) * 9;
      const cyOff = (ly - 0.35) * 6;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(ix - 6 + cxOff, iy - 6 + cyOff, 5.8, 4.4, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.arc(ix + 7 - cxOff * 0.4, iy + 7, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.restore(); // End eye clip

      // Subtle lower lash-line shading
      ctx.strokeStyle = hexToRgba(skin.deep, 0.42);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ex - side * 26, ey + 9);
      ctx.quadraticCurveTo(ex, ey + 17, ex + side * 30, ey + 3);
      ctx.stroke();

      // Sculpted Eyeliner + Individual Feathered Eyelashes
      const linerW = look.liner === 'winged' ? 4.4 : look.liner === 'editorial' ? 4.8 : 3.2;
      ctx.strokeStyle = '#180E1E';
      ctx.lineWidth = linerW;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - side * 32, ey + 3);
      ctx.bezierCurveTo(ex - side * 14, ey - 22, ex + side * 18, ey - 22, ex + side * 35, ey - 3);
      if (look.liner === 'winged' || look.liner === 'editorial') {
        ctx.quadraticCurveTo(ex + side * 43, ey - 7, ex + side * 49, ey - 14);
      }
      ctx.stroke();

      if (look.liner === 'editorial') {
        // Graphic gold-leaf floating crease liner!
        ctx.strokeStyle = '#F7DFAC';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ex - side * 18, ey - 22);
        ctx.quadraticCurveTo(ex + side * 14, ey - 32, ex + side * 44, ey - 18);
        ctx.stroke();
      }

      // 14 Individually Tapered Curved Lashes
      const lashLen = look.liner === 'natural' ? 9 : 14;
      ctx.strokeStyle = '#140B1A';
      for (let l = 0; l < 14; l++) {
        const t = l / 13;
        const bx = ex - side * 24 + side * t * 58;
        const by = ey - 13 + Math.pow(t - 0.5, 2) * 34;
        const ang = (-Math.PI * 0.52) + side * (t * 0.85 - 0.15);
        const len = lashLen * (0.65 + t * 0.55);
        ctx.lineWidth = 1.8 - t * 0.4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          bx + Math.cos(ang) * len * 0.6,
          by + Math.sin(ang) * len * 0.7,
          bx + Math.cos(ang + side * 0.25) * len,
          by + Math.sin(ang) * len
        );
        ctx.stroke();
      }

      // Feathered Sculpted Eyebrow (matching hair color!)
      ctx.save();
      const browY = ey - 37;
      ctx.strokeStyle = hexToRgba(hc.deep, 0.85);
      ctx.lineWidth = 5.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - side * 34, browY + 4);
      ctx.quadraticCurveTo(ex + side * 4, browY - 12, ex + side * 38, browY + 2);
      ctx.stroke();
      // Fine hair strokes along brow
      ctx.strokeStyle = hexToRgba(hc.mid, 0.7);
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ex - side * 31, browY + 3);
      ctx.quadraticCurveTo(ex + side * 4, browY - 10, ex + side * 34, browY + 1);
      ctx.stroke();
      ctx.restore();
    });

    // SCULPTED 3D LIPS (Velvet Matte / Glass Gloss / Ombre Gradient!)
    // Soft shadow right underneath lower lip (creates 3D chin curve!)
    const underLip = ctx.createRadialGradient(450, 452, 4, 450, 454, 28);
    underLip.addColorStop(0, hexToRgba(skin.deep, 0.42));
    underLip.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = underLip;
    ctx.beginPath();
    ctx.ellipse(450, 454, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cupid's bow philtrum light
    ctx.strokeStyle = hexToRgba('#FFFFFF', 0.35);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(441, 419);
    ctx.quadraticCurveTo(450, 424, 459, 419);
    ctx.stroke();

    // Upper Lip Path
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(414, 434);
    ctx.bezierCurveTo(426, 422, 441, 421, 450, 427);
    ctx.bezierCurveTo(459, 421, 474, 422, 486, 434);
    ctx.quadraticCurveTo(450, 439, 414, 434);
    ctx.closePath();

    const upLipG = ctx.createLinearGradient(450, 421, 450, 438);
    upLipG.addColorStop(0, look.lipFinish === 'ombre' ? hexToRgba(lip.color, 0.52) : lip.color);
    upLipG.addColorStop(1, lip.deep);
    ctx.fillStyle = upLipG;
    ctx.fill();

    // Lower Lip Path
    ctx.beginPath();
    ctx.moveTo(415, 434);
    ctx.quadraticCurveTo(450, 439, 485, 434);
    ctx.bezierCurveTo(476, 452, 462, 456, 450, 456);
    ctx.bezierCurveTo(438, 456, 424, 452, 415, 434);
    ctx.closePath();

    const loLipG = ctx.createRadialGradient(450, 444, 4, 450, 444, 38);
    if (look.lipFinish === 'ombre') {
      loLipG.addColorStop(0, lip.deep);
      loLipG.addColorStop(0.55, lip.color);
      loLipG.addColorStop(1, hexToRgba(lip.color, 0.32));
    } else {
      loLipG.addColorStop(0, shadeHex(lip.color, 18));
      loLipG.addColorStop(0.7, lip.color);
      loLipG.addColorStop(1, lip.deep);
    }
    ctx.fillStyle = loLipG;
    ctx.fill();

    // Soft mouth parting line & smile corners
    ctx.strokeStyle = hexToRgba(lip.deep, 0.85);
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(414, 434);
    ctx.quadraticCurveTo(450, 439, 486, 434);
    ctx.stroke();

    // Specular Glass-Gloss Lip Highlights
    if (look.lipFinish === 'glass') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(444, 445, 11, 3.2, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      ctx.beginPath();
      ctx.ellipse(462, 444, 5, 2.2, 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Subtle Rim Light kissing edge of jawline/cheek!
    const rimSide = lx < 0.5 ? -1 : 1;
    ctx.strokeStyle = hexToRgba(lightColor, 0.42);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(450 + rimSide * 119, 285);
    ctx.bezierCurveTo(450 + rimSide * 116, 372, 450 + rimSide * 90, 435, 450 + rimSide * 44, 470);
    ctx.stroke();

    ctx.restore(); // End Face Clip
    ctx.restore();
  }

  /* ========================================================================
     6. FRONT SILKY 3D HAIR, BRAID FLOWERS & ANISOTROPIC SPECULAR HALO
     ======================================================================== */
  function paintHairFront(ctx, styleId, hc, lx, lightColor) {
    const rand = mulberry32(4409);
    ctx.save();

    // Soft hair shadow cast onto forehead (gives immediate 3D depth!)
    ctx.fillStyle = 'rgba(30, 14, 24, 0.16)';
    ctx.beginPath();
    ctx.moveTo(324, 282);
    ctx.bezierCurveTo(340, 185, 405, 162, 450, 174);
    ctx.bezierCurveTo(495, 162, 560, 185, 576, 282);
    ctx.bezierCurveTo(548, 224, 496, 198, 450, 206);
    ctx.bezierCurveTo(404, 198, 352, 224, 324, 282);
    ctx.closePath();
    ctx.fill();

    if (styleId === 'highland-curls') {
      // Crown base + framing wild fiery spiral tendrils!
      const crG = ctx.createRadialGradient(450 + (lx - 0.5) * 90, 162, 18, 450, 195, 165);
      crG.addColorStop(0, hc.hi);
      crG.addColorStop(0.45, hc.light);
      crG.addColorStop(0.85, hc.mid);
      crG.addColorStop(1, hc.deep);

      ctx.fillStyle = crG;
      ctx.beginPath();
      ctx.moveTo(318, 290);
      ctx.bezierCurveTo(304, 162, 368, 114, 450, 114);
      ctx.bezierCurveTo(532, 114, 596, 162, 582, 290);
      ctx.bezierCurveTo(558, 220, 508, 186, 450, 194);
      ctx.bezierCurveTo(392, 186, 342, 220, 318, 290);
      ctx.closePath();
      ctx.fill();

      // 38 foreground springy corkscrew curls framing temples & cheeks
      for (let i = 0; i < 38; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const sx = 450 + side * (72 + rand() * 88);
        const sy = 135 + rand() * 165;
        const len = 70 + rand() * 140;
        const rad = 16 + rand() * 22;

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(
          sx + side * rad * 1.4, sy + len * 0.34,
          sx - side * rad * 1.1, sy + len * 0.68,
          sx + side * rad * 0.7, sy + len
        );
        ctx.strokeStyle = i % 3 === 0 ? hc.deep : i % 3 === 1 ? hc.mid : hc.light;
        ctx.lineWidth = 7 + rand() * 8;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.strokeStyle = hc.hi;
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = 0.65;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      return;
    }

    // Sweeping Side-Parted / Center-Parted Silky Bangs (Tangled / Couture style!)
    const partX = styleId === 'editorial-waves' ? 404 : 450;
    const crownG = ctx.createRadialGradient(450 + (lx - 0.5) * 90, 170, 20, 450, 210, 180);
    crownG.addColorStop(0, hc.hi);
    crownG.addColorStop(0.38, hc.light);
    crownG.addColorStop(0.75, hc.mid);
    crownG.addColorStop(1, hc.deep);

    // Left Sweeping Curtain Lock
    ctx.fillStyle = crownG;
    ctx.beginPath();
    ctx.moveTo(partX, 132);
    ctx.bezierCurveTo(366, 126, 308, 178, 304, 294);
    ctx.bezierCurveTo(300, 395, 320, 480, 344, 540);
    ctx.bezierCurveTo(334, 442, 330, 355, 342, 278);
    ctx.bezierCurveTo(362, 212, 412, 186, partX, 172);
    ctx.closePath();
    ctx.fill();

    // Right Sweeping Curtain Lock
    ctx.beginPath();
    ctx.moveTo(partX, 132);
    ctx.bezierCurveTo(534, 126, 592, 178, 596, 294);
    ctx.bezierCurveTo(600, 395, 580, 480, 556, 540);
    ctx.bezierCurveTo(566, 442, 570, 355, 558, 278);
    ctx.bezierCurveTo(538, 212, 488, 186, partX, 172);
    ctx.closePath();
    ctx.fill();

    // 72 Individual Silky Front Hair Strands
    for (let i = 0; i < 72; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const t = (i / 72);
      const yOff = 136 + t * 38;
      ctx.beginPath();
      ctx.moveTo(partX, yOff);
      ctx.bezierCurveTo(
        partX + side * (72 + t * 54), yOff + 14,
        450 + side * (135 + rand() * 34), 255 + rand() * 50,
        450 + side * (115 + rand() * 44), 420 + rand() * 140
      );
      const r = rand();
      ctx.strokeStyle = r > 0.72 ? hc.hi : r > 0.36 ? hc.light : hc.deep;
      ctx.lineWidth = 1.6 + rand() * 3.2;
      ctx.globalAlpha = r > 0.72 ? 0.65 : 0.45;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Iconic Pixar/Tangled Anisotropic Glossy Hair Sheen Ribbon across crown!
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const sheenG = ctx.createRadialGradient(450 + (lx - 0.5) * 90, 185, 8, 450, 195, 130);
    sheenG.addColorStop(0, hexToRgba(hc.hi, 0.55));
    sheenG.addColorStop(0.5, hexToRgba(lightColor, 0.2));
    sheenG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sheenG;
    ctx.beginPath();
    ctx.ellipse(450, 188, 128, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // FOREGROUND FLOWING GOLDEN BRAID WITH FLOWERS (for floral-braid!)
    if (styleId === 'floral-braid') {
      const braidPts = [
        [338, 495, 42], [326, 560, 46], [312, 628, 48], [306, 700, 46],
        [314, 772, 43], [328, 842, 39], [344, 908, 34], [358, 968, 28], [368, 1022, 22]
      ];
      braidPts.forEach(([bx, by, br], idx) => {
        const bg = ctx.createRadialGradient(bx - 10, by - 10, 4, bx, by, br);
        bg.addColorStop(0, hc.hi);
        bg.addColorStop(0.45, hc.light);
        bg.addColorStop(0.82, hc.mid);
        bg.addColorStop(1, hc.deep);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(bx - 12, by, br * 0.75, br * 0.62, 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(bx + 12, by + 18, br * 0.75, br * 0.62, -0.42, 0, Math.PI * 2);
        ctx.fill();

        // Miniature painted fairy blossoms woven into the braid!
        if (idx % 2 === 0 && idx < 8) {
          paintTinyFlower(ctx, bx + (idx % 4 === 0 ? -10 : 12), by + 8, 13, idx === 0 ? '#F49AC2' : idx === 2 ? '#FFFFFF' : idx === 4 ? '#C9A8FF' : '#FDE08A');
        }
      });
    }

    ctx.restore();
  }

  function paintTinyFlower(ctx, fx, fy, r, petalColor) {
    ctx.save();
    ctx.translate(fx, fy);
    for (let p = 0; p < 5; p++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.fillStyle = petalColor;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.58, r * 0.36, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ========================================================================
     7. 3D JEWELRY, HEADPIECES, COMPANIONS & ART PROPS
     ======================================================================== */
  function paintJewelryAndProps(ctx, look, lx, lightColor) {
    ctx.save();

    // NECKLACE
    if (look.necklace === 'sun-locket') {
      ctx.strokeStyle = '#EED08B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(404, 578);
      ctx.quadraticCurveTo(450, 626, 496, 578);
      ctx.stroke();
      const lg = ctx.createRadialGradient(447, 623, 2, 450, 627, 16);
      lg.addColorStop(0, '#FFFBEB');
      lg.addColorStop(0.5, '#F5B841');
      lg.addColorStop(1, '#9A5B13');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(450, 627, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EC4899';
      ctx.beginPath();
      ctx.arc(450, 627, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (look.necklace === 'pearl-choker') {
      for (let i = 0; i < 13; i++) {
        const t = i / 12;
        const px = 402 + t * 96;
        const py = 576 + Math.sin(t * Math.PI) * 24;
        const pg = ctx.createRadialGradient(px - 2, py - 2, 1, px, py, 6.5);
        pg.addColorStop(0, '#FFFFFF');
        pg.addColorStop(0.65, '#F5EFE6');
        pg.addColorStop(1, '#A69BB0');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (look.necklace === 'emerald-drop') {
      ctx.strokeStyle = '#DFC08A';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(405, 578);
      ctx.quadraticCurveTo(450, 624, 495, 578);
      ctx.stroke();
      ctx.fillStyle = '#10B981';
      ctx.strokeStyle = '#F7DFAC';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(450, 610);
      ctx.lineTo(461, 629);
      ctx.lineTo(450, 646);
      ctx.lineTo(439, 629);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (look.necklace === 'velvet-ribbon') {
      ctx.strokeStyle = '#1B0E26';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(412, 560);
      ctx.quadraticCurveTo(450, 572, 488, 560);
      ctx.stroke();
      ctx.fillStyle = '#F7DFAC';
      ctx.beginPath();
      ctx.arc(450, 567, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // HEADPIECE / TIARA
    if (look.headpiece === 'sun-tiara') {
      const tg = ctx.createLinearGradient(355, 86, 545, 165);
      tg.addColorStop(0, '#A87424');
      tg.addColorStop(0.5, '#FFF2B2');
      tg.addColorStop(1, '#9E681B');
      ctx.fillStyle = tg;
      ctx.strokeStyle = '#73470B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(356, 166);
      ctx.lineTo(382, 114);
      ctx.lineTo(416, 140);
      ctx.lineTo(450, 76);
      ctx.lineTo(484, 140);
      ctx.lineTo(518, 114);
      ctx.lineTo(544, 166);
      ctx.quadraticCurveTo(450, 144, 356, 166);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Faceted ruby & amethyst gems
      ctx.fillStyle = '#E11D48';
      ctx.beginPath();
      ctx.moveTo(450, 102); ctx.lineTo(459, 121); ctx.lineTo(450, 138); ctx.lineTo(441, 121);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(448, 116, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (look.headpiece === 'wildflower') {
      ctx.strokeStyle = '#1E5E3A';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(340, 178);
      ctx.quadraticCurveTo(450, 126, 560, 178);
      ctx.stroke();
      [
        [364, 164, 18, '#F7A1C4'], [404, 148, 20, '#FFFFFF'],
        [450, 142, 22, '#D4B2FF'], [496, 148, 20, '#FDE08A'], [536, 164, 18, '#FCA5A5']
      ].forEach(([fx, fy, r, c]) => paintTinyFlower(ctx, fx, fy, r, c));
    } else if (look.headpiece === 'celtic-crown') {
      const cg = ctx.createLinearGradient(360, 90, 540, 165);
      cg.addColorStop(0, '#8C5B14');
      cg.addColorStop(0.5, '#F5D37A');
      cg.addColorStop(1, '#7A4B0E');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(362, 164);
      ctx.quadraticCurveTo(405, 106, 450, 88);
      ctx.quadraticCurveTo(495, 106, 538, 164);
      ctx.quadraticCurveTo(450, 142, 362, 164);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#10B981';
      ctx.strokeStyle = '#FFFBEB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(450, 104); ctx.lineTo(462, 124); ctx.lineTo(450, 142); ctx.lineTo(438, 124);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (look.headpiece === 'pearl-halo') {
      ctx.strokeStyle = 'rgba(247, 223, 172, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(450, 225, 148, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const ang = Math.PI * (1.18 + (i / 8) * 0.64);
        const px = 450 + Math.cos(ang) * 148;
        const py = 225 + Math.sin(ang) * 148;
        ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#FDE68A';
        ctx.beginPath();
        ctx.arc(px, py, i === 4 ? 8 : 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (look.headpiece === 'crystal-diadem') {
      const dg = ctx.createLinearGradient(358, 80, 542, 164);
      dg.addColorStop(0, '#94A3B8');
      dg.addColorStop(0.5, '#FFFFFF');
      dg.addColorStop(1, '#64748B');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(358, 166);
      ctx.lineTo(394, 118);
      ctx.lineTo(422, 142);
      ctx.lineTo(450, 74);
      ctx.lineTo(478, 142);
      ctx.lineTo(506, 118);
      ctx.lineTo(542, 166);
      ctx.quadraticCurveTo(450, 148, 358, 166);
      ctx.closePath();
      ctx.fill();
    }

    // COMPANION (Adorable 3D Shaded Green Chameleon on shoulder / Wisps / Butterflies!)
    if (look.companion === 'chameleon') {
      ctx.save();
      ctx.translate(298, 594);
      // Coiled tail
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-28, 18, 16, 0, Math.PI * 1.75);
      ctx.stroke();
      // Plump 3D emerald body
      const chG = ctx.createRadialGradient(4, -6, 4, 4, 6, 36);
      chG.addColorStop(0, '#86EFAC');
      chG.addColorStop(0.5, '#22C55E');
      chG.addColorStop(1, '#14532D');
      ctx.fillStyle = chG;
      ctx.beginPath();
      ctx.ellipse(2, 6, 32, 22, -0.18, 0, Math.PI * 2);
      ctx.fill();
      // Cute sculpted head & big expressive eye!
      ctx.beginPath();
      ctx.ellipse(34, -4, 19, 16, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(38, -7, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(39, -7, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(37.5, -8.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (look.companion === 'wisps') {
      [[270, 515, 26], [648, 430, 32], [692, 590, 20]].forEach(([wx, wy, wr]) => {
        const wg = ctx.createRadialGradient(wx, wy, 2, wx, wy, wr * 2.2);
        wg.addColorStop(0, '#E0F9FF');
        wg.addColorStop(0.35, 'rgba(56, 189, 248, 0.72)');
        wg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(wx, wy, wr * 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (look.companion === 'butterflies') {
      [[256, 485, 0.9, -0.3], [652, 420, 1.05, 0.25]].forEach(([bx, by, sc, rot]) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.fillStyle = 'rgba(247, 223, 172, 0.82)';
        ctx.beginPath();
        ctx.ellipse(-14, -8, 18, 12, -0.4, 0, Math.PI * 2);
        ctx.ellipse(14, -8, 18, 12, 0.4, 0, Math.PI * 2);
        ctx.ellipse(-10, 10, 12, 9, 0.3, 0, Math.PI * 2);
        ctx.ellipse(10, 10, 12, 9, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // HANDHELD ART & FAIRY-TALE PROPS
    if (look.prop === 'lantern') {
      ctx.save();
      ctx.translate(686, 650);
      const glow = ctx.createRadialGradient(0, 0, 12, 0, 0, 165);
      glow.addColorStop(0, 'rgba(255, 244, 178, 0.92)');
      glow.addColorStop(0.4, 'rgba(245, 158, 11, 0.38)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 165, 0, Math.PI * 2);
      ctx.fill();

      const bodyG = ctx.createLinearGradient(-46, -68, 46, 68);
      bodyG.addColorStop(0, '#FFF7B2');
      bodyG.addColorStop(0.5, '#FBBF24');
      bodyG.addColorStop(1, '#D97706');
      ctx.fillStyle = bodyG;
      ctx.beginPath();
      ctx.moveTo(-42, -62);
      ctx.quadraticCurveTo(0, -80, 42, -62);
      ctx.lineTo(34, 62);
      ctx.quadraticCurveTo(0, 74, -34, 62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(146, 64, 14, 0.55)';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Golden Sun Crest on Lantern
      ctx.fillStyle = 'rgba(180, 83, 9, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (look.prop === 'palette') {
      // Fine-Art Wooden Artist Palette & Brush (for art students!)
      ctx.save();
      ctx.translate(682, 765);
      ctx.rotate(-0.18);
      const woodG = ctx.createLinearGradient(-65, -50, 65, 50);
      woodG.addColorStop(0, '#C78F58');
      woodG.addColorStop(1, '#784622');
      ctx.fillStyle = woodG;
      ctx.beginPath();
      ctx.ellipse(0, 0, 74, 56, 0, 0, Math.PI * 2);
      ctx.fill();
      // Paint dabs
      [['#E11D48', -36, -18], ['#F59E0B', -8, -32], ['#10B981', 26, -24], ['#6366F1', 42, 4], ['#F472B6', 18, 28]].forEach(([c, px, py]) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();
      });
      // Paint brush
      ctx.strokeStyle = '#3B1E12';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, 72); ctx.lineTo(42, -68);
      ctx.stroke();
      ctx.fillStyle = '#DFC08A';
      ctx.beginPath();
      ctx.arc(46, -74, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (look.prop === 'bow') {
      ctx.save();
      ctx.translate(650, 560);
      ctx.strokeStyle = '#6B3A16';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.bezierCurveTo(96, 85, 96, 265, 10, 355);
      ctx.stroke();
      ctx.strokeStyle = '#D99B38';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 248, 224, 0.78)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(10, 6); ctx.lineTo(10, 348);
      ctx.stroke();
      ctx.restore();
    } else if (look.prop === 'rose') {
      ctx.save();
      ctx.translate(670, 745);
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 120); ctx.quadraticCurveTo(10, 40, -6, -10);
      ctx.stroke();
      const rg = ctx.createRadialGradient(-8, -22, 4, -8, -18, 34);
      rg.addColorStop(0, '#FDA4AF');
      rg.addColorStop(0.5, '#E11D48');
      rg.addColorStop(1, '#7F1D1D');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(-8, -18, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  /* ========================================================================
     8. MASTER RENDER ENTRYPOINT
     ======================================================================== */
  window.renderPrincessMaster = function (canvas, look, lighting, grading) {
    const ctx = canvas.getContext('2d');
    const W = 900;
    const H = 1200;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const skin = byId(C.SKIN_TONES, look.skin);
    const hc = byId(C.HAIR_COLORS, look.hairColor);
    const dress = byId(C.DRESSES, look.dress);
    const tint = byId(C.DRESS_TINTS, look.dressTint);

    const lx = lighting.x;
    const ly = lighting.y;
    const lightColor = lighting.color;

    ctx.clearRect(0, 0, W, H);

    // 1. Cinematic DOF Backdrop
    paintBackdrop(ctx, W, H, look.scene, lx, ly, lightColor);

    // 2. Back Silky Hair / Wild Highland Curls
    paintHairBack(ctx, look.hairStyle, hc, lx, lightColor);

    // 3. Sculpted 3D Neck, Clavicles & Shoulders
    paintBody(ctx, skin, lx, ly, lightColor, look.dewy);

    // 4. Haute Couture Gown (with optional live Color Alchemy hue tint & cape!)
    paintCoutureGown(ctx, dress, tint.hue, look.cape, lx, lightColor);

    // 5. Sculpted 3D Face, Glass Eyes & Pro Parametric Makeup
    paintFaceAndMakeup(ctx, look, lx, ly, lightColor);

    // 6. Front Silky Hair + Specular Halo + Floral Braid
    paintHairFront(ctx, look.hairStyle, hc, lx, lightColor);

    // 7. Jewelry, Tiaras, Companions & Art Props
    paintJewelryAndProps(ctx, look, lx, lightColor);

    // 8. Global Dynamic 3D Light Wash & Cinematic Vignette
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const keyWash = ctx.createRadialGradient(lx * W, ly * H, 10, lx * W, ly * H, W * 0.85);
    keyWash.addColorStop(0, hexToRgba(lightColor, 0.24 * lighting.intensity));
    keyWash.addColorStop(0.55, hexToRgba(lightColor, 0.06 * lighting.intensity));
    keyWash.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = keyWash;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // Subtle filmic edge vignette
    const vig = ctx.createRadialGradient(W * 0.5, H * 0.45, W * 0.34, W * 0.5, H * 0.5, W * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(6, 3, 14, 0.44)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  };
})();
