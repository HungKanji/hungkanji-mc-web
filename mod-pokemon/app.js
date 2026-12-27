const HERO_MOD_PILLS = [
  "🔴 Pixelmon Reforged 9.4.5 (900+ Pokémon 3D Đa Giác Mượt)",
  "🧬 Tiến Hóa Mega • Primal • Terastal • Z-Move • Dynamax",
  "HUD Tròn Góc Trái & Thanh Chiến Đấu Đỏ Chuẩn Pixelmon",
  "🌩️ Hang Ổ Max Raid & Tera Raid Boss Co-op 4 Người",
  "🏛️ Đền Thờ Huyền Thoại, Thị Trấn Gym & Không Gian Ultra",
  "🧭 La Bàn Thám Hiểm (Dò Đền Thần Thú, Phòng Gym, PokéCenter)",
  "🧭 La Bàn Thiên Nhiên (Dò Quần Xã Pokémon Hiếm & Huyền Thoại)",
  "🏥 Trung Tâm PokéCenter, Y Tá Joy, PokéMart & Máy Nhân Bản Mewtwo",
  "🃏 Thẻ Bài Pokémon TCG + 🥚 Nhà Trẻ Ấp Trứng Day Care",
  "🌍 Địa Hình Sử Thi Terralith 2.6 + Tectonic 3.0",
  "🗿 Trụ Dịch Chuyển Waystones + 🎒 Balo Du Hành + 🗺️ Xaero Map",
  "🚀 Sodium + Lithium + FerriteCore + ModernFix + EntityCulling (X3 FPS)",
  "🛡️ Packet Fixer (Chống Văng Mạng Tuyệt Đối)"
];

