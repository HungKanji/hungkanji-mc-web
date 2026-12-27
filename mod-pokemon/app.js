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
    name: "Arceus (Đấng Sáng Thế)",
    region: "Sinnoh / Hisui",
    monument: "Đền Thờ Đỉnh Thương Không (Spear Pillar) & Arc Phone",
    how: "Chế tạo Điện Thoại Arceus (Arc Phone), hoàn thành chuỗi nhiệm vụ thu thập các Phiến Đá Hệ (Plates) và thổi Sáo Thiên Giới (Azure Flute) tại đỉnh đền Spear Pillar."
  },
  {
    name: "Rayquaza (Mega Rayquaza)",
    region: "Hoenn",
    monument: "Tháp Bầu Trời (Sky Pillar)",
    how: "Tìm tòa tháp cổ Sky Pillar vươn cao giữa đại dương hoặc núi cao, leo vượt tầng bẫy lên đỉnh tháp đặt Ngọc Lục Bảo / Triệu hồi để khiêu chiến Chúa Tể Bầu Trời."
  },
  {
    name: "Mewtwo & Mew",
    region: "Kanto / Johto",
    monument: "Phòng Thí Nghiệm Hoang Phế & Đền Rừng Cổ",
    how: "Khám phá Phòng Thí Nghiệm Nhân Bản (Cloning Lab) hoặc Đền Cổ Rừng Sâu (Jungle Temple Monument), kích hoạt buồng gen để đối đầu Mewtwo hùng mạnh."
  },
  {
    name: "Groudon & Kyogre (Primal)",
    region: "Hoenn",
    monument: "Hang Động Dung Nham & Đền Đáy Đại Dương",
    how: "Mang Hồng Ngọc (Red Orb) tới Hang Động Nguyên Thủy để thức tỉnh Groudon, và Lam Ngọc (Blue Orb) tới Đền Biển Sâu để đánh thức Kyogre."
  },
  {
    name: "Lugia & Ho-Oh",
    region: "Kanto / Johto",
    monument: "Quần Đảo Xoáy Nước & Tháp Chuông Vàng (Bell Tower)",
    how: "Thu thập Lông Vũ Bạc + Đá Xoáy Nước (Vortex Stone từ 3 Chim Huyền Thoại Articuno/Zapdos/Moltres) để thách đấu Lugia; mang Lông Vũ Cầu Vồng lên đỉnh Tháp Chuông gọi Ho-Oh."
  },
  {
    name: "Dialga • Palkia • Giratina",
    region: "Sinnoh / Hisui",
    monument: "Cột Đá Thời Không & Thế Giới Méo Mó (Distortion World)",
    how: "Dùng Adamant Orb / Lustrous Orb và Chuỗi Đỏ (Red Chain từ bộ ba hồ Uxie, Mesprit, Azelf) tại Spear Pillar; bước qua cổng Không Gian Méo Mó để săn Giratina."
  },
  {
    name: "Reshiram • Zekrom • Kyurem",
    region: "Unova / Galar",
    monument: "Lâu Đài Rồng Cổ Unova & Hang Băng Tuyệt Đối",
    how: "Sạc đầy Light Stone (Đá Ánh Sáng + Ngọc Lửa) để hồi sinh Reshiram, hoặc Dark Stone (Đá Bóng Tối + Ngọc Điện) để đánh thức Zekrom."
  },
  {
    name: "Zacian • Zamazenta • Eternatus",
    region: "Unova / Galar",
    monument: "Rừng Ngủ Say (Slumbering Weald) & Tháp Năng Lượng",
    how: "Tìm Thanh Kiếm Gỉ Sét (Rusted Sword) và Khiên Gỉ Sét (Rusted Shield) tại đền cổ trong rừng sương mù để triệu hồi song vương Galar."
  },
  {
    name: "Kubfu & Urshifu (2 Thế Võ)",
    region: "Unova / Galar",
    monument: "Võ Đường Làng Truyền Thống & Song Tháp Ác / Thủy",
    how: "Tìm Võ Đường (Traditional Village Dojo), đánh bại Đại Sư Phụ Mustard để nhận Kubfu, sau đó chinh phục Tháp Nước hoặc Tháp Bóng Tối đọc Bí Kíp tiến hóa Urshifu!"
  },
  {
    name: "Darkrai & Cresselia",
    region: "Sinnoh / Hisui",
    monument: "Đảo Trăng Non & Đảo Trăng Tròn",
    how: "Thổi Còi Trăng Khuyết (Newmoon Whistle) trong đêm tối để gọi Darkrai từ ác mộng, hoặc Còi Trăng Tròn (Fullmoon Whistle) để triệu hồi Cresselia."
  },
  {
    name: "Bộ Ba Titan: Regirock • Regice • Registeel • Regigigas",
    region: "Hoenn",
    monument: "Hầm Mộ Phong Ấn Cổ & Đền Băng Tuyết Snowpoint",
    how: "Giải mã các hầm mộ đá, băng và thép bằng Bình Ấn (Urns) / Búa Titan để thu phục đủ bộ Golem, sau đó đánh thức Vua Khổng Lồ Regigigas."
  },
  {
    name: "Keldeo & Bộ Tứ Kiếm Công Lý",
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

function copyPokemonInvite() {
  const text = [
    "⚡ SERVER POKÉMON COBBLEMON 3D 100% MOD - HUNGKAN ⚡",
    "• Phiên bản: Minecraft Fabric 1.21.1 (43 Mod: 1025+ Pokémon 3D, Cưỡi Thú Bay/Bơi, Tiến Hóa Mega/Terastal/Z-Move/Dynamax, 800+ HLV Gym, Raid Boss, 30+ Đền Huyền Thoại, Việt Hóa 100% + X3 FPS Laptop yếu!)",
    "• IP Radmin VPN: 26.232.81.138:25567 (Server treo ngầm 24/7, bấm vào là tự bật!)",
    "• Tải file cài tự động 1-Click (.mrpack) & xem hướng dẫn tại: https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/"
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
      <div class="legend-top">
        <div class="legend-name">👑 ${item.name}</div>
        <span class="legend-region">${item.region}</span>
      </div>
      <div class="legend-meta">🏛️ ${item.monument}</div>
      <div class="legend-how">${item.how}</div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  // Hero mod pills
  document.getElementById("hero-mod-pills").innerHTML = HERO_MOD_PILLS.map(p =>
    `<span style="font-size:0.74rem;font-weight:700;padding:4px 10px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#e2e8f0;">${p}</span>`
  ).join("");

  // Keybinds
  const deck = document.getElementById("key-deck");
  deck.innerHTML = KEYBINDS.map((k, idx) => `
    <button class="key-btn ${idx === 0 ? 'active' : ''}" onclick="selectKeybind(${idx})">
      <span class="key-cap">${k.key}</span>
      <span class="key-name">${k.label}</span>
    </button>
  `).join("");
  selectKeybind(0);

  // Legendaries
  renderLegendaries();

  // Full mod categories
  document.getElementById("full-mods-grid").innerHTML = MOD_CATEGORIES.map(c => `
    <div class="mech-card">
      <div class="mech-icon">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
  `).join("");
});
