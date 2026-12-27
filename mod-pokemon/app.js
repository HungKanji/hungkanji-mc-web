const HERO_MOD_PILLS = [
  "🔴 Cobblemon 1.8.4 (1025+ Pokémon 3D & Thú Cưỡi)",
  "🧬 Cobblemon: Mega Showdown (Mega/Tera/Z/Dynamax)",
  "🏅 Radical Trainers (800+ HLV, Gym, Elite 4)",
  "👑 Legendary Monuments (30+ Đền Huyền Thoại)",
  "🌩️ Cobblemon Raid Dens (Đánh Boss Raid Co-op)",
  "🏥 Cobblemon Additions (Làng PokéCenter & PokéMart)",
  "📡 CobbleNav (Radar Dò Tỷ Lệ & PokéFinder)",
  "💰 CobbleDollars (Tiền Thưởng & Shop NPC)",
  "⚔️ Fight or Flight Reborn (Chiến Đấu Sinh Tồn)",
  "💿 SimpleTMs (Đĩa Kỹ Năng TM & TR)",
  "✨ Spawn Notification (Báo Động Shiny & Huyền Thoại)",
  "🎯 Catch Rate Display (% Tỷ Lệ Bắt Thực Tế)",
  "🗿 Waystones + 🎒 Balo Du Hành + 🗺️ Xaero Map",
  "🚀 Sodium + Lithium + FerriteCore + EntityCulling (X3 FPS)",
  "🛡️ Packet Fixer (Chống Văng Mạng Tuyệt Đối)"
];

const KEYBINDS = [
  {
    key: "R",
    label: "Gọi / Thu Pokémon",
    title: "Phím [R] — Chọn Starter, Ném Pokémon Ra Chiến Đấu & Thu Về",
    desc: "Lần đầu vào server, bấm [R] để chọn Pokémon khởi đầu. Khi đã có Pokémon, ngắm vào Pokémon hoang dã hoặc HLV NPC rồi bấm [R] để ném Pokémon của bạn vào giao chiến! Ngắm lên không trung bấm [R] để gọi Pokémon đi dạo cùng hoặc thu lại vào bóng."
  },
  {
    key: "M",
    label: "Menu Đội Hình",
    title: "Phím [M] — Quản Lý Đội Hình, Xem Chỉ Số IV/EV & Học Chiêu",
    desc: "Mở giao diện tổng quan 6 Pokémon trong đội: kiểm tra Hệ, Tính cách (Nature), Đặc tính (Ability), chỉ số IV/EV, đổi tự do các chiêu thức đã học và bấm nút [Tiến Hóa] ngay khi Pokémon đủ cấp độ (không lo tiến hóa nhầm lúc chưa muốn!)."
  },
  {
    key: "↑ / ↓",
    label: "Đổi Ô Pokémon",
    title: "Phím Mũi Tên [Lên / Xuống] (hoặc Con Lăn) — Chọn Nhanh Pokémon",
    desc: "Chuyển nhanh Pokémon đang được chọn trên thanh HUD bên trái màn hình trước khi bấm [R] ném ra trận, cực tiện khi cần đổi sang Pokémon khắc hệ!"
  },
  {
    key: "Shift+RChuột",
    label: "Cưỡi & Tương Tác",
    title: "Giữ [Shift + Chuột Phải] Vào Pokémon Của Bạn — Cưỡi Thú / Cho Ăn",
    desc: "Mở vòng tròn tương tác trực tiếp với Pokémon đang đi cạnh bạn: leo lên lưng Cưỡi Bay / Bơi / Phi Nước Đại (Cobblemon 1.8.4), đặt lên vai, gắn vật phẩm giữ (Held Item như Đá Mega / Lucky Egg) hoặc cho ăn kẹo EXP."
  },
  {
    key: "B",
    label: "Balo Du Hành",
    title: "Phím [B] — Mở Nhanh Balo Du Hành (Traveler's Backpack)",
    desc: "Mở ngay chiếc Balo mở rộng trên lưng mà không cần đặt xuống đất — kèm bàn chế tạo mini và bình chứa chất lỏng cực tiện khi đi thám hiểm Đền Huyền Thoại xa nhà."
  },
  {
    key: "J / U",
    label: "Bản Đồ Thế Giới",
    title: "Phím [J] / [M] (Xaero Map) & [U] — Bản Đồ Toàn Lục Địa & Waypoint",
    desc: "Mở Bản Đồ Thế Giới toàn màn hình để nhìn rõ hình dáng các Làng PokéCenter, Đền Thờ Huyền Thoại, Hang Ổ Raid xung quanh và bấm [U] đánh dấu tọa độ quan trọng."
  },
  {
    key: "JEI (E)",
    label: "Tra Công Thức",
    title: "Mở Túi Đồ [E] + Ô Tìm Kiếm JEI Bên Phải — Xem Mọi Công Thức Chế Tạo",
    desc: "Gõ tên bất kỳ vật phẩm nào (VD: 'Ball', 'Healing', 'PC', 'PokéNav', 'Omni', 'TM') vào thanh tìm kiếm bên phải túi đồ rồi bấm [R] vào vật phẩm đó để xem chính xác công thức ghép!"
  },
  {
    key: "G",
    label: "Lệnh Gậy Chiến",
    title: "Cầm Gậy Poke Staff / Phím Chiến Đấu Sinh Tồn (Fight or Flight)",
    desc: "Khi đi khám phá hang tối hoặc gặp Zombie/Creeper/Pokémon hung dữ, Pokémon bạn gọi ra ngoài sẽ tự động tung kỹ năng bảo vệ chủ nhân theo thời gian thực!"
  },
  {
    key: "Chuột Phải",
    label: "Ném Poké Ball",
    title: "Cầm Poké Ball + [Chuột Phải] — Thu Phục Ngoài Đời Hoặc Trong Trận",
    desc: "Nhìn lên Pokémon hoang dã để thấy % Tỷ Lệ Bắt (Catch Rate Display) ngay trên đầu! Tuyệt chiêu chuẩn: Vào trận đánh kéo máu Pokémon xuống vùng Vàng/Đỏ + gây Ngủ/Tê Liệt để tỷ lệ thu phục tăng vọt gấp 3–5 lần."
  }
];