const KEYBINDS = [
  {
    key: "R",
    label: "Ném / Thu Pokémon",
    title: "Phím [R] — Ném Pokémon Ra Giao Chiến, Cưỡi Thú & Thu Hồi Vào Bóng",
    desc: "Vừa vào Server, bảng chọn 27 Pokémon Khởi Đầu 3D mượt sẽ tự hiện ra! Sau khi chọn xong, ngắm vào Pokémon hoang dã hoặc Huấn Luyện Viên NPC rồi bấm [R] để ném Pokémon vào trận chiến (thanh chiến đấu đỏ chuẩn Pixelmon). Ngắm ra đất trống bấm [R] để gọi Pokémon ra đi cùng hoặc chuột phải leo lên cưỡi bay lượn!"
  },
  {
    key: "↑ / ↓",
    label: "Đổi Ô Đội Hình",
    title: "Phím Mũi Tên [Lên / Xuống] — Chọn Pokémon Trên HUD Tròn Góc Trái",
    desc: "Chuyển nhanh Pokémon đang sáng khung trên danh sách avatar tròn góc trên bên trái màn hình trước khi bấm [R] tung ra sân hoặc cưỡi bay."
  },
  {
    key: "I",
    label: "Từ Điển Pokédex",
    title: "Phím [I] — Mở Từ Điển Pokédex 3D (Tra Nơi Xuất Hiện & Tiến Hóa)",
    desc: "Tra cứu trực tiếp trong game: Quần xã (Biome) & khung giờ xuất hiện của từng Pokémon, điều kiện Tiến Hóa, danh sách Chiêu thức lên cấp, đĩa TM/TR, Tương khắc hệ và Vật phẩm rơi ra!"
  },
  {
    key: "G / V",
    label: "Kỹ Năng Ngoài Đời",
    title: "Phím [G] Dùng & [V] Đổi Kỹ Năng Ngoài Đời (Move Skill)",
    desc: "Gọi Pokémon ra ngoài rồi bấm [G] để thi triển kỹ năng thực địa cực đỉnh: Cảm Biến Dò Quặng phát sáng xuyên đá, Chặt Cây, Đập Đá, Phun Lửa Nung Lò, Húc Cây tìm thú hiếm, hoặc Mở Cổng Không Gian Ultra (Ultra Wormhole)!"
  },
  {
    key: "N",
    label: "Nhiệm Vụ & Gym",
    title: "Phím [N] — Mở Nhật Ký Nhiệm Vụ & Đề Tài Nghiên Cứu (Quests & Research)",
    desc: "Xem tiến độ các chuỗi nhiệm vụ cốt truyện từ NPC trong làng, thử thách Phòng Gym các hệ (Rồng, Điện, Lửa, Băng, Tiên, Thép...) và nhận thưởng lớn ngay khi hoàn thành!"
  },
  {
    key: "P / O",
    label: "Cài Đặt HUD",
    title: "Phím [P] Cài Đặt Pixelmon & Phím [O] Thu Gọn HUD Đội Hình",
    desc: "Bấm [O] để phóng to / thu gọn thanh đội hình bên trái màn hình; bấm [P] để tùy chỉnh giao diện HUD Pixelmon, trang phục phụ kiện (Vòng Mega, Vòng Dynamax, Bùa Shiny) theo ý thích."
  },
  {
    key: "La Bàn",
    label: "Dò Đền & Quần Xã",
    title: "Cầm La Bàn Thám Hiểm / La Bàn Thiên Nhiên + [Chuột Phải]",
    desc: "Chế tạo Explorer's Compass (La Bàn Thám Hiểm) để định vị chính xác tọa độ Đền Thờ Huyền Thoại, Thị Trấn Phòng Gym, Hang Ổ Raid; và Nature's Compass (La Bàn Thiên Nhiên) để tìm đúng Quần Xã có Thần Thú xuất hiện!"
  },
  {
    key: "B & M",
    label: "Balo & Bản Đồ",
    title: "Phím [B] Mở Balo Du Hành & Phím [M] Mở Bản Đồ Thế Giới Xaero",
    desc: "Bấm [B] mở Balo mở rộng đeo sau lưng kèm bàn chế tạo mini; bấm [M] mở Bản Đồ Toàn Lục Địa (chuột phải lên bản đồ để đặt Waypoint đánh dấu Đền Thờ hoặc PokéCenter)."
  },
  {
    key: "JEI (E)",
    label: "Tra Công Thức",
    title: "Mở Túi Đồ [E] + Ô Tìm Kiếm JEI Bên Phải — Xem Mọi Công Thức Chế Tạo",
    desc: "Gõ tên vật phẩm tiếng Việt hoặc tiếng Anh (VD: 'Ball', 'Đe', 'Máy Hồi Máu', 'La Bàn', 'Balo', 'Waystone') vào ô JEI bên phải túi đồ rồi bấm [R] lên vật phẩm để xem công thức ghép và tỷ lệ rơi!"
  }
];

