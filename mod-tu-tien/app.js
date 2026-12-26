/* eslint-disable no-unused-vars */
const CAT = window.MOD_EXTRACTED_CATALOG || {};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normVn(str) {
  return String(str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyText(text, msg) {
  navigator.clipboard.writeText(text).then(() => showToast(msg || 'Đã sao chép!'));
}

function copyInviteModpack() {
  const txt = [
    '⚔️ SERVER SINH TỒN MOD TU TIÊN 1.20.1 — HUNGKAN ⚔️',
    '• Phiên bản: Forge 1.20.1 (47.4.32) — 21 Mod Tiên Hiệp & Kiếm Hiệp 3D + Việt Hóa 100%',
    '• Cổng Server (Tự bật 24/7): <IP_Radmin_HungKan>:25566',
    '• Tải gói cài 1 chạm (.mrpack) & xem Cẩm Nang / Phím Tắt / Boss / Công Thức tại:',
    window.location.href,
  ].join('\n');
  copyText(txt, 'Đã copy bài mời chơi Mod Tu Tiên 1.20.1!');
}

/* =========================================================================
   1. 21 MODS ROSTER & 8-STEP WALKTHROUGH
   ========================================================================= */
const MODS_21 = [
  { name: 'Xiaoxiang Cultivation World (275MB)', tag: 'pill-gold' },
  { name: 'Trường Sinh Quyết (ChangShengJue)', tag: 'pill-gold' },
  { name: 'Epic Fight 3D Combat', tag: 'pill-cyan' },
  { name: 'Epic Fight: Sword Soaring (Ngự Kiếm)', tag: 'pill-cyan' },
  { name: 'Epic Fight: Invincible Lib', tag: 'pill-cyan' },
  { name: 'SlashBlade: Resharped (Thần Đao)', tag: 'pill-cyan' },
  { name: 'SlashBlade RenderFix', tag: 'pill-cyan' },
  { name: 'Packet Fixer 3.3.2 (8.3M String)', tag: 'pill-crimson' },
  { name: 'Waystones (Bia Dịch Chuyển)', tag: 'pill-jade' },
  { name: 'Xaero’s Minimap', tag: 'pill-jade' },
  { name: 'Xaero’s World Map', tag: 'pill-jade' },
  { name: 'Just Enough Items (JEI)', tag: 'pill-jade' },
  { name: 'Jade (Soi Chỉ Số Khối/Quái)', tag: 'pill-jade' },
  { name: 'Patchouli (Sách Bí Kíp)', tag: 'pill-jade' },
  { name: 'TerraBlender (Quần Xã Tiên Hiệp)', tag: 'pill-violet' },
  { name: 'GeckoLib 4.8.6', tag: 'pill-violet' },
  { name: 'Balm', tag: 'pill-violet' },
  { name: 'MezzConfig', tag: 'pill-violet' },
  { name: 'Embeddium (Tăng FPS)', tag: 'pill-jade' },
  { name: 'ModernFix', tag: 'pill-jade' },
  { name: 'FerriteCore (Giảm RAM)', tag: 'pill-jade' },
];

const WALKTHROUGH_8 = [
  {
    step: 'BƯỚC 1 • KHỞI ĐẦU PHÀM NHÂN',
    title: 'Ghép Sách Cẩm Nang & Bồ Đoàn Tọa Thiền',
    desc: 'Đào mỏ tìm 1 viên Linh Thạch Hạ Phẩm đầu tiên. Ghép 1 Quyển Sách + 1 Linh Thạch Hạ Phẩm ra Sách Bí Kíp Tu Tiên (Cultivation Compendium), và ghép 3 Len + 3 Ván Gỗ làm Bồ Đoàn (Cushion) đặt xuống đất ngồi thiền tăng mạnh tốc độ hút khí.',
  },
  {
    step: 'BƯỚC 2 • CẢM ỨNG LINH KHÍ',
    title: 'Mở Bảng Tu Luyện [G] & Lắp Công Pháp Đầu Tiên',
    desc: 'Phàm nhân bắt buộc phải học và lắp ít nhất 1 cuốn Công Pháp (dù là Mảnh Vỡ Công Pháp / Công Pháp Phàm Trần) trong Bảng Tu Luyện [G] thì cơ thể mới tự động hút hạt Linh Khí xung quanh. Xem luôn Linh Căn & Đạo Thể bẩm sinh của bạn tại đây!',
  },
  {
    step: 'BƯỚC 3 • KHAI KHOÁNG & TẦM MẠCH',
    title: 'Đào Mỏ Linh Thạch, Hàn Thiết, Chu Sa & Suối Linh Mạch',
    desc: 'Xuống lòng đất đào Quặng Linh Thạch (Hạ/Trung/Thượng/Cực Phẩm), Hàn Thiết (Cold Iron), Chu Sa (Cinnabar). Nơi có mạch Linh Thạch phẩm cao rất dễ sinh ra Suối Linh Mạch (Spirit Vein Spring) — nơi vàng để lập Động Phủ!',
  },
  {
    step: 'BƯỚC 4 • KHAI LÒ ĐAN & LUYỆN KHÍ',
    title: 'Xây Đan Lô Đa Khối & Lò Luyện Pháp Bảo',
    desc: 'Ghép Lõi Đan Lô (4 Phôi Đồng + 1 Linh Thạch Hạ Phẩm) và Lõi Luyện Khí, đặt xuống và xây cấu trúc lò bao quanh rồi bấm chuột phải mở giao diện. Hái Linh Thảo luyện Tụ Khí Đan, Trúc Cơ Đan, Vấn Tâm Đan và rèn Phi Kiếm, Túi Trữ Vật [B].',
  },
  {
    step: 'BƯỚC 5 • MẠNG LƯỚI PHÙ VĂN & TRẬN PHÁP',
    title: 'Khắc Tuyến Linh Mạch, Cắm Trận Kỳ & Họa Phù',
    desc: 'Đặt Lõi Linh Mạch Vân Linh (Yunling Reservoir) rồi cầm Dao Khắc Phù Văn chuột phải lên mặt khối để vẽ đường dẫn Linh Khí nối thẳng tới Đan Lô, Bàn Trận Pháp (Core Plate + Trận Kỳ) và Máy Thái Sơ lưu trữ đồ bằng Đĩa Ngọc Thương Ngô!',
  },
  {
    step: 'BƯỚC 6 • BÁI SƯ & KHAI TÔNG LẬP PHÁI',
    title: 'Khám Phá Thành Trì Cổ Phong & Lập Tông Môn',
    desc: 'Du ngoạn các Thành Trì, Võ Quán Trường Sinh Quyết và Tông Môn tự nhiên (ví dụ ngay tọa độ X: -216, Z: 216). Gia nhập làm Đệ Tử hoặc tự lập Tông Môn, dựng Hộ Sơn Đại Trận 4 Trụ, thu nhận Đệ Tử NPC và kéo thả phân công Điện Đường!',
  },
  {
    step: 'BƯỚC 7 • NGỰ KIẾM 3D & THẦN ĐAO',
    title: 'Bật Epic Fight, Học Sách Đạp Kiếm & Rèn SlashBlade',
    desc: 'Tìm/rèn Sách Kỹ Năng Sword Soaring lắp vào bảng Kỹ Năng Epic Fight để nhảy [Space] đạp kiếm bay lượn trên mây, bấm [Y] dùng Thần Thức điều khiển Bản Mệnh Phi Kiếm, hoặc rèn Thần Đao SlashBlade chém Kiếm Khí 3D!',
  },
  {
    step: 'BƯỚC 8 • NGHỊCH THIÊN ĐỘ KIẾP & PHI THĂNG',
    title: 'Chém Tâm Ma, Chống Cửu Thiên Lôi Kiếp & Mở 8 Giới',
    desc: 'Khi Tu Vi viên mãn, bấm [K] để Đột Phá! Chuẩn bị sẵn Trận Pháp Hộ Thân, Vấn Tâm Đan & Dẫn Kiếp Đan để vượt qua Boss Kim Đan Nội Cảnh, Hư Không Khảo Nghiệm, Tâm Ma và Sấm Sét Thiên Kiếp — phi thăng Linh Giới, Ma Giới, Địa Phủ & Bí Cảnh!',
  },
];

/* =========================================================================
   2. EXACT KEYBINDS (FROM REAL CLIENT OPTIONS.TXT) & VISUAL KEYBOARD
   ========================================================================= */
const KEYBINDS = [
  // Xiaoxiang Cultivation
  { key: 'G', rawKey: 'G', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Mở Bảng Tu Luyện & Cảnh Giới', desc: 'Xem Cảnh Giới, Linh Căn, Đạo Thể, lắp Công Pháp, quản lý Tông Môn & Thuộc Tính.', conflict: true },
  { key: 'K', rawKey: 'K', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Đột Phá Cảnh Giới / Độ Kiếp', desc: 'Bấm khi thanh Tu Vi đạt 100% để bắt đầu đột phá tiểu cảnh giới hoặc dẫn Thiên Kiếp.', conflict: true },
  { key: 'V', rawKey: 'V', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Mở Vòng Tròn Pháp Thuật (Spell Wheel)', desc: 'Giữ phím V rê chuột chọn nhanh Pháp Thuật / Kiếm Quyết đã học.', conflict: false },
  { key: 'R', rawKey: 'R', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Thi Triển Pháp Thuật / Bật Tắt Nội Tại', desc: 'Phóng ngay Pháp Thuật đang chọn (hoặc bật/tắt hộ thuẫn, lĩnh vực, pháp thân).', conflict: true },
  { key: 'C', rawKey: 'C', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Mở Vòng Pháp Bảo (Treasure Wheel)', desc: 'Lấy nhanh, hoán đổi hoặc thu hồi Pháp Bảo & Phi Kiếm đang nuôi dưỡng.', conflict: false },
  { key: 'Z', rawKey: 'Z', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Mở Vòng Tròn Độn Thuật (Escape Wheel)', desc: 'Chọn loại thân pháp / độn quang (Ngự Phong, Huyết Độn, Lôi Độn, Hư Không Độn...).', conflict: false },
  { key: 'X', rawKey: 'X', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Thi Triển Độn Thuật / Thân Pháp', desc: 'Hóa thành đạo hào quang lướt đi tốc độ cao hoặc thoát vây tức thì.', conflict: false },
  { key: 'B', rawKey: 'B', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Mở Túi Trữ Vật Đang Đeo', desc: 'Mở ngay không gian Túi Trữ Vật Hạ/Trung/Thượng/Cực Phẩm mà không cần cầm lên tay.', conflict: false },
  { key: 'Y', rawKey: 'Y', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Thần Thức Ngự Bản Mệnh Phi Kiếm', desc: 'Nhập / thoát trạng thái xuất Thần Thức điều khiển Bản Mệnh Phi Kiếm trảm sát từ xa!', conflict: false },
  { key: 'J', rawKey: 'J', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Ngưng Đọng Căn Cơ (Sedimentation)', desc: 'Nén tu vi tích lũy để đổi lấy +1 điểm thuộc tính căn cơ vĩnh viễn.', conflict: false },
  { key: 'Left Alt', rawKey: 'ALT', cat: 'tutien', mod: 'Tu Tiên Giới', action: 'Ra Lệnh Linh Thú Giữ Vị Trí', desc: 'Cho Linh Thú / Yêu Thú thuần hóa đứng yên canh gác hoặc đi theo hộ pháp.', conflict: true },

  // Epic Fight + Sword Soaring + SlashBlade
  { key: 'R (Đổi sang F)', rawKey: 'R', cat: 'combat', mod: 'Epic Fight 3D', action: 'Chuyển Chế Độ Chiến Đấu 3D / Khai Thác', desc: 'Bật tư thế võ thuật 3D (chém combo, đỡ đòn, lướt né) hoặc tắt để đào block bình thường. Khuyên đổi sang phím F!', conflict: true },
  { key: 'K (Đổi sang H)', rawKey: 'K', cat: 'combat', mod: 'Epic Fight 3D', action: 'Mở Bảng Chỉnh Kỹ Năng Epic Fight', desc: 'Lắp Sách Kỹ Năng Né Đòn, Nội Tại, Kiếm Kỹ và Sách Ngự Kiếm Sword Soaring. Khuyên đổi sang phím H!', conflict: true },
  { key: 'Left Alt', rawKey: 'ALT', cat: 'combat', mod: 'Epic Fight 3D', action: 'Thân Pháp Lướt Né Đòn (Dodge)', desc: 'Lộn nhào / lướt bước ảo ảnh né sát thương Boss theo hướng di chuyển.', conflict: true },
  { key: 'Chuột Phải', rawKey: 'RMB', cat: 'combat', mod: 'Epic Fight 3D', action: 'Đỡ Đòn / Phản Kích (Guard / Parry)', desc: 'Giữ Chuột Phải khi ở chế độ Chiến Đấu để gạt đòn kiếm và phản chấn.', conflict: false },
  { key: 'G / Chuột Giữa', rawKey: 'MMB', cat: 'combat', mod: 'Epic Fight 3D', action: 'Khóa Mục Tiêu Boss (Lock-On)', desc: 'Khóa góc nhìn tự động xoay theo Boss; lăn/di chuột để chuyển mục tiêu. Khuyên đặt Chuột Giữa!', conflict: true },
  { key: 'Space (Trên Không)', rawKey: 'SPACE', cat: 'combat', mod: 'Sword Soaring', action: 'Đạp Phi Kiếm Cất Cánh & Tăng Tốc', desc: 'Khi đã học sách Sword Soaring và cầm kiếm: nhảy trên không nhấn Space để đạp kiếm bay & giữ Space tăng tốc!', conflict: false },
  { key: 'Tab', rawKey: 'TAB', cat: 'combat', mod: 'Sword Soaring', action: 'Đổi Chế Độ Bay Ngự Kiếm', desc: 'Chuyển đổi linh hoạt giữa các tư thế lướt kiếm trên không.', conflict: false },
  { key: 'Ctrl + Chuột Phải', rawKey: 'CTRL', cat: 'combat', mod: 'Sword Soaring', action: 'Tuyệt Kỹ Thần Kiếm / Vạn Kiếm Quy Tông', desc: 'Kích hoạt đại chiêu kiếm đạo đặc biệt của thần kiếm (Vatansever, Huyền Minh Trận, Vạn Kiếm...).', conflict: false },
  { key: 'Mouse 5', rawKey: 'MB5', cat: 'combat', mod: 'Sword Soaring', action: 'Thu Thần Kiếm Vatansever Sau Lưng', desc: 'Đeo hoặc rút thanh thần kiếm cổ đại Vatansever lơ lửng sau lưng.', conflict: false },
  { key: 'Giữ Chuột Phải / V', rawKey: 'RMB', cat: 'combat', mod: 'SlashBlade', action: 'Tuyệt Kỹ Kiếm Khí (Slash Art) & Huyễn Ảnh Kiếm', desc: 'Cầm Thần Đao SlashBlade chém combo liên hoàn, giữ thả Chuột Phải tung Kiếm Khí (SA) và gọi Huyễn Ảnh Kiếm!', conflict: false },

  // Map, JEI, Jade
  { key: 'M', rawKey: 'M', cat: 'util', mod: 'Xaero World Map', action: 'Mở Bản Đồ Thế Giới Toàn Cảnh', desc: 'Xem toàn bộ đại lục đã khám phá, thành trì, tông môn và chuột phải tạo điểm dịch chuyển.', conflict: false },
  { key: ']', rawKey: ']', cat: 'util', mod: 'Xaero Minimap', action: 'Cài Đặt Bản Đồ Nhỏ (Minimap)', desc: 'Chỉnh kích thước radar góc màn hình, hiện chấm Yêu Thú / NPC / Hang Động.', conflict: false },
  { key: 'R (Trong Túi Đồ)', rawKey: 'R', cat: 'util', mod: 'JEI Công Thức', action: 'Xem Công Thức Chế Tạo Vật Phẩm', desc: 'Trỏ chuột vào bất kỳ Đan Dược / Pháp Bảo nào bên phải túi đồ rồi bấm R để xem cách chế!', conflict: false },
  { key: 'U (Trong Túi Đồ)', rawKey: 'U', cat: 'util', mod: 'JEI Công Thức', action: 'Xem Nguyên Liệu Dùng Để Chế Gì', desc: 'Trỏ chuột vào Linh Thảo / Khoáng Sản bất kỳ rồi bấm U để biết nó luyện được những Đan hay Kiếm nào!', conflict: false },
  { key: 'A (Trong Túi Đồ)', rawKey: 'A', cat: 'util', mod: 'JEI Công Thức', action: 'Ghim Vật Phẩm Đang Cần Tìm (Bookmark)', desc: 'Ghim công thức mục tiêu sang cột trái màn hình túi đồ để tiện gom nguyên liệu.', conflict: false },
  { key: 'Ctrl + F', rawKey: 'F', cat: 'util', mod: 'JEI Công Thức', action: 'Nhảy Nhanh Vào Ô Tìm Đồ Tiếng Việt', desc: 'Gõ tên Tiếng Việt (VD: "Linh Thạch", "Đan", "Phi Kiếm", "Trận") để lọc ngay trong túi đồ!', conflict: false },
  { key: 'Left Shift', rawKey: 'SHIFT', cat: 'util', mod: 'Jade HUD', action: 'Soi Chi Tiết Khối Trận Pháp / Đan Lô / Quái', desc: 'Nhìn vào khối hoặc sinh vật và giữ Shift để xem chi tiết Linh Lực, chủ sở hữu và hiệu ứng.', conflict: false },
  { key: 'Fn + 3 + T (F3+T)', rawKey: 'T', cat: 'util', mod: 'Hệ Thống', action: 'Nạp Lại Gói Tài Nguyên Việt Hóa Nóng', desc: 'Tổ hợp phím nạp lại Gói Việt Hóa & Âm Thanh ngay trong game không cần khởi động lại.', conflict: false },
];

const KB_ROWS = [
  [
    { code: 'ESC', label: 'Esc', sub: 'Menu' },
    { code: '1', label: '1' }, { code: '2', label: '2' }, { code: '3', label: '3' },
    { code: '4', label: '4' }, { code: '5', label: '5' }, { code: '6', label: '6' },
    { code: '7', label: '7' }, { code: '8', label: '8' }, { code: '9', label: '9' },
    { code: '0', label: '0' }, { code: '-', label: '-' }, { code: '=', label: '=' },
    { code: 'BKSP', label: 'Back', cls: 'w-18' },
  ],
  [
    { code: 'TAB', label: 'Tab', sub: 'Bay Kiếm', cls: 'w-15', style: 'bound-combat' },
    { code: 'Q', label: 'Q' }, { code: 'W', label: 'W' }, { code: 'E', label: 'E', sub: 'Túi Đồ' },
    { code: 'R', label: 'R', sub: 'Pháp Thuật', style: 'bound-conflict' },
    { code: 'T', label: 'T', sub: 'Chat' },
    { code: 'Y', label: 'Y', sub: 'Ngự Kiếm', style: 'bound-tu-tien' },
    { code: 'U', label: 'U', sub: 'Công Dụng', style: 'bound-util' },
    { code: 'I', label: 'I' }, { code: 'O', label: 'O' }, { code: 'P', label: 'P' },
    { code: '[', label: '[' },
    { code: ']', label: ']', sub: 'Minimap', style: 'bound-util' },
  ],
  [
    { code: 'CAPS', label: 'Caps', cls: 'w-18' },
    { code: 'A', label: 'A', sub: 'Ghim JEI', style: 'bound-util' },
    { code: 'S', label: 'S' }, { code: 'D', label: 'D' },
    { code: 'F', label: 'F', sub: 'Gợi ý: Võ 3D', style: 'bound-combat' },
    { code: 'G', label: 'G', sub: 'Bảng Tu Vi', style: 'bound-conflict' },
    { code: 'H', label: 'H', sub: 'Gợi ý: Skill', style: 'bound-combat' },
    { code: 'J', label: 'J', sub: 'Căn Cơ +1', style: 'bound-tu-tien' },
    { code: 'K', label: 'K', sub: 'Đột Phá!', style: 'bound-conflict' },
    { code: 'L', label: 'L' }, { code: ';', label: ';' },
    { code: 'ENTER', label: 'Enter', cls: 'w-18' },
  ],
  [
    { code: 'SHIFT', label: 'Shift', sub: 'Soi Jade', cls: 'w-22', style: 'bound-util' },
    { code: 'Z', label: 'Z', sub: 'Vòng Độn', style: 'bound-tu-tien' },
    { code: 'X', label: 'X', sub: 'Độn Quang', style: 'bound-tu-tien' },
    { code: 'C', label: 'C', sub: 'Pháp Bảo', style: 'bound-tu-tien' },
    { code: 'V', label: 'V', sub: 'Vòng Phép', style: 'bound-tu-tien' },
    { code: 'B', label: 'B', sub: 'Túi Trữ Vật', style: 'bound-tu-tien' },
    { code: 'N', label: 'N' },
    { code: 'M', label: 'M', sub: 'World Map', style: 'bound-util' },
    { code: ',', label: ',' }, { code: '.', label: '.' }, { code: '/', label: '/' },
  ],
  [
    { code: 'CTRL', label: 'Ctrl', sub: '+RMB Kiếm Kỹ', cls: 'w-15', style: 'bound-combat' },
    { code: 'ALT', label: 'Alt', sub: 'Né / Linh Thú', cls: 'w-15', style: 'bound-conflict' },
    { code: 'SPACE', label: 'Space — Đạp Phi Kiếm Bay & Tăng Tốc', cls: 'w-space', style: 'bound-combat' },
    { code: 'LMB', label: 'Chuột Trái', sub: 'Combo 3D', cls: 'w-18', style: 'bound-combat' },
    { code: 'RMB', label: 'Chuột Phải', sub: 'Đỡ / Kiếm Khí', cls: 'w-18', style: 'bound-combat' },
    { code: 'MMB', label: 'Chuột Giữa', sub: 'Lock Boss', cls: 'w-18', style: 'bound-combat' },
  ],
];

/* =========================================================================
   3. 34 BOSSES, MYTHICAL BEASTS, TRIBULATION BOSSES & WUXIA GRANDMASTERS
   ========================================================================= */
const BESTIARY = [
  // Đại Boss Tiên Giới & Thượng Cổ (Xiaoxiang)
  {
    name: 'Mặc Uyên — Đọa Lạc Kiếm Tiên',
    en: 'Mo Yuan, the Fallen Sword Immortal (moyuan)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Tiên Cấp / Đại Boss Kiếm Đạo ★★★★★★★★★★',
    habitat: 'Di Tích Cổ Tiên / Bí Cảnh Kiếm Mộ',
    skills: 'Diệt Thế Kiếm Ý (Extinction Sword Intent) — triệu hồi kiếm vực hủy diệt diện rộng, xuyên thủng hộ thuẫn thông thường.',
    strategy: 'Chuẩn bị Tiên Y phẩm cao, Phù Hộ Thân, Độn Thuật [X] để lướt khỏi vùng Diệt Thế Kiếm Ý khi Mặc Uyên tụ kiếm.',
    drops: 'Bí Tịch Kiếm Đạo Thượng Cổ, Pháp Bảo Phi Kiếm Phẩm Cao, Tinh Hoa Tiên Kim & Linh Thạch Cực Phẩm.',
  },
  {
    name: 'Đông Phương Thanh Long',
    en: 'Azure Dragon (qinglong)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Thánh Thú Tứ Tượng ★★★★★★★★★★',
    habitat: 'Linh Giới Thượng Giới / Thâm Uyên Tứ Hải',
    skills: 'Long Uy Chấn Thiên, Hô Phong Hoán Vũ, Thủy Lôi Long Tức quét sạch bầu trời.',
    strategy: 'Không đứng trực diện đầu rồng; dùng Ngự Kiếm Phi Hành cơ động trên không kết hợp Pháp Thuật Thổ/Kim khắc chế.',
    drops: 'Long Lân Thanh Long (rèn Thanh Long Đao & Thanh Long Khôi), Tinh Huyết Thần Thú, Công Pháp Tổ Long.',
  },
  {
    name: 'Thượng Cổ Hung Thú Thao Thiết',
    en: 'Taotie — Gluttonous Fiend (taotie)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Thượng Cổ Hung Thú ★★★★★★★★★☆',
    habitat: 'Ma Giới / Hoang Cổ Hung Địa',
    skills: 'Thôn Thiên Thực Địa — tạo vòng xoáy hút người chơi và nuốt chửng Linh Lực cùng vật phẩm bay để hồi máu.',
    strategy: 'Giữ khoảng cách bằng Phi Kiếm tầm xa hoặc Bản Mệnh Phi Kiếm [Y], tuyệt đối dùng Độn Quang thoát ngay khi nó mở miệng hút.',
    drops: 'Hung Thú Nội Đan Cực Phẩm, Thôn Thiên Ma Công, Nguyên Liệu Luyện Khí Phẩm 8–9.',
  },
  {
    name: 'Bạch Tố Chân & Bạch Xà Tiên',
    en: 'Bai Suzhen & White Serpent (bai_suzhen / baishe)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Truyền Thuyết Yêu Tiên ★★★★★★★★★☆',
    habitat: 'Thủy Vực Tiên Cảnh / Linh Hồ',
    skills: 'Thanh Nguyên Tiên Thuật (Qingyuan Art), Thủy Mạn Kim Sơn, Hoán Hình Bạch Xà Cự Thú đa giai đoạn.',
    strategy: 'Mang theo Đan Giải Độc và Công Pháp Hỏa/Lôi; chú ý khi Bạch Tố Chân chuyển sang chân thân Bạch Xà.',
    drops: 'Yêu Tiên Nội Đan, Bí Tịch Thanh Nguyên & Thủy Hệ Tiên Thuật, Ngọc Bội Trân Quý.',
  },
  {
    name: 'Thâm Uyên Ác Mộng — Thị Uyên Cổ Nhãn',
    en: 'Abyssal Nightmare (shiyuan_guyan)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Bá Chủ Vực Thẳm ★★★★★★★★★☆',
    habitat: 'Vực Thẳm Hắc Ám / Ma Giới Thâm Tầng',
    skills: 'Thâm Uyên Giáp Xác (Abyssal Carapace) phản sát thương & tia mắt vực thẳm gây suy yếu thần hồn.',
    strategy: 'Chờ lớp Giáp Vực Thẳm tắt hiệu ứng phát sáng rồi mới dồn đại chiêu Kiếm Khí / Lôi Pháp.',
    drops: 'Hắc Tinh Vực Thẳm (Void Crystal), Giáp Xác Cổ Ma, Vật Liệu Rèn Bản Nguyên.',
  },
  {
    name: 'Thiên Khốc Lão Ma & Âm La Tông Đồ',
    en: 'Heavenweep Tianku & Yinluo Disciple (tianku)',
    cat: 'supreme_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Ma Đạo Cự Đầu ★★★★★★★★☆☆',
    habitat: 'Ma Tông Phế Tích / Chiến Trường Cổ',
    skills: 'Âm La Quỷ Thuật (Yinluo Art) — cắm Vạn Hồn Phiên triệu hồi Hồn Phiên Ác Linh (Banner Soul) và đệ tử Âm La vây công.',
    strategy: 'Phá hủy cột Hồn Phiên hoặc dùng Hỏa/Chính Đạo Trảm Quỷ Quyết quét sạch Hồn Phiên trước khi hạ Thiên Khốc.',
    drops: 'Âm La Ma Điển, Vạn Hồn Phiên Pháp Bảo, Huyết Tinh & Linh Thạch Thượng Phẩm.',
  },

  // Boss Độ Kiếp, Nội Cảnh & Địa Phủ
  {
    name: 'Mạnh Bà — Chúa Tể Địa Phủ',
    en: 'Meng Po (meng_po)',
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Địa Phủ Thần Minh ★★★★★★★★★☆',
    habitat: 'Chiều Không Gian Địa Phủ (Difu / Hoàng Tuyền)',
    skills: 'Địa Đạo Pháp Tướng (Earth Dao Manifestation) & xé rách Khe Nứt Âm Ty (Netherworld Rift) xóa ký ức / phong ấn pháp thuật.',
    strategy: 'Chỉ khiêu chiến khi đạt Hóa Thần / Luyện Hư trở lên; tránh đứng lên các vết nứt âm ty dưới mặt đất.',
    drops: 'Canh Mạnh Bà, Luân Hồi Ấn, Âm Linh Thạch & Bí Pháp Quỷ Đạo.',
  },
  {
    name: 'Quỷ Sai Câu Hồn Sứ (Hắc Bạch Vô Thường)',
    en: 'Soul Reaper (soul_reaper)',
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Âm Ty Chấp Pháp ★★★★★★★☆☆☆',
    habitat: 'Xuất hiện khi Thọ Nguyên cạn kiệt hoặc tại Địa Phủ',
    skills: 'Tỏa Hồn Xích — kéo Nguyên Thần lìa khỏi xác và áp giải thẳng xuống Địa Phủ đầu thai.',
    strategy: 'Luôn chú ý Thọ Nguyên (Lifespan) trong bảng [G], luyện Đan Tăng Thọ hoặc đột phá cảnh giới trước khi thọ nguyên cạn!',
    drops: 'Câu Hồn Tỏa, Âm Khí Tinh Hoa, Lệnh Bài Âm Ty.',
  },
  {
    name: 'Tâm Ma Kiếp (Bản Ngã Hắc Ám)',
    en: "Heart Demon (heart_demon)",
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Biến Thiên Theo Nghiệp Lực (50% – 125% Cảnh Giới Bạn)',
    habitat: 'Xuất hiện trực tiếp khi Độ Kiếp Đột Phá Đại Cảnh Giới',
    skills: 'Sao chép công pháp & chiến đấu với bạn: Đại Thiện thì Tâm Ma thấp hơn 2 cảnh giới (50% HP); Ác Nghiệp cao thì Tâm Ma mạnh hơn bạn 1 đại cảnh giới (125% HP & Linh Lực)!',
    strategy: 'Giữ Đạo Tâm thanh tịnh, uống Vấn Tâm Đan (Question Heart Pill) trước khi bấm [K] đột phá!',
    drops: 'Đạo Tâm Viên Mãn, mở khóa đột phá đại cảnh giới & Chân Nguyên miễn phí.',
  },
  {
    name: 'Kim Đan Nội Cảnh Tâm Tướng',
    en: 'Mindscape Golden Core Boss (golden_core_trial_boss)',
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Khảo Nghiệm Kết Đan ★★★★★★☆☆☆☆',
    habitat: 'Không Gian Nội Cảnh khi Trúc Cơ Viên Mãn đột phá Kim Đan',
    skills: 'Phóng Kim Đan Quang Hoàn và các đợt sóng Linh Lực khảo nghiệm căn cơ trong tâm cảnh.',
    strategy: 'Chuẩn bị đầy đủ Pháp Bảo, Đan Hồi Khí trước khi vào nội cảnh; đánh bại càng nhanh phẩm chất Kim Đan càng cao!',
    drops: 'Kết thành Kim Đan Thượng Phẩm / Cực Phẩm.',
  },
  {
    name: 'Hư Không Tâm Ảnh (Khảo Nghiệm Luyện Hư)',
    en: 'Void Trial Shadow (void_trial_shadow)',
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Khảo Nghiệm Luyện Hư ★★★★★★★★☆☆',
    habitat: 'Hư Không Thí Luyện khi Hóa Thần đột phá Luyện Hư',
    skills: 'Phân tách Hư Không Ảnh Tử và làm nhiễu loạn không gian, buộc tu sĩ phải ổn định Hư Không Trận Nhãn.',
    strategy: 'Uống Phản Hư Đan (Void Return Pill) và vừa tiêu diệt Tâm Ảnh vừa giữ ổn định tâm hư không.',
    drops: 'Đột phá Luyện Hư Kỳ & lĩnh ngộ Không Gian Đạo.',
  },
  {
    name: 'Tiên Kim Binh Dũng & Kim Dực Thần Vệ',
    en: 'Immortal Gold Soldier / Winged (xianjin_bingyong)',
    cat: 'tribulation_boss',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Khôi Lỗi Cổ Tiên ★★★★★★★☆☆☆',
    habitat: 'Lăng Mộ Cổ Tiên / Bí Cảnh & Tháp Thí Luyện',
    skills: 'Thân thể bất hoại bằng Tiên Kim; bản Kim Dực có đôi cánh vàng lao bổ từ trên không với tốc độ cực nhanh.',
    strategy: 'Dùng Hỏa Pháp hoặc Lôi Pháp nung chảy giáp kim loại; tránh đấu vật lý thuần túy nếu không có Thần Đao xuyên giáp.',
    drops: 'Mảnh Tiên Kim, Lõi Khôi Lỗi Cổ Đại, Giáp Trụ Pháp Bảo.',
  },

  // Thần Thú, Linh Thú & Yêu Thú Sinh Tồn
  {
    name: 'Thanh Tiêu Ngọc Kỳ Lân',
    en: 'Qingxiao Jade Qilin (qingxiao_yulin)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Thụy Thú Tiên Giới ★★★★★★★★☆☆',
    habitat: 'Đỉnh Núi Linh Khí Đậm Đặc / Linh Giới',
    skills: 'Tường Thụy Ngọc Quang, đạp mây lướt gió và phóng Ngọc Lân Kiếm Khí hộ chủ.',
    strategy: 'Có thể thu phục làm Linh Thú cưỡi / hộ pháp siêu cấp (dùng phím [Alt] để điều khiển giữ vị trí).',
    drops: 'Ngọc Kỳ Lân Giác, Tinh Huyết Thụy Thú, Ngọc Tủy Linh Giới.',
  },
  {
    name: 'Huyền Đình Toan Nghê (Long Tử)',
    en: 'Xuanting Suanni (xuanting_suanni)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Long Tộc Thần Thú ★★★★★★★★☆☆',
    habitat: 'Lôi Sơn / Bí Cảnh Thượng Cổ',
    skills: 'Huyền Lôi Yên Vân — phun khói sấm tím tê liệt diện rộng. Tu sĩ có Đạo Thể Bán Yêu có thể lĩnh ngộ Thần Thông Yêu Huyết từ nó!',
    strategy: 'Kháng Lôi hoặc dùng Dị Linh Căn Thiên Lôi đối chiến rất lợi thế.',
    drops: 'Toan Nghê Lôi Đan, Mở khóa Thần Thông Yêu Huyết, Vật Liệu Phẩm Cao.',
  },
  {
    name: 'Hiên Viên Long Quy Cõng Núi',
    en: 'Xuanyuan Mountain-Bearing Dragon Turtle (xuanyuan_longgui)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Cự Thú Huyền Vũ Mạch ★★★★★★★★☆☆',
    habitat: 'Đại Dương Sâu / Đầm Lầy Cổ Đại',
    skills: 'Mai rùa bất động như núi Thái Sơn, triệu hồi Thâm Hải Ngọc Thương (Abyssal Jade Lance) đâm xuyên từ lòng đất.',
    strategy: 'Di chuyển liên tục tránh cột Ngọc Thương trồi lên; dùng Mộc Pháp hoặc Kiếm Quyết Xuyên Giáp.',
    drops: 'Long Quy Giáp (rèn Bảo Giáp Bất Động), Huyền Vũ Huyết Tinh, Yêu Đan Thủy Hệ.',
  },
  {
    name: 'Kim Vũ Huyền Hoàng Điểu',
    en: 'Ember-Plume Xuanhuang (jinyu_xuanhuang)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Thần Điểu Hỏa Hệ ★★★★★★★☆☆☆',
    habitat: 'Núi Lửa / Rừng Ngô Đồng Tiên Cảnh',
    skills: 'Mưa Hỏa Vũ (Fire Feather) — rải hàng loạt lông vũ rực lửa nổ tung như thiên thạch từ bầu trời.',
    strategy: 'Dùng Thủy/Băng Pháp Thuật (Tường Băng, Khiên Huyền Thủy) chặn mưa lông lửa rồi dùng Ngự Kiếm áp sát.',
    drops: 'Kim Vũ Linh Dực, Hỏa Hoàng Yêu Đan, Nguyên Liệu Rèn Phi Kiếm Xích Viêm.',
  },
  {
    name: 'Thanh Khâu Cửu Vĩ Hồ Yêu',
    en: 'Qingqiu Fox (qingqiu_fox)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Linh Hồ Tộc ★★★★★★☆☆☆☆',
    habitat: 'Rừng Hoa Anh Đào / Đồi Thanh Khâu',
    skills: 'Thanh Khâu Hồ Hỏa (Qingqiu Foxfire) — lửa hồ ly màu ngọc bích thiêu đốt trực tiếp Linh Lực và mê hoặc tâm trí.',
    strategy: 'Giữ khoảng cách vừa phải, tránh chùm Hồ Hỏa đuổi theo.',
    drops: 'Thanh Khâu Hồ Đan, Lông Hồ Ly Tinh Thuần, Linh Thảo Quý.',
  },
  {
    name: 'Đông Hải Giao Nhân',
    en: 'Jiaoren — Mystic Merfolk (jiaoren)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Hải Tộc Linh Sinh ★★★★★★☆☆☆☆',
    habitat: 'Biển Sâu & Quần Đảo Tiên Cảnh',
    skills: 'Phóng Giao Châu (Jiao Pearl) thủy áp cao và điều khiển dòng nước xoáy.',
    strategy: 'Trang bị Công Pháp Thở Dưới Nước (Flowing Water / Black Turtle Art) trước khi xuống biển săn Giao Nhân.',
    drops: 'Giao Nhân Minh Châu (Jiao Pearl), Giao Tiêu (Lụa Giao Nhân may Tiên Y không thấm nước).',
  },
  {
    name: 'Sương Nha Tuyết Lang',
    en: 'Frostfang Snow Wolf (shuangya_xuelang)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Yêu Thú Băng Nguyên ★★★★★☆☆☆☆☆',
    habitat: 'Núi Tuyết / Quần Xã Băng Giá',
    skills: 'Săn theo bầy, nanh băng đóng cứng tốc độ di chuyển của con mồi.',
    strategy: 'Rất thích hợp để tu sĩ Luyện Khí – Trúc Cơ luyện kiếm và săn Yêu Đan Băng Hệ đầu game.',
    drops: 'Nanh Tuyết Lang, Da Sói Băng, Yêu Đan Băng Cấp 1–3.',
  },
  {
    name: 'Miêu Yêu U Hỏa & Cương Thi Cổ Mộ',
    en: 'Cat Demon (maoyao) & Jiangshi (jiangshi)',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Tà Vật Ban Đêm ★★★★☆☆☆☆☆☆',
    habitat: 'Rừng Đêm / Nghĩa Địa Cổ / Ma Giới',
    skills: 'Miêu Yêu bắn Ma Hỏa Xanh (Cat Ghostfire) thoắt ẩn thoắt hiện; Cương Thi mình đồng da sắt hút dương khí.',
    strategy: 'Dùng Phù Lục Lôi/Hỏa hoặc Công Pháp Trảm Quỷ (Demon-Slaying Art +sát thương lên tà vật).',
    drops: 'Âm Châu, Thi Độc Nha, Giấy Bùa Cổ & Linh Thạch Hạ Phẩm.',
  },
  {
    name: 'Tán Tu, Ma Tu & Huyền Dung Hộ Vệ',
    en: 'Wandering Cultivator & Xuanrong Guard',
    cat: 'spirit_beast',
    mod: 'Xiaoxiang Cultivation',
    realm: 'Luyện Khí » Hóa Thần (Đa Cấp Độ)',
    habitat: 'Đi tuần khắp Đại Lục, Thành Trì & Tông Môn',
    skills: 'Biết dùng đầy đủ Phi Kiếm, Khiên Hỏa Liên, Phong Nhận, Băng Kiếm và uống Đan Dược y như người chơi thật!',
    strategy: 'Dùng Jade / Thần Thức xem rõ Cảnh Giới của họ trước! Giao dịch, Bái Sư / Thu Đồ hoặc tỷ thí cẩn thận kẻo động vào lão quái vật!',
    drops: 'Túi Trữ Vật, Bí Tịch Công Pháp, Đan Dược & Linh Thạch.',
  },

  // Thập Đại Cao Thủ & Boss Võ Lâm (ChangShengJue - Trường Sinh Quyết)
  {
    name: 'Kiếm Tiên — Trương Đại Hiệp',
    en: 'Sword Immortal Zhang Daxia (sword_ming_xia)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Tuyệt Thế Danh Hiệp • Kiếm Đạo ★★★★★★★☆☆☆',
    habitat: 'Thành Trì Cổ Phong / Giang Hồ Lôi Đài',
    skills: 'Độc Cô Kiếm Pháp liên hoàn tốc độ cực nhanh, phá phòng thủ khiên chỉ trong chớp mắt.',
    strategy: 'Bật Epic Fight dùng Đỡ Đòn [Chuột Phải] đúng nhịp rồi phản kích, hoặc dùng Pháp Thuật khống chế từ xa.',
    drops: 'Bí Kíp Kiếm Pháp Giang Hồ, Danh Kiếm Cổ Đại, Lệnh Bài Anh Hùng & Tiền Đồng/Bạc.',
  },
  {
    name: 'Đao Thánh — Từ Đại Hiệp',
    en: 'Blade Sage Xu Daxia (knife_ming_xia)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Tuyệt Thế Danh Hiệp • Đao Đạo ★★★★★★★☆☆☆',
    habitat: 'Thành Trì Cổ Phong / Sơn Trang Võ Lâm',
    skills: 'Bá Đao Trảm — nhát bổ lực chấn động cực mạnh gây choáng và hất tung.',
    strategy: 'Tuyệt đối dùng Lướt Né [Alt] sang hai bên sườn thay vì đứng đỡ trực diện nhát bổ trọng đao.',
    drops: 'Bảo Đao Truyền Thuyết, Bí Kíp Đao Pháp & Trang Bị Võ Hiệp.',
  },
  {
    name: 'Bắc Quyền — Tiêu Đại Hiệp',
    en: 'Northern Fist Xiao Daxia (fist_ming_xia)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Tuyệt Thế Danh Hiệp • Quyền Pháp ★★★★★★★☆☆☆',
    habitat: 'Võ Quán Bắc Phương / Cổ Trấn',
    skills: 'Cách Sơn Đả Ngưu (Ge Shan Da Niu) — kình lực quyền pháp xuyên giáp đánh bật mục tiêu xa hàng chục thước.',
    strategy: 'Khóa mục tiêu và thả diều bằng Phi Kiếm hoặc cung tên / phi đao.',
    drops: 'Quyền Phổ Nội Gia, Hộ Uyển Võ Sư & Rượu Quý Giang Hồ.',
  },
  {
    name: 'Côn Vương — Đổng Đại Hiệp',
    en: 'Stick King Dong Daxia (clubbed_ming_xia)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Tuyệt Thế Danh Hiệp • Côn Pháp ★★★★★★★☆☆☆',
    habitat: 'Sơn Môn / Võ Trường Cổ Trấn',
    skills: 'Hoành Tảo Thiên Quân — múa trường côn quét 360 độ đẩy lùi mọi kẻ địch áp sát.',
    strategy: 'Chờ nhịp thu côn sau đòn xoay tròn để lao vào tung Tuyệt Kỹ Kiếm Khí.',
    drops: 'Hoàng Kim Trường Côn, Côn Pháp Bí Truyền & Giáp Võ Lâm.',
  },
  {
    name: 'Tứ Đại Bang Chủ Hắc Đạo (Kiếm • Đao • Thương • Côn)',
    en: 'Gang Leaders (sword / knife / lance / clubbed_gang_leader)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Thủ Lĩnh Bang Phái ★★★★★★☆☆☆☆',
    habitat: 'Tổng Đà Bang Phái & Sơn Trại Giang Hồ',
    skills: 'Thống lĩnh hàng chục Sơn Tặc (Bandit) & Thích Khách Phóng Phi Đao (Gang Assassin), dùng Bá Vương Thương & Hồng Anh Thương.',
    strategy: 'Dọn Thích Khách phóng phi đao ở vòng ngoài trước rồi mới solo với Bang Chủ để đoạt Tín Vật Bang Chủ!',
    drops: 'Lệnh Bài Bang Chủ (Gang Token), Bá Vương Thương, Phi Đao & Rương Kho Báu Bang Phái.',
  },
  {
    name: 'Mãnh Hổ Sơn Lâm & Cá Sấu Đầm Lầy',
    en: 'Tiger & Crocodile (chang_sheng_jue:tiger / croc)',
    cat: 'wuxia_boss',
    mod: 'Trường Sinh Quyết',
    realm: 'Dã Thú Hung Hãn ★★★★☆☆☆☆☆☆',
    habitat: 'Rừng Trúc, Rừng Rậm & Bờ Sông Đầm Lầy',
    skills: 'Mãnh Hổ vồ mồi tốc độ cao gây chảy máu; Cá Sấu phục kích dưới mép nước lực cắn cực lớn.',
    strategy: 'Nguồn nguyên liệu da hổ, cốt hổ, da cá sấu tuyệt vời cho giai đoạn đầu sinh tồn.',
    drops: 'Da Hổ, Hổ Cốt, Da Cá Sấu, Thịt Thú Hoang.',
  },
];

/* =========================================================================
   4. SECT SYSTEM ARCHITECTURE
   ========================================================================= */
const SECT_ROLES = [
  { rank: '1. Thái Thượng Lão Tổ (Sect Ancestor)', rights: 'Toàn quyền tối cao • Sửa luật Tông Môn, Đại Trận & Nhường ngôi' },
  { rank: '2. Chưởng Môn / Tông Chủ (Sect Master)', rights: 'Điều hành toàn bộ Điện Đường, Bản Thiết Kế, Lãnh Thổ & Ngoại Giao' },
  { rank: '3. Trưởng Lão (Elder)', rights: 'Quản lý Đệ Tử, phát nhiệm vụ tiếp tế, dẫn đội Tông Môn Chiến' },
  { rank: '4. Nội Môn Đệ Tử (Inner Disciple)', rights: 'Học Công Pháp trấn phái, vào Tháp Thí Luyện tầng sâu & Luyện Đan/Khí' },
  { rank: '5. Ngoại Môn Đệ Tử (Outer Disciple)', rights: 'Làm nhiệm vụ cống hiến, sử dụng rương công cộng & cơ sở cơ bản' },
  { rank: '6. Thủ Sơn Đệ Tử (Gate Disciple)', rights: 'Canh gác sơn môn, tuần tra biên giới lãnh thổ Hộ Sơn Trận' },
  { rank: '7. Tạp Dịch (Servant)', rights: 'Trồng trọt, khai khoáng, vận chuyển vật tư về kho Tông Môn' },
];

const SECT_ARRAY_PILLARS = [
  { icon: '💎', name: 'Lõi Linh Trận Bất Tử (Immortal Spirit Core)', desc: 'Trái tim năng lượng của toàn bộ Tông Môn. Hấp thụ và tích trữ Linh Lực khổng lồ để nuôi màn chắn Hộ Sơn suốt ngày đêm.' },
  { icon: '🛡️', name: 'Cờ Hộ Sơn Đại Trận (Sect Protection Flag)', desc: 'Tạo vòm kết giới chống phá hoại block, chặn đạn pháp thuật công thành và cấm kẻ xâm nhập trái phép.' },
  { icon: '🌫️', name: 'Cờ Mê Trận Hộ Sơn (Immortal Maze Flag)', desc: 'Phủ sương mù mê hoặc và làm rối loạn phương hướng bất kỳ kẻ địch nào bước vào lãnh thổ khi chưa có Lệnh Bài Thông Hành.' },
  { icon: '⚡', name: 'Đài Hồi Phục Linh Lõi (Core Rejuvenation Slot)', desc: 'Trụ nạp nhanh Linh Thạch / Linh Mạch giúp phục hồi tức thì độ bền kết giới khi Tông Môn bị vây công bằng Xe Công Thành!' },
];

const SECT_HALLS = [
  { name: '🏗️ Điện Xây Dựng (Construction Hall)', desc: 'Chọn Bản Thiết Kế (Blueprint) đặt xuống đất và kéo Đệ Tử vào Điện Xây Dựng: họ tự lấy gạch đá xây nhà — nếu thiếu block, mỗi 1 Linh Thạch Hạ Phẩm trong túi sẽ tự động hóa thành 1 block còn thiếu!' },
  { name: '💊 Đan Đỉnh Điện (Alchemy Hall)', desc: 'Phân công Đệ Tử có thiên phú Đan Đạo tự động luyện chế Đan Dược định kỳ nộp về kho Tông Môn.' },
  { name: '⚒️ Luyện Khí Điện (Refining Hall)', desc: 'Rèn đúc hàng loạt Phi Kiếm, Giáp Trụ, Pháp Bảo trang bị cho toàn bộ Đệ Tử trấn sơn.' },
  { name: '🌿 Linh Dược Viên (Herb Garden)', desc: 'Gieo trồng, chăm sóc và thu hoạch tự động Linh Thảo ngàn năm (Huyết Linh Chi, Âm Dương Hoa, Hoàng Kim Cúc...).' },
  { name: '🗼 Tháp Thí Luyện & Luận Võ Đài', desc: 'Vượt Tháp Thí Luyện Đệ Tử nhận điểm Cống Hiến thăng chức, hoặc mở Tông Môn Luận Võ (Sect Duel) & Bái Sư Thu Đồ (Mentorship).' },
];

/* =========================================================================
   5. 26 REALMS, 8 DIMENSIONS & 24 SPIRIT ROOTS
   ========================================================================= */
const REALMS_26 = [
  { tier: 'Nhân Giới • Khởi Đầu', name: '1. Phàm Nhân (Mortal)', note: 'Cần lắp 1 cuốn Công Pháp bất kỳ để bắt đầu cảm ứng hạt Linh Khí.' },
  { tier: 'Nhân Giới • Hạ Cảnh', name: '2. Luyện Khí Kỳ (Qi Refining)', note: 'Mở biển khí Đan Điền, dùng Túi Trữ Vật, Pháp Thuật Ngũ Hành sơ cấp & Đan Lô.' },
  { tier: 'Nhân Giới • Hạ Cảnh', name: '3. Trúc Cơ Kỳ (Foundation Building)', note: 'Đúc đạo cơ vững chắc, dùng Phi Kiếm sơ cấp, Bàn Trận Pháp & Họa Phù.' },
  { tier: 'Nhân Giới • Trung Cảnh', name: '4. Kim Đan Kỳ (Golden Core)', note: 'Vượt Boss Kim Đan Nội Cảnh để kết đan! Tuổi thọ tăng vọt, nuôi Bản Mệnh Phi Kiếm.' },
  { tier: 'Nhân Giới • Trung Cảnh', name: '5. Nguyên Anh Kỳ (Nascent Soul)', note: 'Phá đan thành anh, mở khóa công pháp Nguyên Anh & Thần Thức Ngự Kiếm tầm xa.' },
  { tier: 'Nhân Giới • Thượng Cảnh', name: '6. Hóa Thần Kỳ (Soul Formation)', note: 'Nguyên thần xuất khiếu, sơ bộ chạm tới pháp tắc thiên địa, đủ sức xuống Địa Phủ.' },
  { tier: 'Nhân Giới • Thượng Cảnh', name: '7. Luyện Hư Kỳ (Void Refining)', note: 'Vượt Khảo Nghiệm Hư Không Tâm Ảnh, bước vào hàng đại năng mở Bí Cảnh.' },
  { tier: 'Nhân Giới • Đỉnh Phong', name: '8. Hợp Thể Kỳ (Body Integration)', note: 'Nhục thân và Nguyên Thần hợp nhất, mở khóa các đại công pháp Trường Sinh cấp Tiên.' },
  { tier: 'Nhân Giới • Đỉnh Phong', name: '9. Đại Thừa Kỳ (Mahayana)', note: 'Đỉnh cao Nhân Giới, một tay lập Tông Môn bá chủ, chuẩn bị vật tư nghịch thiên độ kiếp.' },
  { tier: 'Ngưỡng Cửa Phi Thăng', name: '10. Độ Kiếp Kỳ (Tribulation Transcendence)', note: 'Đối mặt Cửu Thiên Lôi Kiếp & Tâm Ma Kiếp sinh tử để lột xác thành Tiên!' },
  { tier: 'Nhánh Tán Tiên (9 Kiếp)', name: '11. Nhất Kiếp » Cửu Kiếp Tán Tiên (Loose Immortal 1–9)', note: 'Nếu nhục thân hủy mà Nguyên Thần sống sót hoặc chọn đạo Tán Tiên: lịch luyện qua 9 lần Lôi Kiếp Tán Tiên cực mạnh!' },
  { tier: 'Tiên Giới • Chân Tiên', name: '12. Nhân Tiên (Human Immortal)', note: 'Chuyển hóa Linh Lực thành Tiên Lực (Immortal Qi), chính thức phi thăng Linh Giới!' },
  { tier: 'Tiên Giới • Chân Tiên', name: '13. Địa Tiên (Earth Immortal)', note: 'Nắm giữ địa mạch tiên giới, mở Tiểu Động Thiên riêng.' },
  { tier: 'Tiên Giới • Chân Tiên', name: '14. Thiên Tiên (Heavenly Immortal)', note: 'Tiêu dao cửu thiên, thọ cùng nhật nguyệt.' },
  { tier: 'Tiên Giới • Thượng Tiên', name: '15. Chân Tiên (True Immortal)', note: 'Chân linh bất diệt, thi triển trọn vẹn Tiên Thuật thượng giới.' },
  { tier: 'Tiên Giới • Thượng Tiên', name: '16. Huyền Tiên (Mystic Immortal)', note: 'Thấu hiểu huyền cơ âm dương ngũ hành.' },
  { tier: 'Tiên Giới • Kim Tiên', name: '17. Kim Tiên (Golden Immortal)', note: 'Bất hủ kim thân, thoát khỏi dòng sông vận mệnh thông thường.' },
  { tier: 'Tiên Giới • Kim Tiên', name: '18. Thái Ất Kim Tiên (Taiyi Golden Immortal)', note: 'Một phương Tiên Tôn thống lĩnh đại giáo Thượng Giới.' },
  { tier: 'Tiên Giới • Đỉnh Cao', name: '19. Đại La Kim Tiên (Daluo Golden Immortal)', note: 'Siêu thoát thời không, nhất chứng vĩnh chứng!' },
  { tier: 'Thánh Đạo • Hỗn Nguyên', name: '20. Hỗn Nguyên Kim Tiên', note: 'Chạm tới ngưỡng cửa Thánh Đạo Hồng Hoang.' },
  { tier: 'Thánh Đạo • Hỗn Nguyên', name: '21. Chuẩn Thánh (Quasi-Saint)', note: 'Nửa bước Thánh Nhân, uy áp chấn động chư thiên vạn giới.' },
  { tier: 'Thánh Đạo • Chí Cao', name: '22. Hỗn Nguyên Đại La Kim Tiên / Thiên Đạo Thánh Nhân', note: 'Nguyên thần gửi vào Thiên Đạo, vạn kiếp bất ma!' },
  { tier: 'Thánh Đạo • Chí Cao', name: '23. Hỗn Nguyên Vô Cực Đại La Kim Tiên', note: 'Vượt lên trên Thiên Đạo thông thường.' },
  { tier: 'Đại Đạo • Đỉnh Điểm', name: '24. Đạo Tổ (Dao Ancestor)', note: 'Tổ sư vạn đạo, truyền pháp khắp chư thiên.' },
  { tier: 'Đại Đạo • Tối Thượng', name: '25–26. Hỗn Nguyên Vô Cực Chí Cao Đại Đạo Thánh Nhân', note: 'Đỉnh cao tuyệt đối cuối cùng của Tiêu Tương Tu Tiên Giới!' },
];

const DIMENSIONS_8 = [
  { name: '🌏 1. Linh Giới Thượng Giới (lingjie)', desc: 'Thế giới phi thăng của Tiên Nhân với Đá Vân Thạch, Ngọc Tủy Linh Giới, Tùng Vân, Liễu Ngọc & Tiên Khí nồng đậm.' },
  { name: '🔥 2. Ma Giới (mojie)', desc: 'Đại lục hắc ám đầy Ma Khí, Thao Thiết, Ma Vật và khoáng sản luyện Ma Binh bá đạo.' },
  { name: '👻 3. Địa Phủ Luân Hồi (difu)', desc: 'Cõi âm của Mạnh Bà & Quỷ Sai — nơi linh hồn tử trận xuống đầu thai chuyển thế hoặc tu luyện Quỷ Đạo.' },
  { name: '🏛️ 4. Bí Cảnh Cổ Tiên (secret_realms)', desc: 'Không gian di tích ẩn giấu truyền thừa Tiên Đế, Tiên Kim Binh Dũng và Linh Thảo tuyệt chủng.' },
  { name: '🏞️ 5. Tiểu Động Thiên (small_dongtian)', desc: 'Không gian phúc địa bỏ túi riêng tư để bạn trồng linh dược, bế quan luyện đan tuyệt đối an toàn.' },
  { name: '🌌 6. Nội Thế Giới (inner_world)', desc: 'Thế giới bên trong đan điền của đại năng cảnh giới cao, tự sinh linh khí và quy tắc riêng.' },
  { name: '⚔️ 7. Lôi Đài Tông Môn (sect_arena)', desc: 'Không gian tỷ thí luận võ công bằng giữa các đệ tử và các đại tông môn.' },
  { name: '⏳ 8. Chiến Trường Lịch Sử (battle_history)', desc: 'Ảo cảnh tái hiện các đại chiến cổ đại để tu sĩ lịch luyện kiếm ý và thu thập di vật.' },
];

const SPIRIT_ROOTS_24 = [
  { rarity: 'Thiên Linh Căn (SSR)', name: 'Thiên Linh Căn • Kim', desc: 'Sát thương phép Kim +50%, tốn Linh Lực ×0.7, mỗi lần đột phá +1 Chân Nguyên miễn phí. (Phép Mộc bị khắc -50% sát thương, tốn ×2 Linh Lực).' },
  { rarity: 'Thiên Linh Căn (SSR)', name: 'Thiên Linh Căn • Mộc', desc: 'Sát thương phép Mộc +50%, tốn Linh Lực ×0.7, mỗi lần đột phá +1 Chân Nguyên miễn phí. (Phép Thổ -50% sát thương).' },
  { rarity: 'Thiên Linh Căn (SSR)', name: 'Thiên Linh Căn • Thủy', desc: 'Sát thương phép Thủy +50%, tốn Linh Lực ×0.7, mỗi lần đột phá +1 Chân Nguyên miễn phí. (Phép Hỏa -50% sát thương).' },
  { rarity: 'Thiên Linh Căn (SSR)', name: 'Thiên Linh Căn • Hỏa', desc: 'Sát thương phép Hỏa +50%, tốn Linh Lực ×0.7, mỗi lần đột phá +1 Chân Nguyên miễn phí. (Phép Thủy -50% sát thương).' },
  { rarity: 'Thiên Linh Căn (SSR)', name: 'Thiên Linh Căn • Thổ', desc: 'Sát thương phép Thổ +50%, tốn Linh Lực ×0.7, mỗi lần đột phá +1 Chân Nguyên miễn phí. (Phép Mộc -50% sát thương).' },
  { rarity: 'Dị Linh Căn (SSR+)', name: 'Dị Linh Căn • Thiên Lôi', desc: 'Sát thương Lôi Pháp +60%! Khi trời mưa bão Tốc Độ Tu Luyện ×1.2 và giảm 50% sát thương Sấm Sét Thiên Kiếp!' },
  { rarity: 'Dị Linh Căn (SSR+)', name: 'Dị Linh Căn • Huyền Băng', desc: 'Sát thương Băng/Thủy Pháp +60%! Ở vùng tuyết lạnh Tốc Độ Tu Luyện ×1.2 và miễn nhiễm đóng băng tuyết lún.' },
  { rarity: 'Chí Tôn Ẩn Căn (Special)', name: 'Thiên Đạo Ẩn Linh Căn', desc: 'Siêu thoát Ngũ Hành, không bị tương khắc! Phép Vô Thuộc Tính +50% sát thương, tốn Linh Lực chỉ ×0.5 và Linh Lực tối đa ×1.5!' },
  { rarity: 'Song Linh Căn (SR)', name: '10 Loại Song Linh Căn (Kim/Mộc/Thủy/Hỏa/Thổ đôi một)', desc: 'Phép thuộc 2 hệ sở trường +20% sát thương; các hệ còn lại chỉ -10%, dễ kết hợp song hệ công pháp.' },
  { rarity: 'Tam / Tứ Linh Căn (R / Phổ Thông)', name: 'Tam Linh Căn & Tứ Linh Căn', desc: 'Không bị phạt khắc hệ, học rộng mọi loại pháp thuật; Tam Linh Căn tăng Tốc Độ Tu Luyện ×1.15, Tứ Linh Căn ×1.1.' },
];

/* =========================================================================
   RENDERERS & INTERACTIVITY
   ========================================================================= */
let activeBookCat = 'ALL';
let activeBookId = null;
let selectedKbCode = 'ALL';
let activeKeyCat = 'ALL';
let activeBossCat = 'ALL';
let activeRecipeMode = 'crafting';
let selectedRecipeIdx = 0;
let activeWikiTab = 'realms';

function initHeroAndWalkthrough() {
  const badgeWrap = document.getElementById('mod-badges-wrap');
  if (badgeWrap) {
    badgeWrap.innerHTML = MODS_21
      .map((m) => `<span class="pill ${m.tag}" style="font-size:0.72rem;">${esc(m.name)}</span>`)
      .join('');
  }

  const stepWrap = document.getElementById('walkthrough-steps');
  if (stepWrap) {
    stepWrap.innerHTML = WALKTHROUGH_8
      .map(
        (s) => `
        <div class="step-card">
          <div class="step-num">${esc(s.step)}</div>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.desc)}</p>
        </div>`
      )
      .join('');
  }
}

/* GUIDEBOOK 75 CHAPTERS */
function initGuidebook() {
  const books = CAT.guidebook || [];
  const cats = [{ id: 'ALL', label: `Tất Cả (${books.length})` }];
  const seen = new Map();
  books.forEach((b) => {
    seen.set(b.category, { label: b.category_vi, count: (seen.get(b.category)?.count || 0) + 1 });
  });
  for (const [cid, info] of seen.entries()) {
    cats.push({ id: cid, label: `${info.label} (${info.count})` });
  }

  const tabsEl = document.getElementById('book-cat-tabs');
  if (tabsEl) {
    tabsEl.innerHTML = cats
      .map(
        (c) =>
          `<button class="tab-btn ${c.id === activeBookCat ? 'active' : ''}" onclick="setBookCat('${c.id}')">${esc(c.label)}</button>`
      )
      .join('');
  }
  renderGuidebookList();
}

function setBookCat(cat) {
  activeBookCat = cat;
  activeBookId = null;
  initGuidebook();
}

function renderGuidebookList() {
  const books = CAT.guidebook || [];
  const q = normVn(document.getElementById('book-search')?.value || '');
  const filtered = books.filter((b) => {
    if (activeBookCat !== 'ALL' && b.category !== activeBookCat) return false;
    if (!q) return true;
    const hay = normVn(`${b.title} ${b.category_vi} ${(b.pages || []).join(' ')}`);
    return hay.includes(q);
  });

  const listEl = document.getElementById('book-list');
  const readerEl = document.getElementById('book-reader');
  if (!listEl || !readerEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `<div style="padding:16px;color:var(--text-muted);">Không tìm thấy chương phù hợp.</div>`;
    readerEl.innerHTML = `<div style="color:var(--text-muted);">Hãy thử từ khóa khác.</div>`;
    return;
  }

  if (!activeBookId || !filtered.some((x) => x.id === activeBookId)) {
    activeBookId = filtered[0].id;
  }

  listEl.innerHTML = filtered
    .map(
      (b) => `
      <button class="book-item ${b.id === activeBookId ? 'active' : ''}" onclick="openBookChapter('${esc(b.id)}')">
        ${b.icon ? `<img src="${esc(b.icon)}" class="mc-icon" alt="" />` : `<span style="font-size:1.3rem;">📜</span>`}
        <div>
          <div style="font-weight:800;font-size:0.86rem;">${esc(b.title)}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);">${esc(b.category_vi)}</div>
        </div>
      </button>`
    )
    .join('');

  const cur = filtered.find((x) => x.id === activeBookId) || filtered[0];
  readerEl.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px;">
      ${cur.icon ? `<img src="${esc(cur.icon)}" class="mc-icon-lg" alt="" />` : `<span style="font-size:2rem;">📖</span>`}
      <div>
        <span class="pill pill-gold">${esc(cur.category_vi)}</span>
        <h3 style="font-size:1.35rem;font-weight:900;color:var(--gold-bright);margin-top:4px;">${esc(cur.title)}</h3>
      </div>
    </div>
    ${(cur.pages || [])
      .map(
        (pg, idx) => `
        <div class="book-page">
          <div style="font-size:0.72rem;font-weight:800;color:var(--cyan);margin-bottom:4px;">TRANG ${idx + 1}/${cur.pages.length}</div>
          ${esc(pg)}
        </div>`
      )
      .join('')}
  `;
}

function openBookChapter(id) {
  activeBookId = id;
  renderGuidebookList();
}

/* VISUAL KEYBOARD & KEYBINDS */
function initKeybinds() {
  const kbWrap = document.getElementById('visual-keyboard');
  if (kbWrap) {
    kbWrap.innerHTML = KB_ROWS
      .map(
        (row) => `
        <div class="kb-row">
          ${row
            .map(
              (k) => `
              <div class="kb-key ${k.cls || ''} ${k.style || ''}" data-kcode="${esc(k.code)}" onclick="selectKeyboardKey('${esc(k.code)}')">
                <span>${esc(k.label)}</span>
                ${k.sub ? `<span class="kb-sub">${esc(k.sub)}</span>` : ''}
              </div>`
            )
            .join('')}
        </div>`
      )
      .join('');
  }

  const tabs = [
    { id: 'ALL', label: `Tất Cả (${KEYBINDS.length})` },
    { id: 'tutien', label: '⚔️ Tu Tiên Giới (11)' },
    { id: 'combat', label: '🗡️ Epic Fight • Ngự Kiếm • SlashBlade (10)' },
    { id: 'util', label: '🗺️ Bản Đồ • Công Thức JEI • Jade (8)' },
  ];
  const tabWrap = document.getElementById('key-cat-tabs');
  if (tabWrap) {
    tabWrap.innerHTML = tabs
      .map((t) => `<button class="tab-btn ${t.id === activeKeyCat ? 'active' : ''}" data-kcat="${t.id}" onclick="setKeyCat('${t.id}')">${t.label}</button>`)
      .join('');
  }

  selectKeyboardKey('ALL');
}

function setKeyCat(cat) {
  activeKeyCat = cat;
  selectedKbCode = 'ALL';
  document.querySelectorAll('[data-kcat]').forEach((b) => b.classList.toggle('active', b.dataset.kcat === cat));
  document.querySelectorAll('[data-kcode]').forEach((el) => el.classList.remove('selected'));
  renderKeybindCards();
}

function selectKeyboardKey(code) {
  selectedKbCode = code;
  document.querySelectorAll('[data-kcode]').forEach((el) => {
    el.classList.toggle('selected', el.dataset.kcode === code);
  });

  const insp = document.getElementById('kb-inspector');
  if (insp) {
    if (code === 'ALL') {
      insp.innerHTML = `<strong>👆 Bấm vào bất kỳ phím màu nào trên bàn phím trên</strong> để soi chi tiết chức năng của phím đó (đang hiển thị toàn bộ <strong>${KEYBINDS.length}</strong> phím tắt).`;
    } else {
      const matches = KEYBINDS.filter((k) => k.rawKey === code);
      if (matches.length) {
        insp.innerHTML =
          `<div style="font-weight:900;color:var(--gold-bright);margin-bottom:6px;">🔍 Phím [${esc(code)}] đang gắn ${matches.length} chức năng:</div>` +
          matches
            .map(
              (m) =>
                `<div style="font-size:0.88rem;margin-bottom:4px;">• <strong>[${esc(m.mod)}] ${esc(m.action)}:</strong> <span style="color:#cbd5e1;">${esc(m.desc)}</span></div>`
            )
            .join('');
      } else {
        insp.innerHTML = `Phím <strong>[${esc(code)}]</strong> dùng cho di chuyển/thao tác Minecraft cơ bản — còn trống, bạn có thể gán tự do cho kỹ năng mới!`;
      }
    }
  }
  renderKeybindCards();
}

function renderKeybindCards() {
  const q = normVn(document.getElementById('key-search')?.value || '');
  const list = KEYBINDS.filter((k) => {
    if (selectedKbCode !== 'ALL' && k.rawKey !== selectedKbCode) return false;
    if (activeKeyCat !== 'ALL' && k.cat !== activeKeyCat) return false;
    if (!q) return true;
    return normVn(`${k.key} ${k.mod} ${k.action} ${k.desc}`).includes(q);
  });

  const wrap = document.getElementById('keybind-cards');
  if (!wrap) return;
  wrap.innerHTML = list
    .map(
      (k) => `
      <div class="key-card" style="${k.conflict ? 'border-color:rgba(255,93,115,0.42);' : ''}">
        <div>
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:5px;">
            <span class="pill ${k.cat === 'tutien' ? 'pill-gold' : k.cat === 'combat' ? 'pill-cyan' : 'pill-jade'}" style="font-size:0.68rem;">${esc(k.mod)}</span>
            ${k.conflict ? `<span class="pill pill-crimson" style="font-size:0.66rem;">Lưu ý trùng phím</span>` : ''}
          </div>
          <div style="font-weight:800;font-size:0.95rem;color:#fff;margin-bottom:4px;">${esc(k.action)}</div>
          <div style="font-size:0.83rem;color:var(--text-muted);">${esc(k.desc)}</div>
        </div>
        <span class="kbd-badge">${esc(k.key)}</span>
      </div>`
    )
    .join('');
}

const BESTIARY_IMAGES = [
  'assets/mobs/01-moyuan.jpg',
  'assets/mobs/02-qinglong.jpg',
  'assets/mobs/03-taotie.jpg',
  'assets/mobs/04-baishe.jpg',
  'assets/mobs/05-shiyuan-guyan.jpg',
  'assets/mobs/06-tianku.jpg',
  'assets/mobs/07-meng-po.jpg',
  'assets/mobs/08-soul-reaper.jpg',
  'assets/mobs/09-heart-demon.jpg',
  'assets/mobs/10-golden-core.jpg',
  'assets/mobs/11-void-shadow.jpg',
  'assets/mobs/12-xianjin-bingyong.jpg',
  'assets/mobs/13-qingxiao-yulin.jpg',
  'assets/mobs/14-xuanting-suanni.jpg',
  'assets/mobs/15-xuanyuan-longgui.jpg',
  'assets/mobs/16-jinyu-xuanhuang.jpg',
  'assets/mobs/17-qingqiu-fox.jpg',
  'assets/mobs/18-jiaoren.jpg',
  'assets/mobs/19-shuangya-xuelang.jpg',
  'assets/mobs/20-maoyao-jiangshi.jpg',
  'assets/mobs/21-wandering-cultivator.jpg',
  'assets/mobs/22-sword-ming-xia.jpg',
  'assets/mobs/23-knife-ming-xia.jpg',
  'assets/mobs/24-fist-ming-xia.jpg',
  'assets/mobs/25-clubbed-ming-xia.jpg',
  'assets/mobs/26-gang-leader.jpg',
  'assets/mobs/27-tiger-croc.jpg',
];

let activeBossModalIdx = -1;
let currentFilteredBestiary = [];

/* BESTIARY & BOSSES */
function initBestiary() {
  BESTIARY.forEach((b, i) => {
    b._idx = i;
    if (!b.img && BESTIARY_IMAGES[i]) b.img = BESTIARY_IMAGES[i];
  });
  const cats = [
    { id: 'ALL', label: `Tất Cả (${BESTIARY.length})` },
    { id: 'supreme_boss', label: '🔥 Đại Boss Tiên Giới & Hung Thú (6)' },
    { id: 'tribulation_boss', label: '⚡ Boss Độ Kiếp & Địa Phủ (6)' },
    { id: 'spirit_beast', label: '🐉 Thần Thú & Yêu Thú Sinh Tồn (9)' },
    { id: 'wuxia_boss', label: '🗡️ Cao Thủ & Boss Võ Lâm (6)' },
  ];
  const wrap = document.getElementById('boss-cat-tabs');
  if (wrap) {
    wrap.innerHTML = cats
      .map((c) => `<button class="tab-btn ${c.id === activeBossCat ? 'active' : ''}" data-bcat="${c.id}" onclick="setBossCat('${c.id}')">${c.label}</button>`)
      .join('');
  }
  renderBestiary();
  document.addEventListener('keydown', (e) => {
    if (activeBossModalIdx < 0) return;
    if (e.key === 'Escape') closeBoss3DModal();
    if (e.key === 'ArrowLeft') stepBoss3DModal(-1);
    if (e.key === 'ArrowRight') stepBoss3DModal(1);
  });
}

function setBossCat(cat) {
  activeBossCat = cat;
  document.querySelectorAll('[data-bcat]').forEach((b) => b.classList.toggle('active', b.dataset.bcat === cat));
  renderBestiary();
}

function tiltBoss3D(ev, el) {
  const rect = el.getBoundingClientRect();
  const px = (ev.clientX - rect.left) / rect.width;
  const py = (ev.clientY - rect.top) / rect.height;
  const rx = ((0.5 - py) * 13).toFixed(2);
  const ry = ((px - 0.5) * 15).toFixed(2);
  el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  const inner = el.querySelector('.boss-3d-inner');
  if (inner) inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03, 1.03, 1.03)`;
}

function resetBoss3D(el) {
  const inner = el.querySelector('.boss-3d-inner');
  if (inner) inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
}

function openBoss3DModal(globalIdx) {
  activeBossModalIdx = globalIdx;
  const modal = document.getElementById('boss-3d-modal');
  const body = document.getElementById('boss-modal-body');
  const b = BESTIARY[globalIdx];
  if (!modal || !body || !b) return;

  const pillMap = {
    supreme_boss: ['pill-crimson', '🔥 Đại Boss Tiên Giới'],
    tribulation_boss: ['pill-violet', '⚡ Độ Kiếp / Âm Ty'],
    spirit_beast: ['pill-jade', '🐉 Thần Thú / Yêu Thú'],
    wuxia_boss: ['pill-cyan', '🗡️ Cao Thủ Võ Lâm'],
  };
  const [pCls, pLbl] = pillMap[b.cat] || ['pill-gold', b.mod];

  body.innerHTML = `
    <div class="boss-modal-stage boss-3d-stage cat-${esc(b.cat)}" style="height:auto;cursor:grab;" onmousemove="tiltBoss3D(event, this)" onmouseleave="resetBoss3D(this)">
      <span class="boss-3d-tag">🧊 MÔ HÌNH 3D MINECRAFT • #${String(globalIdx + 1).padStart(2, '0')}/27</span>
      <div class="boss-3d-inner">
        <img src="${esc(b.img)}" alt="Mô hình 3D ${esc(b.name)}" />
      </div>
      <div class="boss-3d-sheen"></div>
      <span class="boss-mod-chip">📦 Mod: ${esc(b.mod)}</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:11px;padding-right:10px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <span class="pill ${pCls}">${pLbl}</span>
        <span class="pill pill-gold" style="font-size:0.74rem;">${esc(b.realm)}</span>
      </div>
      <div>
        <h3 style="font-size:1.45rem;font-weight:900;color:var(--gold-bright);line-height:1.25;">${esc(b.name)}</h3>
        <div style="font-family:var(--font-mono);font-size:0.82rem;color:var(--text-muted);margin-top:3px;">${esc(b.en)}</div>
      </div>
      <div class="boss-box">
        <strong style="color:#a5f3fc;">📍 Khu Vực Xuất Hiện:</strong> ${esc(b.habitat)}
      </div>
      <div class="boss-box">
        <strong style="color:#ff9aa8;">⚡ Tuyệt Kỹ &amp; Cơ Chế:</strong> ${esc(b.skills)}
      </div>
      <div class="boss-box">
        <strong style="color:var(--cyan);">🛡️ Mẹo Khắc Chế / Thu Phục:</strong> ${esc(b.strategy)}
      </div>
      <div class="boss-box" style="border-color:rgba(245,196,81,0.38);">
        <strong style="color:var(--gold-bright);">🎁 Chiến Lợi Phẩm Rơi Ra:</strong> ${esc(b.drops)}
      </div>
      <div style="font-size:0.75rem;color:var(--text-muted);">
        💡 Di chuột lên hình để nghiêng góc nhìn 3D • Dùng phím <code>←</code> / <code>→</code> để chuyển sang Quái/Boss tiếp theo.
      </div>
    </div>
  `;
  modal.classList.add('open');
}

function closeBoss3DModal(ev) {
  if (ev && ev.target && ev.target.id !== 'boss-3d-modal') return;
  activeBossModalIdx = -1;
  document.getElementById('boss-3d-modal')?.classList.remove('open');
}

function stepBoss3DModal(dir) {
  const pool = currentFilteredBestiary.length ? currentFilteredBestiary : BESTIARY;
  const pos = pool.findIndex((x) => x._idx === activeBossModalIdx);
  const nextPos = pos < 0 ? 0 : (pos + dir + pool.length) % pool.length;
  openBoss3DModal(pool[nextPos]._idx);
}

function renderBestiary() {
  const q = normVn(document.getElementById('boss-search')?.value || '');
  const list = BESTIARY.filter((b) => {
    if (activeBossCat !== 'ALL' && b.cat !== activeBossCat) return false;
    if (!q) return true;
    return normVn(`${b.name} ${b.en} ${b.mod} ${b.realm} ${b.habitat} ${b.skills} ${b.drops}`).includes(q);
  });
  currentFilteredBestiary = list;

  const grid = document.getElementById('bestiary-grid');
  if (!grid) return;
  const pillMap = {
    supreme_boss: ['pill-crimson', '🔥 Đại Boss Tiên Giới'],
    tribulation_boss: ['pill-violet', '⚡ Độ Kiếp / Âm Ty'],
    spirit_beast: ['pill-jade', '🐉 Thần Thú / Yêu Thú'],
    wuxia_boss: ['pill-cyan', '🗡️ Cao Thủ Võ Lâm'],
  };

  grid.innerHTML = list
    .map((b) => {
      const [pCls, pLbl] = pillMap[b.cat] || ['pill-gold', b.mod];
      return `
        <div class="boss-card">
          <div class="boss-3d-stage cat-${esc(b.cat)}" onclick="openBoss3DModal(${b._idx})" onmousemove="tiltBoss3D(event, this)" onmouseleave="resetBoss3D(this)">
            <span class="boss-3d-tag">🧊 3D MODEL</span>
            <div class="boss-3d-inner">
              <img src="${esc(b.img)}" class="boss-3d-img" alt="Mô hình 3D ${esc(b.name)}" decoding="async" />
            </div>
            <div class="boss-3d-sheen"></div>
            <div class="boss-3d-vignette"></div>
            <span class="boss-mod-chip">${esc(b.mod)}</span>
            <span class="boss-3d-zoom">🔍 Phóng To 3D</span>
          </div>
          <div class="boss-top">
            <div>
              <div class="boss-name">${esc(b.name)}</div>
              <div class="boss-en">${esc(b.en)}</div>
            </div>
            <span class="pill ${pCls}">${pLbl}</span>
          </div>
          <div class="boss-meta">
            <span class="pill pill-gold" style="font-size:0.7rem;">${esc(b.realm)}</span>
            <span class="pill pill-cyan" style="font-size:0.7rem;">📍 ${esc(b.habitat)}</span>
          </div>
          <div class="boss-box">
            <strong style="color:#ff9aa8;">⚡ Tuyệt Kỹ:</strong> ${esc(b.skills)}
          </div>
          <div class="boss-box">
            <strong style="color:var(--cyan);">🛡️ Khắc Chế:</strong> ${esc(b.strategy)}
          </div>
          <div class="boss-box" style="border-color:rgba(245,196,81,0.3);">
            <strong style="color:var(--gold-bright);">🎁 Chiến Lợi Phẩm:</strong> ${esc(b.drops)}
          </div>
        </div>`;
    })
    .join('');
}

/* SECT SYSTEM */
function initSectSection() {
  const el = document.getElementById('sect-content');
  if (!el) return;
  el.innerHTML = `
    <div class="sect-grid">
      <div class="sect-panel">
        <span class="pill pill-gold">👑 7 BẬC CHỨC VỊ &amp; LUẬT THĂNG CẤP</span>
        <h3 style="font-size:1.25rem;font-weight:900;color:#fff;margin-top:8px;">Hệ Thống Phân Cấp &amp; Bia Lãnh Thổ Tông Môn</h3>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-top:6px;">
          Trên đại lục có sẵn Tam Đại Tông Môn cổ truyền (<strong>Thanh Vân Tông, Vạn Kiếm Tông, Đan Đỉnh Tông</strong>) — ví dụ ngay gần Spawn đã có 1 Tông Môn tại <code>X: -216, Y: 79, Z: 216</code> — hoặc bạn có thể đặt Bia Lãnh Thổ tự lập Tông Môn riêng và chọn 1 trong 2 truyền thống: <strong>Thăng Cấp Theo Cảnh Giới</strong> hoặc <strong>Thăng Cấp Theo Cống Hiến</strong>!
        </p>
        <div class="rank-ladder">
          ${SECT_ROLES.map((r) => `<div class="rank-row"><strong>${esc(r.rank)}</strong><span style="color:var(--text-muted);text-align:right;">${esc(r.rights)}</span></div>`).join('')}
        </div>
      </div>

      <div class="sect-panel">
        <span class="pill pill-cyan">🛡️ HỘ SƠN ĐẠI TRẬN 4 TRỤ &amp; CÔNG THÀNH</span>
        <h3 style="font-size:1.25rem;font-weight:900;color:#fff;margin-top:8px;">Cấu Trúc Hộ Sơn Đại Trận &amp; Điện Đường Tự Động</h3>
        <div style="display:grid;gap:10px;margin-top:12px;">
          ${SECT_ARRAY_PILLARS.map(
            (p) => `
            <div class="boss-box" style="display:flex;gap:11px;align-items:flex-start;">
              <span style="font-size:1.35rem;">${p.icon}</span>
              <div>
                <div style="font-weight:800;color:var(--gold-bright);">${esc(p.name)}</div>
                <div style="color:#cbd5e1;font-size:0.83rem;">${esc(p.desc)}</div>
              </div>
            </div>`
          ).join('')}
        </div>
      </div>
    </div>

    <div class="steps-grid" style="margin-top:18px;">
      ${SECT_HALLS.map(
        (h) => `
        <div class="step-card">
          <h3>${esc(h.name)}</h3>
          <p>${esc(h.desc)}</p>
        </div>`
      ).join('')}
    </div>
  `;
}

/* RECIPES: 3x3 CRAFTING, 42 ALCHEMY PILLS, 90 REFINING ARTIFACTS */
function switchRecipeMode(mode) {
  activeRecipeMode = mode;
  selectedRecipeIdx = 0;
  ['crafting', 'alchemy', 'refining'].forEach((m) => {
    document.getElementById(`rec-tab-${m}`)?.classList.toggle('active', m === mode);
  });
  renderRecipeList();
}

function getActiveRecipeDataset() {
  if (activeRecipeMode === 'alchemy') return CAT.recipes_alchemy || [];
  if (activeRecipeMode === 'refining') return CAT.recipes_refining || [];
  return CAT.recipes_crafting || [];
}

function renderRecipeList() {
  const rawList = getActiveRecipeDataset();
  const q = normVn(document.getElementById('recipe-search')?.value || '');
  const filtered = rawList.filter((r) => {
    if (!q) return true;
    const nm = r.result_name || r.name || '';
    const en = r.result_en || r.en || '';
    const ings = (r.ingredients || (r.grid || []).filter(Boolean)).map((i) => i?.name || '').join(' ');
    return normVn(`${nm} ${en} ${ings} ${r.desc || ''}`).includes(q);
  });

  const listEl = document.getElementById('recipe-list');
  const stageEl = document.getElementById('recipe-stage');
  if (!listEl || !stageEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `<div style="padding:16px;color:var(--text-muted);">Không tìm thấy công thức khớp từ khóa.</div>`;
    stageEl.innerHTML = `<div style="color:var(--text-muted);">Thử gõ từ khóa khác (VD: "Linh Thạch", "Đan", "Kiếm", "Trận").</div>`;
    return;
  }

  if (selectedRecipeIdx >= filtered.length) selectedRecipeIdx = 0;

  listEl.innerHTML = filtered
    .map((r, idx) => {
      const nm = r.result_name || r.name;
      const ic = r.result_icon || r.icon;
      const sub =
        activeRecipeMode === 'crafting'
          ? r.mode === 'shaped'
            ? 'Bàn Ghép 3×3 Cố Định'
            : 'Ghép Tự Do'
          : activeRecipeMode === 'alchemy'
          ? `Đan Lô • Thu hồi tàn dược ${r.recovery}%`
          : `Lò Luyện Khí • Yêu cầu ${r.rank}`;
      return `
        <button class="book-item ${idx === selectedRecipeIdx ? 'active' : ''}" onclick="selectRecipe(${idx})">
          ${ic ? `<img src="${esc(ic)}" class="mc-icon" alt="" />` : `<span style="font-size:1.3rem;">⚗️</span>`}
          <div>
            <div style="font-weight:800;font-size:0.86rem;">${esc(nm)}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);">${esc(sub)}</div>
          </div>
        </button>`;
    })
    .join('');

  const cur = filtered[selectedRecipeIdx];
  renderRecipeStage(cur, stageEl);
}

function selectRecipe(idx) {
  selectedRecipeIdx = idx;
  renderRecipeList();
}

function renderSlotHtml(cell, isResult = false, count = 1) {
  if (!cell) return `<div class="mc-slot"></div>`;
  const ic = cell.icon;
  const nm = cell.name || 'Nguyên liệu';
  const cnt = isResult ? count : cell.count || 1;
  return `
    <div class="mc-slot ${isResult ? 'result-slot' : ''}" title="${esc(nm)} x${cnt}">
      ${
        ic
          ? `<img src="${esc(ic)}" class="${isResult ? 'mc-icon-lg' : 'mc-icon'}" alt="${esc(nm)}" />`
          : `<span style="font-size:0.7rem;text-align:center;padding:3px;color:var(--gold-bright);font-weight:800;">${esc(nm.slice(0, 10))}</span>`
      }
      ${cnt > 1 ? `<span class="mc-count">${cnt}</span>` : ''}
    </div>`;
}

function renderRecipeStage(cur, stageEl) {
  if (activeRecipeMode === 'crafting') {
    const grid = cur.grid || Array(9).fill(null);
    const uniqueIngs = new Map();
    grid.filter(Boolean).forEach((g) => {
      uniqueIngs.set(g.name, { icon: g.icon, count: (uniqueIngs.get(g.name)?.count || 0) + (g.count || 1) });
    });

    stageEl.innerHTML = `
      <span class="pill pill-gold">${cur.mode === 'shaped' ? '🛠️ BÀN CHẾ TẠO 3×3 (ĐẶT ĐÚNG Ô)' : '🔄 GHÉP KHÔNG CẦN VỊ TRÍ Ô'}</span>
      <h3 style="font-size:1.4rem;font-weight:900;color:var(--gold-bright);margin-top:8px;">
        ${esc(cur.result_name)} ${cur.result_count > 1 ? `×${cur.result_count}` : ''}
      </h3>
      ${cur.result_en ? `<div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);">${esc(cur.result_en)} (${esc(cur.result_id)})</div>` : ''}

      <div class="mc-workbench">
        <div class="mc-grid-3x3">
          ${grid.map((cell) => renderSlotHtml(cell, false)).join('')}
        </div>
        <div style="font-size:2rem;color:var(--gold);font-weight:900;">➔</div>
        ${renderSlotHtml({ icon: cur.result_icon, name: cur.result_name }, true, cur.result_count)}
      </div>

      <div style="font-weight:800;font-size:0.88rem;color:var(--cyan);">📦 Tổng nguyên liệu cần chuẩn bị:</div>
      <div class="ing-chips">
        ${Array.from(uniqueIngs.entries())
          .map(
            ([nm, info]) => `
            <div class="ing-chip">
              ${info.icon ? `<img src="${esc(info.icon)}" style="width:22px;height:22px;image-rendering:pixelated;" alt="" />` : '🔹'}
              <strong>${esc(nm)}</strong> <span style="color:var(--gold-bright);">×${info.count}</span>
            </div>`
          )
          .join('')}
      </div>
      <div class="book-page" style="margin-top:14px;">${esc(cur.desc)}</div>
    `;
  } else {
    const isAlch = activeRecipeMode === 'alchemy';
    stageEl.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <span class="pill ${isAlch ? 'pill-jade' : 'pill-cyan'}">${isAlch ? '💊 CÔNG THỨC ĐAN LÔ (ALCHEMY CORE)' : `⚒️ LÒ LUYỆN KHÍ (${esc(cur.rank)})`}</span>
        ${isAlch ? `<span class="pill pill-gold">Thu hồi thất bại: ${cur.recovery}%</span>` : `<span class="pill pill-violet">Phẩm tối đa: ${esc(String(cur.tier).toUpperCase())}</span>`}
      </div>
      <div style="display:flex;align-items:center;gap:16px;margin-top:12px;">
        ${renderSlotHtml({ icon: cur.icon, name: cur.name }, true, 1)}
        <div>
          <h3 style="font-size:1.4rem;font-weight:900;color:var(--gold-bright);">${esc(cur.name)}</h3>
          <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);">${esc(cur.en)}</div>
        </div>
      </div>

      <div style="font-weight:800;font-size:0.9rem;color:var(--cyan);margin-top:18px;">
        🌿 Định lượng Dược Liệu / Khoáng Tài bỏ vào lò:
      </div>
      <div class="ing-chips">
        ${(cur.ingredients || [])
          .map(
            (ing) => `
            <div class="ing-chip">
              ${ing.icon ? `<img src="${esc(ing.icon)}" style="width:26px;height:26px;image-rendering:pixelated;" alt="" />` : '🔸'}
              <strong>${esc(ing.name)}</strong>
              <span class="pill pill-gold" style="padding:2px 8px;">×${ing.count}</span>
            </div>`
          )
          .join('')}
      </div>
      ${cur.desc ? `<div class="book-page" style="margin-top:16px;"><strong>Công dụng:</strong> ${esc(cur.desc)}</div>` : ''}
    `;
  }
}

/* WIKI ENCYCLOPEDIA (REALMS, ROOTS, 42 PHYSIQUES, 156 TECHNIQUES, 254 SPELLS) */
function switchWikiTab(tab) {
  activeWikiTab = tab;
  document.querySelectorAll('[data-wtab]').forEach((b) => b.classList.toggle('active', b.dataset.wtab === tab));
  renderWikiSection();
}

function renderWikiSection() {
  const q = normVn(document.getElementById('wiki-search')?.value || '');
  const grid = document.getElementById('wiki-grid');
  if (!grid) return;

  if (activeWikiTab === 'realms') {
    const rFiltered = REALMS_26.filter((r) => !q || normVn(`${r.tier} ${r.name} ${r.note}`).includes(q));
    const dFiltered = DIMENSIONS_8.filter((d) => !q || normVn(`${d.name} ${d.desc}`).includes(q));
    grid.innerHTML =
      rFiltered
        .map(
          (r) => `
          <div class="wiki-card">
            <span class="pill pill-gold" style="font-size:0.68rem;margin-bottom:6px;">${esc(r.tier)}</span>
            <h4>${esc(r.name)}</h4>
            <p>${esc(r.note)}</p>
          </div>`
        )
        .join('') +
      dFiltered
        .map(
          (d) => `
          <div class="wiki-card" style="border-color:var(--border-cyan);">
            <span class="pill pill-cyan" style="font-size:0.68rem;margin-bottom:6px;">Chiều Không Gian Phi Thăng</span>
            <h4>${esc(d.name)}</h4>
            <p>${esc(d.desc)}</p>
          </div>`
        )
        .join('');
    return;
  }

  if (activeWikiTab === 'roots') {
    const list = SPIRIT_ROOTS_24.filter((r) => !q || normVn(`${r.rarity} ${r.name} ${r.desc}`).includes(q));
    grid.innerHTML = list
      .map(
        (r) => `
        <div class="wiki-card">
          <span class="pill pill-jade" style="font-size:0.68rem;margin-bottom:6px;">${esc(r.rarity)}</span>
          <h4>${esc(r.name)}</h4>
          <p>${esc(r.desc)}</p>
        </div>`
      )
      .join('');
    return;
  }

  const raw =
    activeWikiTab === 'physiques'
      ? CAT.physiques || []
      : activeWikiTab === 'techniques'
      ? (CAT.techniques || []).filter((t) => t.id !== 'meta')
      : CAT.spells || [];

  const filtered = raw.filter((item) => {
    if (!q) return true;
    return normVn(`${item.vi} ${item.en} ${item.desc_vi || ''} ${item.id}`).includes(q);
  });

  const badgeLabel =
    activeWikiTab === 'physiques' ? '🧬 Đạo Thể' : activeWikiTab === 'techniques' ? '📘 Công Pháp' : '⚡ Pháp Thuật';
  const badgeClass =
    activeWikiTab === 'physiques' ? 'pill-violet' : activeWikiTab === 'techniques' ? 'pill-gold' : 'pill-cyan';

  grid.innerHTML = filtered
    .slice(0, 160)
    .map(
      (item) => `
      <div class="wiki-card">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:5px;">
          <span class="pill ${badgeClass}" style="font-size:0.68rem;">${badgeLabel}</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);">${esc(item.en)}</span>
        </div>
        <h4>${esc(item.vi)}</h4>
        <p>${esc(item.desc_vi || item.desc_en || '')}</p>
      </div>`
    )
    .join('');
}

/* =========================================================================
   0. INTERACTIVE LIVE AI GAMEPLAY SIMULATOR (#ai-choi-mau)
   ========================================================================= */
const AI_HOTBAR_ITEMS = [
  { slot: 1, icon: 'assets/icons/item_xiaoxiang_cultivation_cultivation_compendium.png', label: 'Sách Bí Kíp' },
  { slot: 2, icon: 'assets/icons/item_xiaoxiang_cultivation_cushion.png', label: 'Bồ Đoàn' },
  { slot: 3, icon: 'assets/icons/item_xiaoxiang_cultivation_low_spirit_stone.png', label: 'Linh Thạch' },
  { slot: 4, icon: 'assets/icons/item_xiaoxiang_cultivation_technique_book_harmony_basic.png', label: 'Công Pháp' },
  { slot: 5, icon: 'assets/icons/item_xiaoxiang_cultivation_spell_book_sword_aura.png', label: 'Sách Phép' },
  { slot: 6, icon: 'assets/icons/item_xiaoxiang_cultivation_alchemy_core.png', label: 'Lõi Đan Lô' },
  { slot: 7, icon: 'assets/icons/item_xiaoxiang_cultivation_qi_gathering_pill.png', label: 'Tụ Khí Đan' },
  { slot: 8, icon: 'assets/icons/mod_05_chi_yan_sword_high.png', label: 'Phi Kiếm' },
  { slot: 9, icon: 'assets/icons/item_xiaoxiang_cultivation_sect_token.png', label: 'Lệnh Tông Môn' },
];

const AI_DECK_KEYS = [
  { id: 'G', label: 'G (Bảng Tu)' },
  { id: 'E', label: 'E (Túi/Ghép)' },
  { id: 'K', label: 'K (Đột Phá)' },
  { id: 'V', label: 'Giữ V (Chọn Chiêu)' },
  { id: 'R', label: 'R (Bắn Phép)' },
  { id: 'Y', label: 'Y (Phi Kiếm)' },
  { id: 'M', label: 'M (Bản Đồ)' },
  { id: 'SPACE', label: 'Space (Bay)' },
  { id: 'LMB', label: '🖱️ Chuột Trái' },
  { id: 'RMB', label: '🖱️ Chuột Phải' },
];

const AI_SIM_STEPS = [
  {
    num: 1,
    short: 'Bấm [G] Xem Mình Có Linh Căn Gì',
    sub: 'Mới vào game chưa cần đánh ai: bấm phím G mở Bảng Tu Luyện xem Linh Căn của bạn thuộc hệ nào (Kim/Mộc/Thủy/Hỏa/Thổ).',
    keyCallout: '👆 TAY BẠN BẤM: Phím [G] — Mở Bảng Tu Luyện Cá Nhân',
    keys: ['G'],
    slot: 1,
    realm: 'Phàm Nhân',
    hp: '❤️❤️❤️❤️❤️ Máu: 20 / 20',
    qiStart: 0,
    qiEnd: 12,
    coords: 'X: -71, Y: 79, Z: 216 (Spawn)',
    icon: 'assets/icons/item_xiaoxiang_cultivation_cultivation_compendium.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div class="ai-actor-card">
          <img src="assets/mobs/21-wandering-cultivator.jpg" alt="AI Hàn Lập" />
          <div class="ai-actor-lbl">🤖 AI Hàn Lập vừa vào map</div>
        </div>
        <div style="background:rgba(10,16,32,0.95);border:1.5px solid var(--gold);border-radius:14px;padding:14px 18px;max-width:340px;">
          <div style="font-weight:900;color:var(--gold-bright);font-size:0.9rem;margin-bottom:6px;">📋 BẢNG TU LUYỆN [PHÍM G] BẬT LÊN:</div>
          <div style="font-size:0.82rem;color:#e2e8f0;display:grid;gap:5px;">
            <div>🌱 <strong>Linh Căn:</strong> <span style="color:var(--jade);">Thiên Linh Căn (Hỏa / Mộc)</span> ← <em>Nhớ hệ này để học sách cùng hệ!</em></div>
            <div>👑 <strong>Cảnh Giới:</strong> <span style="color:var(--gold-bright);">Phàm Nhân (0% Linh Lực)</span></div>
            <div>📘 <strong>Ô Công Pháp:</strong> <span style="color:var(--cyan);">[Trống — chờ lắp sách ở Bước 5]</span></div>
          </div>
        </div>
      </div>`,
  },
  {
    num: 2,
    short: 'Ghép "Bồ Đoàn" Đặt Xuống Ngồi Hút Linh Khí',
    sub: 'Chặt 1 khúc gỗ + cắt 3 Lông Cừu ghép chiếc BỒ ĐOÀN (3 Len hàng trên + 3 Ván Gỗ hàng giữa). Đặt xuống đất bấm CHUỘT PHẢI ngồi lên để Linh Lực tự chạy lên!',
    keyCallout: '👆 TAY BẠN BẤM: [E] Ghép Bồ Đoàn ➔ Đặt xuống đất bấm [🖱️ Chuột Phải] Ngồi Thiền!',
    keys: ['E', 'RMB'],
    slot: 2,
    realm: 'Phàm Nhân ➔ Tích Khí',
    hp: '❤️❤️❤️❤️❤️ Máu: 20 / 20',
    qiStart: 15,
    qiEnd: 75,
    coords: 'X: -71, Y: 79, Z: 216',
    icon: 'assets/icons/item_xiaoxiang_cultivation_cushion.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div class="ai-mini-3x3">
          <div class="ai-mini-slot pop">🐑<br/>Len</div>
          <div class="ai-mini-slot pop">🐑<br/>Len</div>
          <div class="ai-mini-slot pop">🐑<br/>Len</div>
          <div class="ai-mini-slot pop">🪵<br/>Ván Gỗ</div>
          <div class="ai-mini-slot pop">🪵<br/>Ván Gỗ</div>
          <div class="ai-mini-slot pop">🪵<br/>Ván Gỗ</div>
          <div class="ai-mini-slot"></div>
          <div class="ai-mini-slot"></div>
          <div class="ai-mini-slot"></div>
        </div>
        <div class="ai-beam-arrow">➔</div>
        <div style="text-align:center;background:rgba(56,239,186,0.12);border:1.5px solid var(--jade);border-radius:14px;padding:12px 16px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_cushion.png" style="width:52px;height:52px;image-rendering:pixelated;" alt="Bồ Đoàn" />
          <div style="font-weight:900;color:var(--jade);font-size:0.85rem;margin-top:4px;">Bồ Đoàn Tọa Thiền</div>
          <div style="font-size:0.75rem;color:#cbd5e1;">Chuột Phải ngồi lên:<br/>✨ Linh Khí bay vào vèo vèo!</div>
        </div>
      </div>`,
  },
  {
    num: 3,
    short: 'Đào Quặng Linh Thạch Dưới Hang (Tầng Y < 48)',
    sub: 'Cầm Cúp Sắt đào xuống lòng đất (Y < 48) đập các khối đá phát sáng xanh để lấy LINH THẠCH HẠ PHẨM — vừa là tiền, vừa cầm hút Linh Khí lên đầy 100% cực lẹ!',
    keyCallout: '👆 TAY BẠN BẤM: Giữ [🖱️ Chuột Trái] đào Quặng ➔ Nhặt Linh Thạch!',
    keys: ['LMB'],
    slot: 3,
    realm: 'Chuẩn Bị Đột Phá',
    hp: '❤️❤️❤️❤️❤️ Máu: 20 / 20',
    qiStart: 75,
    qiEnd: 100,
    coords: 'X: -68, Y: 34, Z: 210 (Hang Mỏ)',
    icon: 'assets/icons/item_xiaoxiang_cultivation_low_spirit_stone.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div style="text-align:center;background:rgba(15,23,42,0.92);border:1.5px solid var(--cyan);border-radius:14px;padding:14px 18px;">
          <div style="font-size:2rem;">⛏️ ➔ 💎</div>
          <div style="font-weight:900;color:var(--cyan);font-size:0.88rem;margin-top:4px;">Đào Quặng Dưới Y &lt; 48</div>
          <div style="font-size:0.75rem;color:#cbd5e1;">Dùng Cúp Sắt trở lên</div>
        </div>
        <div class="ai-beam-arrow">➔</div>
        <div style="text-align:center;background:rgba(245,196,81,0.13);border:1.5px solid var(--gold);border-radius:14px;padding:14px 20px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_low_spirit_stone.png" style="width:52px;height:52px;image-rendering:pixelated;" alt="Linh Thạch" />
          <div style="font-weight:900;color:var(--gold-bright);font-size:0.88rem;margin-top:4px;">Linh Thạch Hạ Phẩm ×16</div>
          <div style="font-size:0.75rem;color:#e2e8f0;">Thanh Linh Lực chạm mốc <strong>100% MAX!</strong></div>
        </div>
      </div>`,
  },
  {
    num: 4,
    short: 'Đầy 100% Linh Lực ➔ Bấm [K] Độ Kiếp Lên Cảnh Giới!',
    sub: 'Khi Thanh Linh Lực báo 100%, chỉ cần bấm phím K! Tiểu cảnh giới lên ngay tức khắc; lên Đại Cảnh Giới (Trúc Cơ / Kim Đan) sẽ có Sét Thiên Kiếp đánh xuống — ăn no & mặc giáp đỡ sét là qua!',
    keyCallout: '👆 TAY BẠN BẤM: Phím [K] — Đột Phá Cảnh Giới & Vượt Sét Thiên Kiếp!',
    keys: ['K'],
    slot: 2,
    realm: '⚡ Luyện Khí ➔ Trúc Cơ Kỳ',
    hp: '❤️❤️❤️❤️❤️❤️❤️❤️ Máu: 65 / 65 (Tăng vọt!)',
    qiStart: 100,
    qiEnd: 100,
    coords: 'X: -71, Y: 79, Z: 216',
    icon: 'assets/icons/item_xiaoxiang_cultivation_ascension_pill.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div class="ai-actor-card" style="border-color:var(--gold);">
          <img src="assets/mobs/21-wandering-cultivator.jpg" alt="AI Độ Kiếp" />
          <div class="ai-actor-lbl">⚡ Lên Trúc Cơ Kỳ!</div>
        </div>
        <div class="ai-lightning-bolt">⚡</div>
        <div style="background:rgba(167,139,250,0.16);border:1.5px solid #a78bfa;border-radius:14px;padding:14px 18px;max-width:290px;">
          <div style="font-weight:900;color:#e9d5ff;font-size:0.9rem;">🌩️ ĐỘT PHÁ THÀNH CÔNG!</div>
          <div style="font-size:0.8rem;color:#f1f5f9;margin-top:5px;">
            • Máu tối đa, Giáp &amp; Sức mạnh tăng gấp nhiều lần!<br/>
            • Mở khóa học Pháp Thuật, Đan Lô &amp; Luyện Phi Kiếm!
          </div>
        </div>
      </div>`,
  },
  {
    num: 5,
    short: 'Chuột Phải Học Sách ➔ Giữ [V] Chọn Chiêu ➔ Bấm [R] Bắn!',
    sub: 'Nhặt được Sách Công Pháp / Sách Pháp Thuật: cầm trên tay bấm CHUỘT PHẢI để học (Sách Công Pháp nhớ bấm G lắp vào ô). Gặp Yêu Thú: GIỮ phím V chọn phép rồi BẤM phím R bắn chưởng!',
    keyCallout: '👆 TAY BẠN BẤM: [🖱️ Chuột Phải] Học Sách ➔ Giữ [V] Chọn Phép ➔ Bấm [R] Khai Hỏa!',
    keys: ['RMB', 'V', 'R'],
    slot: 5,
    realm: 'Trúc Cơ Kỳ',
    hp: '❤️❤️❤️❤️❤️❤️❤️❤️ Máu: 65 / 65',
    qiStart: 88,
    qiEnd: 64,
    coords: 'X: -95, Y: 76, Z: 240',
    icon: 'assets/icons/item_xiaoxiang_cultivation_spell_book_sword_aura.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div style="text-align:center;background:rgba(86,224,255,0.12);border:1.5px solid var(--cyan);border-radius:14px;padding:11px 14px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_spell_book_sword_aura.png" style="width:46px;height:46px;image-rendering:pixelated;" alt="Sách Phép" />
          <div style="font-weight:900;color:var(--cyan);font-size:0.8rem;margin-top:4px;">Giữ [V] + Bấm [R]</div>
          <div style="font-size:0.73rem;color:#e2e8f0;">Phóng Kiếm Khí 3D!</div>
        </div>
        <div class="ai-beam-arrow">⚔️💨➔</div>
        <div class="ai-actor-card" style="border-color:var(--crimson);">
          <img src="assets/mobs/19-shuangya-xuelang.jpg" alt="Sương Nha Tuyết Lang" />
          <div class="ai-actor-lbl" style="color:#ff9aa8;">🐺 Hạ Sói Yêu ➔ Rớt Yêu Đan!</div>
        </div>
      </div>`,
  },
  {
    num: 6,
    short: 'Đặt "Lõi Đan Lô" Nấu Thuốc Lên Cấp Siêu Nhanh',
    sub: 'Ghép LÕI ĐAN LÔ (xem mục Công Thức bên dưới), đặt xuống đất bấm CHUỘT PHẢI: bỏ Linh Thảo hái ngoài rừng + Linh Thạch vào nấu thành TỤ KHÍ ĐAN. Uống 1 viên Linh Lực vọt thẳng lên 100%!',
    keyCallout: '👆 TAY BẠN BẤM: [🖱️ Chuột Phải] Mở Đan Lô ➔ Nấu Đan ➔ Cầm Đan [🖱️ Chuột Phải] Uống!',
    keys: ['RMB'],
    slot: 6,
    realm: 'Trúc Cơ Đỉnh Phong',
    hp: '❤️❤️❤️❤️❤️❤️❤️❤️ Máu: 80 / 80',
    qiStart: 35,
    qiEnd: 100,
    coords: 'X: -71, Y: 79, Z: 216 (Động Phủ)',
    icon: 'assets/icons/item_xiaoxiang_cultivation_alchemy_core.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div style="display:flex;align-items:center;gap:10px;background:rgba(15,23,42,0.92);border:1.5px solid var(--border-gold);border-radius:14px;padding:12px 16px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_herb.png" style="width:38px;height:38px;image-rendering:pixelated;" alt="Linh Thảo" />
          <span style="font-weight:900;color:var(--gold);">+</span>
          <img src="assets/icons/item_xiaoxiang_cultivation_low_spirit_stone.png" style="width:38px;height:38px;image-rendering:pixelated;" alt="Linh Thạch" />
          <span style="font-weight:900;color:var(--cyan);">➔</span>
          <img src="assets/icons/item_xiaoxiang_cultivation_alchemy_core.png" style="width:46px;height:46px;image-rendering:pixelated;" alt="Đan Lô" />
        </div>
        <div class="ai-beam-arrow">🔥➔</div>
        <div style="text-align:center;background:rgba(56,239,186,0.14);border:1.5px solid var(--jade);border-radius:14px;padding:12px 18px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_qi_gathering_pill.png" style="width:46px;height:46px;image-rendering:pixelated;" alt="Tụ Khí Đan" />
          <div style="font-weight:900;color:var(--jade);font-size:0.84rem;margin-top:4px;">Tụ Khí Đan Thượng Phẩm</div>
          <div style="font-size:0.74rem;color:#e2e8f0;">Uống 1 viên = Đầy 100% Linh Lực!</div>
        </div>
      </div>`,
  },
  {
    num: 7,
    short: 'Rèn Phi Kiếm & Đạp Kiếm Bay Lên Trời [Space] / [Y]',
    sub: 'Đặt LÕI LUYỆN KHÍ rèn Xích Viêm Phi Kiếm (hoặc học Sách Ngự Kiếm): cầm kiếm nhảy lên không trung bấm SPACE để đạp kiếm bay vèo qua núi, hoặc bấm Y điều khiển Phi Kiếm tự bay đi trảm quái!',
    keyCallout: '👆 TAY BẠN BẤM: Nhảy lên + Giữ [Space] Đạp Phi Kiếm Bay (hoặc [Y] Phóng Bản Mệnh Kiếm)!',
    keys: ['SPACE', 'Y'],
    slot: 8,
    realm: 'Kim Đan Kỳ',
    hp: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️ Máu: 180 / 180',
    qiStart: 95,
    qiEnd: 82,
    coords: 'X: -120, Y: 145, Z: 216 (Trên Mây)',
    icon: 'assets/icons/mod_05_chi_yan_sword_high.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div style="text-align:center;background:rgba(245,196,81,0.14);border:1.5px solid var(--gold);border-radius:14px;padding:12px 16px;">
          <img src="assets/icons/item_xiaoxiang_cultivation_refining_core.png" style="width:42px;height:42px;image-rendering:pixelated;" alt="Lò Luyện Khí" />
          <img src="assets/icons/mod_05_chi_yan_sword_high.png" style="width:46px;height:46px;image-rendering:pixelated;margin-left:6px;" alt="Phi Kiếm" />
          <div style="font-weight:900;color:var(--gold-bright);font-size:0.84rem;margin-top:4px;">Xích Viêm Phi Kiếm</div>
        </div>
        <div class="ai-beam-arrow">🚀➔</div>
        <div class="ai-actor-card" style="width:220px;border-color:var(--gold);">
          <img src="assets/images/sword-soaring-combat.jpg" alt="Ngự Kiếm Phi Hành" />
          <div class="ai-actor-lbl">☁️ Nhảy + [Space] Bay Khắp Map!</div>
        </div>
      </div>`,
  },
  {
    num: 8,
    short: 'Bật Bản Đồ [M] Tới Tông Môn Ngay Sát Spawn (X:-216, Z:216)',
    sub: 'Bấm phím M mở Bản Đồ Thế Giới: đi thẳng về hướng Tây 145 block tới tọa độ X: -216, Y: 79, Z: 216 là có ngay TÔNG MÔN CỔ TRUYỀN để bái sư đổi Bí Tịch, hoặc đặt Bia Tông Môn lập bang cùng bạn bè!',
    keyCallout: '👆 TAY BẠN BẤM: Phím [M] Mở Bản Đồ ➔ Bay tới Tông Môn X: -216, Y: 79, Z: 216!',
    keys: ['M'],
    slot: 9,
    realm: 'Kim Đan Chân Nhân',
    hp: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️ Máu: 180 / 180',
    qiStart: 100,
    qiEnd: 100,
    coords: 'X: -216, Y: 79, Z: 216 (Sơn Môn)',
    icon: 'assets/icons/item_xiaoxiang_cultivation_sect_token.png',
    renderHtml: () => `
      <div class="ai-scene-box">
        <div class="ai-actor-card" style="width:225px;border-color:#a78bfa;">
          <img src="assets/images/ancient-sect-city.jpg" alt="Tông Môn Cổ Truyền" />
          <div class="ai-actor-lbl">🏯 Tông Môn X:-216, Y:79, Z:216</div>
        </div>
        <div style="background:rgba(15,23,42,0.95);border:1.5px solid var(--jade);border-radius:14px;padding:13px 16px;max-width:300px;">
          <div style="font-weight:900;color:var(--jade);font-size:0.86rem;">🧭 CHỈ CÁCH SPAWN 145 BLOCK!</div>
          <div style="font-size:0.79rem;color:#e2e8f0;margin-top:5px;">
            • Xin gia nhập nhận Lệnh Bài, Bí Tịch &amp; Đan Dược.<br/>
            • Hoặc gõ <code>/aichoi</code> ngay trong game để Bot AI Hàn Lập dẫn đường &amp; làm mẫu trực tiếp!
          </div>
        </div>
      </div>`,
  },
];

let aiSimIdx = 0;
let aiSimPlaying = true;
let aiSimSpeed = 1;
let aiSimElapsed = 0;
const AI_STEP_DURATION_MS = 6500;

function initAiSimulator() {
  const hb = document.getElementById('ai-hotbar');
  if (hb) {
    hb.innerHTML = AI_HOTBAR_ITEMS.map(
      (it) => `
      <div class="ai-hb-slot" data-aislot="${it.slot}" title="${esc(it.label)}">
        <span class="ai-hb-num">${it.slot}</span>
        <img src="${esc(it.icon)}" style="width:30px;height:30px;image-rendering:pixelated;" alt="${esc(it.label)}" />
      </div>`
    ).join('');
  }

  const kd = document.getElementById('ai-live-keys');
  if (kd) {
    kd.innerHTML = AI_DECK_KEYS.map(
      (k) => `<div class="ai-kbtn" data-aik="${esc(k.id)}">${esc(k.label)}</div>`
    ).join('');
  }

  const list = document.getElementById('ai-step-list');
  if (list) {
    list.innerHTML = AI_SIM_STEPS.map(
      (s, i) => `
      <button class="ai-step-row ${i === 0 ? 'active' : ''}" data-aistep="${i}" onclick="jumpAiSim(${i})">
        <img src="${esc(s.icon)}" style="width:28px;height:28px;image-rendering:pixelated;flex-shrink:0;" alt="" />
        <div style="flex:1;">
          <div style="font-size:0.7rem;font-weight:900;color:var(--gold);">BƯỚC ${s.num}/8</div>
          <div style="font-size:0.84rem;font-weight:800;color:#fff;">${esc(s.short)}</div>
        </div>
      </button>`
    ).join('');
  }

  renderAiSimStep(0);
  setInterval(() => {
    if (!aiSimPlaying) return;
    aiSimElapsed += 100 * aiSimSpeed;
    const pct = Math.min(100, (aiSimElapsed / AI_STEP_DURATION_MS) * 100);
    const progEl = document.getElementById('ai-step-prog-bar');
    if (progEl) progEl.style.width = `${pct}%`;

    const cur = AI_SIM_STEPS[aiSimIdx];
    if (cur) {
      const curQi = Math.round(cur.qiStart + ((cur.qiEnd - cur.qiStart) * pct) / 100);
      const qFill = document.getElementById('ai-hud-qi-fill');
      const qTxt = document.getElementById('ai-hud-qi-txt');
      if (qFill) qFill.style.width = `${curQi}%`;
      if (qTxt) qTxt.textContent = `${curQi}%`;
    }

    if (aiSimElapsed >= AI_STEP_DURATION_MS) {
      aiSimElapsed = 0;
      aiSimIdx = (aiSimIdx + 1) % AI_SIM_STEPS.length;
      renderAiSimStep(aiSimIdx);
    }
  }, 100);
}

function renderAiSimStep(idx) {
  aiSimIdx = idx;
  aiSimElapsed = 0;
  const s = AI_SIM_STEPS[idx];
  if (!s) return;

  const stage = document.getElementById('ai-visual-stage');
  if (stage) {
    stage.innerHTML = `
      <span class="ai-stage-badge">🎬 MÀN ${s.num}/8 • AI ĐANG THAO TÁC MẪU</span>
      <span class="ai-stage-coords">📍 ${esc(s.coords)}</span>
      ${s.renderHtml()}
    `;
  }

  const rEl = document.getElementById('ai-hud-realm');
  const hpEl = document.getElementById('ai-hud-hp');
  const qFill = document.getElementById('ai-hud-qi-fill');
  const qTxt = document.getElementById('ai-hud-qi-txt');
  const kCall = document.getElementById('ai-key-callout');
  const subEl = document.getElementById('ai-sub-text');
  if (rEl) rEl.textContent = s.realm;
  if (hpEl) hpEl.textContent = s.hp;
  if (qFill) qFill.style.width = `${s.qiStart}%`;
  if (qTxt) qTxt.textContent = `${s.qiStart}%`;
  if (kCall) kCall.textContent = s.keyCallout;
  if (subEl) subEl.textContent = s.sub;

  document.querySelectorAll('[data-aislot]').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.aislot) === s.slot);
  });
  document.querySelectorAll('[data-aik]').forEach((el) => {
    el.classList.toggle('pressing', s.keys.includes(el.dataset.aik));
  });
  document.querySelectorAll('[data-aistep]').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.aistep) === idx);
  });
}

function jumpAiSim(idx) {
  renderAiSimStep(idx);
}

function stepAiSim(dir) {
  const next = (aiSimIdx + dir + AI_SIM_STEPS.length) % AI_SIM_STEPS.length;
  renderAiSimStep(next);
}

function restartAiSim() {
  aiSimPlaying = true;
  updateAiPlayBtn();
  renderAiSimStep(0);
}

function toggleAiSimPlay() {
  aiSimPlaying = !aiSimPlaying;
  updateAiPlayBtn();
}

function updateAiPlayBtn() {
  const btn = document.getElementById('ai-btn-play');
  if (btn) btn.textContent = aiSimPlaying ? '⏸ Đang Tự Chơi' : '▶ Tiếp Tục Xem AI Chơi';
}

function setAiSimSpeed(spd) {
  aiSimSpeed = spd;
  document.querySelectorAll('[data-aispd]').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.aispd) === spd);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initAiSimulator();
  initHeroAndWalkthrough();
  initGuidebook();
  initKeybinds();
  initBestiary();
  initSectSection();
  renderRecipeList();
  renderWikiSection();
});