const LEGENDARIES = [
  {
    modelId: "leg01_arceus",
    name: "Arceus (Đấng Sáng Thế)",
    region: "Sinnoh / Hisui",
    monument: "Đền Thờ Đỉnh Thương Không (Spear Pillar) & Arc Phone",
    how: "Chế tạo Điện Thoại Arceus (Arc Phone), hoàn thành chuỗi nhiệm vụ thu thập các Phiến Đá Hệ (Plates) và thổi Sáo Thiên Giới (Azure Flute) tại đỉnh đền Spear Pillar."
  },
  {
    modelId: "leg02_mega_rayquaza",
    name: "Rayquaza & Mega Rayquaza",
    region: "Hoenn",
    monument: "Tháp Bầu Trời (Sky Pillar)",
    how: "Tìm tòa tháp cổ Sky Pillar vươn cao giữa đại dương hoặc núi cao, leo vượt tầng bẫy lên đỉnh tháp đặt Ngọc Lục Bảo / học Dragon Ascent để hóa Mega Rayquaza!"
  },
  {
    modelId: "leg03_mewtwo",
    name: "Mewtwo & Mew",
    region: "Kanto / Johto",
    monument: "Phòng Thí Nghiệm Nhân Bản & Đền Rừng Cổ",
    how: "Khám phá Phòng Thí Nghiệm Nhân Bản (Cloning Lab) hoặc Đền Cổ Rừng Sâu (Jungle Temple Monument), kích hoạt buồng gen để đối đầu Mewtwo hùng mạnh."
  },
  {
    modelId: "leg04_primal_groudon",
    name: "Primal Groudon & Primal Kyogre",
    region: "Hoenn",
    monument: "Hang Động Dung Nham & Đền Đáy Đại Dương",
    how: "Mang Hồng Ngọc (Red Orb) tới Hang Động Nguyên Thủy để thức tỉnh Primal Groudon, và Lam Ngọc (Blue Orb) tới Đền Biển Sâu đánh thức Primal Kyogre."
  },
  {
    modelId: "leg05_lugia_hooh",
    name: "Ho-Oh & Lugia",
    region: "Kanto / Johto",
    monument: "Tháp Chuông Vàng (Bell Tower) & Quần Đảo Xoáy Nước",
    how: "Mang Lông Vũ Cầu Vồng lên đỉnh Tháp Chuông gọi Ho-Oh; thu thập Lông Vũ Bạc + Đá Xoáy Nước (Vortex Stone từ 3 Chim Huyền Thoại) để thách đấu Lugia."
  },
  {
    modelId: "leg06_giratina",
    name: "Giratina • Dialga • Palkia",
    region: "Sinnoh / Hisui",
    monument: "Cột Đá Thời Không & Thế Giới Méo Mó (Distortion World)",
    how: "Dùng Adamant Orb / Lustrous Orb và Chuỗi Đỏ (Red Chain từ bộ ba hồ Uxie, Mesprit, Azelf) tại Spear Pillar; bước qua cổng Không Gian Méo Mó để săn Giratina."
  },
  {
    modelId: "leg07_zekrom",
    name: "Zekrom • Reshiram • Kyurem",
    region: "Unova / Galar",
    monument: "Lâu Đài Rồng Cổ Unova & Hang Băng Tuyệt Đối",
    how: "Sạc đầy Dark Stone (Đá Bóng Tối + Ngọc Điện) để đánh thức Hắc Long Zekrom, hoặc Light Stone (Đá Ánh Sáng + Ngọc Lửa) để hồi sinh Bạch Long Reshiram."
  },
  {
    modelId: "leg08_zacian",
    name: "Crowned Zacian & Zamazenta",
    region: "Unova / Galar",
    monument: "Rừng Ngủ Say (Slumbering Weald) & Tháp Năng Lượng",
    how: "Tìm Thanh Kiếm Gỉ Sét (Rusted Sword) và Khiên Gỉ Sét (Rusted Shield) tại đền cổ trong rừng sương mù để triệu hồi Kiếm Vương Crowned Zacian."
  },
  {
    modelId: "leg09_urshifu",
    name: "Urshifu & Kubfu (2 Thế Võ)",
    region: "Unova / Galar",
    monument: "Võ Đường Làng Truyền Thống & Song Tháp Ác / Thủy",
    how: "Tìm Võ Đường (Traditional Village Dojo), đánh bại Đại Sư Phụ Mustard để nhận Kubfu, sau đó chinh phục Tháp Nước hoặc Tháp Bóng Tối đọc Bí Kíp tiến hóa Urshifu!"
  },
  {
    modelId: "leg10_darkrai",
    name: "Darkrai & Cresselia",
    region: "Sinnoh / Hisui",
    monument: "Đảo Trăng Non & Đảo Trăng Tròn",
    how: "Thổi Còi Trăng Khuyết (Newmoon Whistle) trong đêm tối để gọi Darkrai từ ác mộng, hoặc Còi Trăng Tròn (Fullmoon Whistle) để triệu hồi Cresselia."
  },
  {
    modelId: "leg11_regigigas",
    name: "Regigigas & Bộ Ba Titan Golem",
    region: "Hoenn",
    monument: "Hầm Mộ Phong Ấn Cổ & Đền Băng Tuyết Snowpoint",
    how: "Giải mã các hầm mộ đá, băng và thép bằng Bình Ấn (Urns) / Búa Titan để thu phục đủ Regirock, Regice, Registeel, sau đó đánh thức Vua Khổng Lồ Regigigas."
  },
  {
    modelId: "leg12_keldeo",
    name: "Keldeo Resolute & Bộ Tứ Công Lý",
    region: "Unova / Galar",
    monument: "Thánh Địa Kiếm Thánh (Cobalion, Terrakion, Virizion)",
    how: "Thu thập dấu chân (Footprints) trên khắp các quần xã để định vị bộ ba Kiếm Thánh, rồi nấu Cà Ri Công Lý (Curry of Justice) chuột phải để dụ Keldeo xuất hiện."
  }
];