const LEGENDARIES = [
  {
    modelId: "leg01_arceus",
    name: "Arceus (Đấng Sáng Thế)",
    region: "Sinnoh / Hisui",
    monument: "Chén Thánh Arceus (Arc Chalice) & Tế Đàn Thời Không (Spear Pillar)",
    how: "Thu thập đủ 17 Phiến Đá Hệ (Plates) đặt vào Chén Thánh Arc Chalice để kết tinh Sáo Thiên Giới (Azure Flute), sau đó thổi sáo trên Tế Đàn Thời Không để triệu hồi Arceus 3D!"
  },
  {
    modelId: "leg02_mega_rayquaza",
    name: "Rayquaza & Mega Rayquaza",
    region: "Hoenn",
    monument: "Đỉnh Núi Cao (Mountain Peaks) Lúc Hoàng Hôn / Bình Minh",
    how: "Dùng La Bàn Thiên Nhiên tìm đỉnh núi cao lúc Bình Minh/Hoàng Hôn để săn Rayquaza. Chỉ cần cho Rayquaza học tuyệt kỹ Dragon Ascent (Họa Long Điểm Tinh) là hóa Mega Rayquaza ngay trong trận mà không cần cầm Đá Mega!"
  },
  {
    modelId: "leg03_mewtwo",
    name: "Mewtwo & Mew",
    region: "Kanto / Johto",
    monument: "Đền Rừng Sâu (Jungle Temple) & Máy Nhân Bản (Cloning Machine)",
    how: "Thu phục Mew huyền ảo tại quần xã Rừng Nhiệt Đới (Jungle Hills/Temple), sau đó chế tạo Máy Nhân Bản (Cloning Machine) đặt Mew cùng Khối Kim Cương vào buồng gen để tái sinh chiến thần Mewtwo!"
  },
  {
    modelId: "leg04_primal_groudon",
    name: "Primal Groudon & Primal Kyogre",
    region: "Hoenn",
    monument: "Sa Mạc Nắng Gắt & Vực Biển Sâu Mưa Bão",
    how: "Săn Groudon tại quần xã Sa Mạc/Badlands ngày nắng và Kyogre dưới Đại Dương Sâu đêm mưa; gắn Hồng Ngọc (Red Orb) / Lam Ngọc (Blue Orb) để tự động Hồi Nguyên Thủy (Primal Reversion) ngay khi ra sân!"
  },
  {
    modelId: "leg05_lugia_hooh",
    name: "Ho-Oh & Lugia",
    region: "Kanto / Johto",
    monument: "Chuông Pha Lê (Clear Bell) & Chuông Thủy Triều (Tidal Bell)",
    how: "Treo Chuông Pha Lê dưới mái hiên để ngân vang gọi Phượng Hoàng Lửa Ho-Oh lúc hoàng hôn, hoặc treo Chuông Thủy Triều / kích hoạt Đền Đại Dương bằng Ngọc Thần để triệu hồi Lugia!"
  },
  {
    modelId: "leg06_giratina",
    name: "Giratina • Dialga • Palkia",
    region: "Sinnoh / Hisui",
    monument: "Tế Đàn Thời Không (Timespace Altar — Đền Spear Pillar)",
    how: "Thu phục bộ ba Thần Hồ (Uxie, Mesprit, Azelf) rèn thành Xích Đỏ (Red Chain), đặt lên Tế Đàn Thời Không kèm Ngọc Kim Cương (Dialga), Ngọc Bạch Châu (Palkia) hoặc Ngọc Bạch Kim (Giratina Origin)!"
  },
  {
    modelId: "leg07_zekrom",
    name: "Zekrom • Reshiram • Kyurem",
    region: "Unova / Galar",
    monument: "Đền Tam Long (Tao Trio Shrine) & Máy Dung Hợp ADN",
    how: "Dùng La Bàn Thám Hiểm tìm Đền Tam Long, đặt Hắc Thạch (Dark Stone) hoặc Bạch Thạch (Light Stone) đã nạp đầy năng lượng để đánh thức Hắc Long Zekrom, Bạch Long Reshiram và dung hợp cùng Kyurem!"
  },
  {
    modelId: "leg08_zacian",
    name: "Crowned Zacian & Zamazenta",
    region: "Unova / Galar",
    monument: "Rừng Cổ Đại & Thanh Kiếm / Chiếc Khiên Vương",
    how: "Thu phục Zacian và Zamazenta tại quần xã Rừng Cổ, sau đó cho cầm Thanh Kiếm Gỉ Sét (Rusted Sword) / Chiếc Khiên Gỉ Sét (Rusted Shield) để khoác giáp vàng Crowned Kiếm Vương!"
  },
  {
    modelId: "leg09_urshifu",
    name: "Urshifu & Kubfu (2 Thế Võ)",
    region: "Unova / Galar",
    monument: "Bảo Tháp Ác Đạo (Tower of Darkness) & Bảo Tháp Thủy Đạo",
    how: "Dùng La Bàn Thám Hiểm định vị Bảo Tháp Ác Đạo hoặc Thủy Đạo, huấn luyện Kubfu chinh phục đỉnh tháp và lĩnh ngộ Bí Kíp để tiến hóa thành Võ Thần Urshifu Nhất Kích / Liên Kích!"
  },
  {
    modelId: "leg10_darkrai",
    name: "Darkrai & Cresselia",
    region: "Sinnoh / Hisui",
    monument: "Tế Đàn Ác Mộng (Darkrai Altar) Đêm Trăng Non",
    how: "Kích hoạt Tế Đàn Ác Mộng hoặc săn tại Rừng Tối (Dark Forest) đúng vào đêm Trăng Non để chạm trán Chúa Tể Ác Mộng Darkrai; và đêm Trăng Tròn tại Rừng Bạch Dương để gặp Cresselia."
  },
  {
    modelId: "leg11_regigigas",
    name: "Regigigas & Bộ Ba Titan Golem",
    region: "Hoenn",
    monument: "Hầm Mộ Phong Ấn Cổ (Regi Shrines) & Hang Ngầm Sâu",
    how: "Khám phá các Đền Phong Ấn thu phục đủ bộ Titan (Regirock, Regice, Registeel, Regieleki, Regidrago) trong đội hình để giải ấn đánh thức Đại Vương Khổng Lồ Regigigas!"
  },
  {
    modelId: "leg12_keldeo",
    name: "Keldeo Resolute & Bộ Tứ Công Lý",
    region: "Unova / Galar",
    monument: "Bờ Suối Rừng Xanh & Tuyệt Kỹ Thánh Kiếm (Secret Sword)",
    how: "Thu phục bộ ba Kiếm Thánh (Cobalion, Terrakion, Virizion) và Keldeo bên bờ sông rừng rậm; dạy tuyệt kỹ Secret Sword để Keldeo thức tỉnh hình thái Giác Ngộ (Resolute Form)!"
  }
];

const MOD_CATEGORIES = [
  {
    icon: "🔴",
    title: "Cốt Lõi Pixelmon Reforged 9.4.5 (3D Mượt)",
    desc: "Bản Pixelmon 9.4.5 chính thức mới nhất cho NeoForge 1.21.1: 900+ Pokémon mô hình 3D đa giác mượt chuẩn game gốc, HUD tròn góc trái & thanh chiến đấu đỏ, Cưỡi Thú Bay/Bơi/Chạy, Tiến Hóa Mega, Primal, Terastal, Z-Move, Dynamax/Gigantamax, Nhà Trẻ Ấp Trứng & Thẻ Bài TCG."
  },
  {
    icon: "🏛️",
    title: "Đền Thờ Huyền Thoại, Thị Trấn Gym & Raid Boss",
    desc: "Hệ thống Thị Trấn Phòng Gym các hệ (Rồng, Điện, Lửa, Nước, Băng, Tiên, Thép, Đất, Cỏ, Ma), Hang Ổ Max Raid & Tera Raid Co-op 4 người, Đền Thờ Tam Điểu, Tế Đàn Thời Không Arceus/Dialga/Palkia/Giratina, Trung Tâm PokéCenter, PokéMart & Chiều Không Gian Ultra Space."
  },
  {
    icon: "🧭",
    title: "La Bàn Dò Đền/Biome, Địa Hình Sử Thi & Tiện Ích",
    desc: "Explorer's Compass (dò tọa độ Đền Huyền Thoại, Gym, PokéCenter), Nature's Compass (dò Quần Xã săn Thần Thú), Terralith 2.6 + Tectonic 3.0 (địa hình núi non đại lục hùng vĩ), Waystones (Trụ dịch chuyển), Traveler's Backpack (Balo du hành), JEI, Jade, Xaero's World Map & Minimap."
  },
  {
    icon: "🚀",
    title: "Tối Ưu X3 FPS Laptop Yếu & Chống Văng Mạng",
    desc: "Sodium 0.8.15, Lithium 0.15.4, ModernFix 5.29, FerriteCore 7.0.3 (giảm 45% RAM), EntityCulling, ImmediatelyFast (đã khóa an toàn tuyệt đối cho font tiếng Việt không bao giờ vỡ dấu), Packet Fixer 3.3.1 (chống văng gói tin lớn khi vào Server)."
  }
];

let activeRegion = "all";

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

function copyText(txt, msg) {
  navigator.clipboard.writeText(txt).then(() => showToast(msg || "Đã sao chép!"));
}