const MOD_CATEGORIES = [
  {
    icon: "🔴",
    title: "Cốt Lõi Pokémon & Biến Hình",
    desc: "Cobblemon 1.8.4 (1025+ Pokémon 3D, Thú cưỡi Bay/Bơi/Chạy, Pokédex, Hóa thạch, Nấu ăn), Cobblemon: Mega Showdown 1.4 (Mega, Terastal, Z-Move, Dynamax, Primal, Ultra Burst), SimpleTMs (Đĩa TM/TR)."
  },
  {
    icon: "👑",
    title: "Đền Huyền Thoại, Gym & Raid Boss",
    desc: "Legendary Monuments 8.2 (30+ Đền Thờ Thần Thú & Arc Phone), Radical Cobblemon Trainers 0.19.2 (800+ HLV, 8 Gym, Team Rocket, Elite 4), Cobblemon Raid Dens 0.14.11 (Hang Ổ Raid Co-op Tier 1–7), Cobblemon Additions 5.0 (Làng PokéCenter & PokéMart)."
  },
  {
    icon: "📡",
    title: "Radar, Kinh Tế & Sinh Tồn Tiện Ích",
    desc: "CobbleNav (Máy dò tỷ lệ & PokéFinder), CobbleDollars (Tiền tệ & Thương nhân PokéMart), Fight or Flight Reborn (Chiến đấu sinh tồn thực), Spawn Notification (Báo Shiny/Huyền Thoại), Capture XP, Catch Rate Display, Waystones, Traveler's Backpack, JEI, Jade, Xaero's World Map & Minimap."
  },
  {
    icon: "🚀",
    title: "Tối Ưu X3 FPS Laptop Yếu & Chống Văng",
    desc: "Sodium 0.8.15, Lithium 0.15.4, FerriteCore 7.0.3 (giảm 45% RAM), EntityCulling, ImmediatelyFast (đã tinh chỉnh an toàn tuyệt đối cho font tiếng Việt), Packet Fixer 3.3.1 (mở khóa giới hạn gói tin chống văng mạng)."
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
  copyText(cmd, "Đã copy lệnh tự cài TLauncher! Hãy bấm Win + R rồi Ctrl + V và Enter!");
}

function copyPokemonInvite() {
  const text = [
    "⚡ SERVER POKÉMON COBBLEMON 3D 100% MOD - HUNGKAN ⚡",
    "• Phiên bản: Minecraft Fabric 1.21.1 (43 Mod: 1025+ Pokémon 3D, Cưỡi Thú Bay/Bơi, Tiến Hóa Mega/Terastal/Z-Move/Dynamax, 800+ HLV Gym, Raid Boss, 30+ Đền Huyền Thoại, Việt Hóa 100% + X3 FPS Laptop yếu!)",
    "• IP Radmin VPN: 26.232.81.138:25567 (Server treo ngầm 24/7, bấm vào là tự bật!)",
    "• Có sẵn Bộ Tự Cài 1-Click cho cả TLAUNCHER (.bat) lẫn Lunar/Modrinth (.mrpack) tại: https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/"
  ].join("\n");
  copyText(text, "Đã copy bài mời chơi Server Pokémon 3D!");
}

function selectKeybind(idx) {
  const deck = document.getElementById("key-deck");
  Array.from(deck.children).forEach((el, i) => el.classList.toggle("active", i === idx));
  const item = KEYBINDS[idx];
  document.getElementById("key-detail").innerHTML = `
    <div style="font-size:0.76rem;font-weight:900;color:var(--poke-yellow);letter-spacing:0.06em;margin-bottom:8px;">CHI TIẾT THAO TÁC TRONG GAME</div>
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
        <img src="assets/models3d/renders/${item.modelId}.jpg" alt="${item.name} 3D Model" loading="lazy" />
        <span class="tag-3d-corner">3D MODEL GỐC</span>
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
   ZERO-DEPENDENCY NATIVE WEBGL REAL-TIME 360° VOXEL / BEDROCK 3D VIEWER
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
  rotX: 0.24,
  rotY: -0.52,
  camDist: 66,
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
      vec3 keyDir = normalize(vec3(-0.48, 0.74, 0.47));
      vec3 rimDir = normalize(vec3(0.58, 0.35, -0.73));
      float diff = max(dot(n, keyDir), 0.0);
      float rim = pow(max(dot(n, rimDir), 0.0), 1.8);
      float amb = 0.54 + 0.12 * max(n.y, 0.0);
      vec3 lit = tex.rgb * (amb + 0.56 * diff) + vec3(0.22, 0.65, 1.0) * (0.20 * rim);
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

  // Pointer & Wheel Controls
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
    Viewer3D.camDist = Math.max(30, Math.min(135, Viewer3D.camDist + e.deltaY * 0.05));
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
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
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
  // R_x(rx) * R_y(ry) in column-major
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
  resetView3D();

  document.getElementById("modal-3d-title").textContent = "Đang tải mô hình 3D...";
  try {
    let data = Viewer3D.cache[modelId];
    if (!data) {
      const resp = await fetch(`assets/models3d/meshes/${modelId}.json`);
      data = await resp.json();
      data.posArr = new Float32Array(data.pos);
      data.uvArr = new Float32Array(data.uv);
      data.normArr = computeFlatNormals(data.posArr);
      Viewer3D.cache[modelId] = data;
    }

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
      : modelId === "step8_raid_crystal" ? "🌈 Đổi Sang Tera Stellar 3D"
      : "✨ Xem Phiên Bản SHINY";
    document.getElementById("modal-3d-status").textContent = "Đang hiển thị: Màu Gốc Chuẩn";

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
    : "Đang hiển thị: Màu Gốc Chuẩn";
}

function toggleAutoSpin3D() {
  Viewer3D.autoSpin = !Viewer3D.autoSpin;
  const btn = document.getElementById("btn-3d-spin");
  btn.classList.toggle("active", Viewer3D.autoSpin);
  btn.textContent = Viewer3D.autoSpin ? "🔄 Tự Xoay: BẬT" : "⏸️ Tự Xoay: TẮT";
}

function resetView3D() {
  Viewer3D.rotX = 0.22;
  Viewer3D.rotY = -0.55;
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
  const view = mat4Translation(0, -1.0, -Viewer3D.camDist);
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