function copyTLauncherOneLiner() {
  const cmd = `powershell -NoExit -ep Bypass -c "iex([Text.Encoding]::UTF8.GetString((New-Object Net.WebClient).DownloadData('https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/tl.ps1')))"`;
  copyText(cmd, "Đã copy lệnh tự cài Pixelmon TLauncher! Hãy bấm Win + R rồi Ctrl + V và Enter!");
}

function copyPokemonInvite() {
  const text = [
    "⚡ SERVER PIXELMON 3D ULTIMATE 9.4.5 (100% MOD MÔ HÌNH 3D MƯỢT) - HUNGKAN ⚡",
    "• Phiên bản: Minecraft NeoForge 1.21.1 (Pixelmon Reforged 9.4.5 — Mô hình Pokémon 3D đa giác mượt chuẩn game gốc, HUD tròn góc trái, Cưỡi Thú Bay/Bơi, Tiến Hóa Mega/Primal/Terastal/Z-Move/Dynamax, Phòng Gym, Raid Boss, Đền Huyền Thoại, La Bàn Dò Đền, Việt Hóa Sâu + X3 FPS Laptop yếu!)",
    "• IP Radmin VPN: 26.232.81.138:25567 (Server treo ngầm 24/7, bấm vào là tự bật!)",
    "• Có sẵn Bộ Tự Cài 1-Click cho cả TLAUNCHER (.bat) lẫn Lunar/Modrinth (.mrpack) tại: https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/"
  ].join("\n");
  copyText(text, "Đã copy bài mời chơi Server Pixelmon 3D Ultimate!");
}

function selectKeybind(idx) {
  const deck = document.getElementById("key-deck");
  Array.from(deck.children).forEach((el, i) => el.classList.toggle("active", i === idx));
  const item = KEYBINDS[idx];
  document.getElementById("key-detail").innerHTML = `
    <div style="font-size:0.76rem;font-weight:900;color:var(--poke-yellow);letter-spacing:0.06em;margin-bottom:8px;">CHI TIẾT THAO TÁC TRONG PIXELMON 3D</div>
    <div style="display:inline-block;align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:1.45rem;font-weight:900;padding:8px 18px;border-radius:12px;background:rgba(255,212,59,0.16);border:1.5px solid var(--poke-yellow);color:var(--poke-yellow);margin-bottom:14px;">
      [${item.key}]
    </div>
    <h3 style="font-size:1.22rem;font-weight:900;margin-bottom:10px;color:#fff;">${item.title}</h3>
    <p style="font-size:0.95rem;color:var(--text-sub);line-height:1.7;">${item.desc}</p>
  `;
}

function setRegionFilter(region, btn) {
  activeRegion = region;
  document.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderLegendaries();
}

function renderLegendaries() {
  const q = (document.getElementById("legend-search").value || "").trim().toLowerCase();
  const grid = document.getElementById("legend-grid");
  const filtered = LEGENDARIES.filter(item => {
    const matchRegion = activeRegion === "all" || item.region === activeRegion;
    const matchQuery = !q || item.name.toLowerCase().includes(q) || item.monument.toLowerCase().includes(q) || item.how.toLowerCase().includes(q);
    return matchRegion && matchQuery;
  });

  grid.innerHTML = filtered.map(item => `
    <div class="legend-card">
      <div class="card-3d-wrap" onclick="open3DViewer('${item.modelId}')">
        <img src="assets/models3d/renders/${item.modelId}.jpg" alt="${item.name} 3D Smooth Model" loading="lazy" />
        <span class="tag-3d-corner">3D PIXELMON MƯỢT</span>
        <span class="badge-3d-spin">🔄 Xoay 3D 360° &amp; Shiny ✨</span>
      </div>
      <div class="legend-top">
        <div class="legend-name">👑 ${item.name}</div>
        <span class="legend-region">${item.region}</span>
      </div>
      <div class="legend-meta">🏛️ ${item.monument}</div>
      <div class="legend-how">${item.how}</div>
    </div>
  `).join("");
  attach3DTilt();
}

/* HOLOGRAPHIC 3D MOUSE-TILT EFFECT ON CARDS */
function attach3DTilt() {
  document.querySelectorAll(".card-3d-wrap").forEach(card => {
    if (card.__tiltBound) return;
    card.__tiltBound = true;
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(680px) rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ============================================================================
   ZERO-DEPENDENCY NATIVE WEBGL REAL-TIME 360° SMOOTH HIGH-POLY BMD 3D VIEWER
   ============================================================================ */
const Viewer3D = {
  gl: null,
  prog: null,
  posBuf: null,
  uvBuf: null,
  normBuf: null,
  vertCount: 0,
  texNormal: null,
  texShiny: null,
  hasShiny: false,
  isShiny: false,
  autoSpin: true,
  isOpen: false,
  rotX: 0.20,
  rotY: -0.50,
  defaultRotX: 0.20,
  defaultRotY: -0.50,
  camDist: 64,
  dragging: false,
  lastX: 0,
  lastY: 0,
  rafId: 0,
  cache: {}
};

function initWebGLOnce() {
  if (Viewer3D.gl) return true;
  const canvas = document.getElementById("webgl-3d-canvas");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true }) || canvas.getContext("experimental-webgl");
  if (!gl) return false;
  Viewer3D.gl = gl;

  const vsSrc = `
    attribute vec3 aPos;
    attribute vec2 aUV;
    attribute vec3 aNorm;
    uniform mat4 uProj;
    uniform mat4 uView;
    uniform mat4 uModel;
    varying vec2 vUV;
    varying vec3 vNorm;
    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vNorm = mat3(uModel) * aNorm;
      vUV = aUV;
      gl_Position = uProj * uView * wp;
    }
  `;
  const fsSrc = `
    precision mediump float;
    uniform sampler2D uTex;
    varying vec2 vUV;
    varying vec3 vNorm;
    void main() {
      vec4 tex = texture2D(uTex, vUV);
      if (tex.a < 0.08) discard;
      vec3 n = normalize(gl_FrontFacing ? vNorm : -vNorm);
      vec3 keyDir = normalize(vec3(-0.46, 0.72, 0.52));
      vec3 rimDir = normalize(vec3(0.60, 0.35, -0.72));
      float diff = max(dot(n, keyDir), 0.0);
      float rim = pow(max(dot(n, rimDir), 0.0), 2.0);
      float amb = 0.55 + 0.13 * max(n.y, 0.0);
      vec3 lit = tex.rgb * (amb + 0.54 * diff) + vec3(0.26, 0.68, 1.0) * (0.22 * rim);
      gl_FragColor = vec4(min(lit, vec3(1.0)), 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(p);
  Viewer3D.prog = p;
  Viewer3D.posBuf = gl.createBuffer();
  Viewer3D.uvBuf = gl.createBuffer();
  Viewer3D.normBuf = gl.createBuffer();

  const stage = document.getElementById("canvas-stage");
  stage.addEventListener("pointerdown", e => {
    Viewer3D.dragging = true;
    Viewer3D.lastX = e.clientX;
    Viewer3D.lastY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => {
    if (!Viewer3D.dragging) return;
    const dx = e.clientX - Viewer3D.lastX;
    const dy = e.clientY - Viewer3D.lastY;
    Viewer3D.lastX = e.clientX;
    Viewer3D.lastY = e.clientY;
    Viewer3D.rotY += dx * 0.011;
    Viewer3D.rotX = Math.max(-1.35, Math.min(1.35, Viewer3D.rotX + dy * 0.011));
  });
  stage.addEventListener("pointerup", () => { Viewer3D.dragging = false; });
  stage.addEventListener("pointercancel", () => { Viewer3D.dragging = false; });
  stage.addEventListener("wheel", e => {
    e.preventDefault();
    Viewer3D.camDist = Math.max(28, Math.min(135, Viewer3D.camDist + e.deltaY * 0.05));
  }, { passive: false });

  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && Viewer3D.isOpen) close3DViewer();
  });
  return true;
}

function loadGLTexture(gl, url) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 212, 59, 255]));
  const img = new Image();
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };
  img.src = url;
  return tex;
}

function computeFlatNormals(pos) {
  const norms = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 9) {
    const ax = pos[i+3] - pos[i], ay = pos[i+4] - pos[i+1], az = pos[i+5] - pos[i+2];
    const bx = pos[i+6] - pos[i], by = pos[i+7] - pos[i+1], bz = pos[i+8] - pos[i+2];
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    norms[i] = norms[i+3] = norms[i+6] = nx;
    norms[i+1] = norms[i+4] = norms[i+7] = ny;
    norms[i+2] = norms[i+5] = norms[i+8] = nz;
  }
  return norms;
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, (2 * far * near) * nf, 0
  ]);
}

function mat4Translation(tx, ty, tz) {
  return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, tx,ty,tz,1]);
}

function mat4RotXY(rx, ry) {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  return new Float32Array([
    cy, sx * sy, -cx * sy, 0,
    0, cx, sx, 0,
    sy, -sx * cy, cx * cy, 0,
    0, 0, 0, 1
  ]);
}

async function open3DViewer(modelId) {
  if (!initWebGLOnce()) {
    showToast("Trình duyệt không hỗ trợ WebGL 3D!");
    return;
  }
  const modal = document.getElementById("modal-3d");
  modal.classList.add("open");
  Viewer3D.isOpen = true;
  Viewer3D.isShiny = false;

  document.getElementById("modal-3d-title").textContent = "Đang tải mô hình Pixelmon 3D mượt...";
  try {
    let data = Viewer3D.cache[modelId];
    if (!data) {
      const resp = await fetch(`assets/models3d/meshes/${modelId}.json`);
      data = await resp.json();
      data.posArr = new Float32Array(data.pos);
      data.uvArr = new Float32Array(data.uv);
      data.normArr = data.norm ? new Float32Array(data.norm) : computeFlatNormals(data.posArr);
      Viewer3D.cache[modelId] = data;
    }

    Viewer3D.defaultRotX = typeof data.defaultPitch === "number" ? data.defaultPitch : 0.20;
    Viewer3D.defaultRotY = typeof data.defaultYaw === "number" ? data.defaultYaw : -0.50;
    resetView3D();

    const gl = Viewer3D.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.posArr, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.uvArr, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.normArr, gl.STATIC_DRAW);

    Viewer3D.vertCount = data.posArr.length / 3;
    Viewer3D.texNormal = loadGLTexture(gl, data.tex);
    Viewer3D.texShiny = data.hasShiny ? loadGLTexture(gl, data.shinyTex) : Viewer3D.texNormal;
    Viewer3D.hasShiny = !!data.hasShiny;

    document.getElementById("modal-3d-title").textContent = `🧊 ${data.title}`;
    const shinyBtn = document.getElementById("btn-3d-shiny");
    shinyBtn.style.display = Viewer3D.hasShiny ? "inline-block" : "none";
    shinyBtn.classList.remove("active");
    shinyBtn.textContent = modelId === "step2_pokeball_3d" ? "🟣 Đổi Sang Master Ball 3D"
      : modelId === "step8_raid_crystal" ? "🌈 Đổi Sang Tinh Thể Tera Stellar 3D"
      : "✨ Xem Phiên Bản SHINY";
    document.getElementById("modal-3d-status").textContent = `Mô hình 3D Đa Giác Mượt (${Math.round(Viewer3D.vertCount / 3).toLocaleString("vi-VN")} tam giác) • Màu Gốc`;

    cancelAnimationFrame(Viewer3D.rafId);
    renderWebGLLoop();
  } catch (err) {
    document.getElementById("modal-3d-title").textContent = "Lỗi tải dữ liệu 3D!";
  }
}

function close3DViewer() {
  Viewer3D.isOpen = false;
  document.getElementById("modal-3d").classList.remove("open");
  cancelAnimationFrame(Viewer3D.rafId);
}

function toggleShiny3D() {
  if (!Viewer3D.hasShiny) return;
  Viewer3D.isShiny = !Viewer3D.isShiny;
  const btn = document.getElementById("btn-3d-shiny");
  btn.classList.toggle("active", Viewer3D.isShiny);
  document.getElementById("modal-3d-status").textContent = Viewer3D.isShiny
    ? "✨ Đang hiển thị: Phiên Bản Đặc Biệt / SHINY Hiếm!"
    : `Mô hình 3D Đa Giác Mượt (${Math.round(Viewer3D.vertCount / 3).toLocaleString("vi-VN")} tam giác) • Màu Gốc`;
}

function toggleAutoSpin3D() {
  Viewer3D.autoSpin = !Viewer3D.autoSpin;
  const btn = document.getElementById("btn-3d-spin");
  btn.classList.toggle("active", Viewer3D.autoSpin);
  btn.textContent = Viewer3D.autoSpin ? "🔄 Tự Xoay: BẬT" : "⏸️ Tự Xoay: TẮT";
}

function resetView3D() {
  Viewer3D.rotX = Viewer3D.defaultRotX;
  Viewer3D.rotY = Viewer3D.defaultRotY;
  Viewer3D.camDist = 64;
}

function renderWebGLLoop() {
  if (!Viewer3D.isOpen) return;
  const gl = Viewer3D.gl;
  const canvas = gl.canvas;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.floor(canvas.clientWidth * dpr);
  const h = Math.floor(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  if (Viewer3D.autoSpin && !Viewer3D.dragging) {
    Viewer3D.rotY += 0.011;
  }

  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);

  const p = Viewer3D.prog;
  gl.useProgram(p);

  const proj = mat4Perspective(36 * Math.PI / 180, (canvas.width || 1) / (canvas.height || 1), 1.0, 400.0);
  const view = mat4Translation(0, -0.5, -Viewer3D.camDist);
  const model = mat4RotXY(Viewer3D.rotX, Viewer3D.rotY);

  gl.uniformMatrix4fv(gl.getUniformLocation(p, "uProj"), false, proj);
  gl.uniformMatrix4fv(gl.getUniformLocation(p, "uView"), false, view);
  gl.uniformMatrix4fv(gl.getUniformLocation(p, "uModel"), false, model);

  const aPos = gl.getAttribLocation(p, "aPos");
  gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.posBuf);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

  const aUV = gl.getAttribLocation(p, "aUV");
  gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.uvBuf);
  gl.enableVertexAttribArray(aUV);
  gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 0, 0);

  const aNorm = gl.getAttribLocation(p, "aNorm");
  gl.bindBuffer(gl.ARRAY_BUFFER, Viewer3D.normBuf);
  gl.enableVertexAttribArray(aNorm);
  gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, Viewer3D.isShiny ? Viewer3D.texShiny : Viewer3D.texNormal);
  gl.uniform1i(gl.getUniformLocation(p, "uTex"), 0);

  if (Viewer3D.vertCount > 0) {
    gl.drawArrays(gl.TRIANGLES, 0, Viewer3D.vertCount);
  }

  Viewer3D.rafId = requestAnimationFrame(renderWebGLLoop);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("hero-mod-pills").innerHTML = HERO_MOD_PILLS.map(p =>
    `<span style="font-size:0.74rem;font-weight:700;padding:4px 10px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#e2e8f0;">${p}</span>`
  ).join("");

  const deck = document.getElementById("key-deck");
  deck.innerHTML = KEYBINDS.map((k, idx) => `
    <button class="key-btn ${idx === 0 ? 'active' : ''}" onclick="selectKeybind(${idx})">
      <span class="key-cap">${k.key}</span>
      <span class="key-name">${k.label}</span>
    </button>
  `).join("");
  selectKeybind(0);

  renderLegendaries();
  attach3DTilt();

  document.getElementById("full-mods-grid").innerHTML = MOD_CATEGORIES.map(c => `
    <div class="mech-card">
      <div class="mech-icon">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
  `).join("");
});
