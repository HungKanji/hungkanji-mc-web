// ============================================================================
// HUNGKANJI NETWORK — OFFICIAL PORTAL & INTERACTIVE HANDBOOK DATA
// 100% Public Player Mechanics & Commands (Zero secret admin tools exposed)
// ============================================================================

const CONNECTION_ENDPOINTS = {
  pc: [
    {
      label: '🌐 IP Quốc Tế (Không cần Radmin VPN • Playit.gg)',
      value: 'woody-gigabyte.tun.ply.gg',
      copy: 'woody-gigabyte.tun.ply.gg'
    },
    {
      label: '⚡ IP Radmin VPN (Ping siêu thấp < 10ms)',
      value: '26.232.81.138:25565',
      copy: '26.232.81.138:25565'
    },
    {
      label: '🏠 Mạng LAN Nội Bộ',
      value: '192.168.100.68:25565',
      copy: '192.168.100.68:25565'
    }
  ],
  pe: [
    {
      label: '📱 Địa Chỉ PE Quốc Tế (Server Address)',
      value: 'woody-rubble.tun.ply.gg   |   Port: 19132',
      copy: 'woody-rubble.tun.ply.gg'
    },
    {
      label: '🔒 Cổng HTTPS Cố Định Dự Phòng (Serveo SSL)',
      value: 'hungkanji.serveousercontent.com   |   Port: 443',
      copy: 'hungkanji.serveousercontent.com'
    },
    {
      label: '⚡ Địa Chỉ PE Qua Radmin VPN',
      value: '26.232.81.138   |   Port: 19132',
      copy: '26.232.81.138'
    }
  ]
};

const WORLD_MAPS = [
  {
    id: 'tutien',
    featured: true,
    cmd: '/tutien • /tt • /vkqt • /thanthong',
    guideKey: 'tutien',
    image: 'assets/images/map-tutien.jpg',
    title: '☯ Đại Thế Giới Tu Tiên — Bát Hoang Đại Lục & Cửu Châu Tiên Vực',
    desc: 'Thế giới tiên hiệp đại lục vô tận kết nối 9 Tiên Đảo trung tâm. Không có thanh đói (tu sĩ hấp thu Thiên Địa Linh Khí), tự động nạp Gói Đồ Họa 3D HD 512px không cần cài Mod!',
    features: [
      '76 Cảnh Giới Tu Luyện: Từ Phàm Nhân ➔ Luyện Khí ➔ Trúc Cơ ➔ Nguyên Anh ➔ Tiên Đế (39) ➔ Bán Thần ➔ Hỗn Độn Thánh Nhân ➔ Vĩnh Hằng Đạo Chủ (Tầng 75).',
      'Vạn Thú Sơn Mạch cân bằng chuẩn Nhân Giới (Luyện Khí 65❤ ➔ Nguyên Anh 2,100❤ + Thú Vương 4,800❤); Yêu Tôn & Yêu Đế bậc cao trấn giữ ngoài Bát Hoang Đại Lục!',
      '10 Đại Thần Thông 3D: Vạn Kiếm Quy Tông tụ lực Cự Kiếm vô hạn, Phật Nộ Hỏa Liên bay xa vô cực càng xa càng lớn cấp nhân, Góc Nhìn Điện Ảnh (/thanthong cam).',
      'Thần Binh Các (/tt vukhi) rèn 12 Thần Kiếm Đế Binh (+10,500 ST, +275% Thần Thông 3D), 10 Bộ Tiên Y (+3,400❤, 70% Giáp), 12 Dị Hỏa, 20 Kiếm Ý & 10 Khí Linh ★20!'
    ]
  },
  {
    id: 'aincrad',
    featured: false,
    cmd: '/thap • /pt • /sao',
    guideKey: 'aincrad',
    image: 'assets/images/map-aincrad.jpg',
    title: '🏰 Tháp Cổ Aincrad 100 Tầng — Sword Art Online',
    desc: 'Chinh phục tòa thành bay 100 tầng chuẩn nguyên tác SAO cùng tổ đội tối đa 6 người (/pt). Đòi hỏi kỹ năng phản xạ đỡ khiên và phối hợp đồng đội thực thụ.',
    features: [
      'Parry Đỡ Khiên Hoàn Hảo (< 0.8s): Giơ khiên đúng khoảnh khắc Boss vung đòn để làm Boss choáng cứng và mở khóa Switch Attack ×2.2 sát thương!',
      'Cơ chế Ngọc Hồi Sinh SAO: Đồng đội gục ngã có 10 giây linh hồn — chạy tới cứu sống ngay giữa trận chiến sinh tử.',
      'Bảng xếp hạng chinh phục /thap top cùng phần thưởng Xu & danh hiệu Kiếm Sĩ Đen danh giá.'
    ]
  },
  {
    id: 'kinhdi',
    featured: false,
    cmd: '/kinhdi • /roikinhdi • /camnang kinhdi',
    guideKey: 'horror',
    image: 'assets/images/map-kinhdi.jpg',
    title: '🩸 Map Siêu Kinh Dị — Bệnh Viện Tâm Thần Số 13',
    desc: 'Bóng tối tuyệt đối (Light = 0) với tia sáng Đèn Pin Động quét theo góc nhìn thật. Toàn bộ túi đồ thật được cất két an toàn 100% trước khi bước vào viện!',
    features: [
      '5 Trang Bị Sống Còn: Đèn Pin Cũ (Ô 1), Máy Đo EMF chỉ hướng Di Vật (Ô 2), Pháo Sáng choáng quái 4.5s (Ô 3), Pin Dự Phòng (Ô 4) & Băng Gạc Cứu Bồ 25s (Ô 5).',
      '2 Thực Thể Săn Mồi AI: Bác Sĩ Đồ Tể săn theo tiếng chạy & tia đèn (trốn vào 12 Tủ Gỗ tắt đèn giữ Shift); Y Tá Vặn Cổ đông cứng khi bị nhìn thẳng vào mặt!',
      'Bẫy tâm lý "Đừng Quay Đầu Lại" thở lạnh sau gáy, sự kiện Nổ Cầu Dao Lò Hơi & 3 độ khó (Tầng 1, Tầng 2, Tầng 13 thưởng tới +150,000 Xu).'
    ]
  },
  {
    id: 'skyblock',
    featured: false,
    cmd: '/is • /detu • /sieushop • /st',
    guideKey: 'skyblock',
    image: 'assets/images/map-skyblock.jpg',
    title: '🏝️ Đảo Skyblock Riêng, Trại Minion 24/7 & Map Sinh Tồn',
    desc: 'Sở hữu hòn đảo nổi cá nhân hoặc phiêu lưu tại Thế Giới Sinh Tồn (/st) với hệ thống tách biệt két túi đồ tự động 100% giữa các chế độ.',
    features: [
      'Trại Đệ Tử Minion (/detu): Thuê và nâng cấp đệ tử tự động đào khoáng sản & thu hoạch nông sản suốt 24/7 ngay cả khi nghỉ ngơi.',
      'Tiệm Rèn Thần Khí (/sieushop): Chế tạo Cúp Đào 3×3, Đũa Bán Rương 1 chạm, Rìu Đốn Cây tự động & thuê bay xây đảo (/muabay).',
      'Hệ thống Kinh tế sâu: Ngân Hàng lãi suất tự động (/nganhang), Nhiệm Vụ (/nv), Kỹ Năng RPG (/kynang) & Đua Top Đại Gia (/top).'
    ]
  },
  {
    id: 'boss',
    featured: false,
    cmd: '/dt • /vk • /giap • /thuoc',
    guideKey: 'aincrad',
    image: 'assets/images/map-boss.jpg',
    title: '⚔️ Đấu Trường 10 Siêu Boss & Vạn Ma Huyết Đàn',
    desc: 'Khu vực săn Boss chuyên biệt tách khỏi khu dân cư. Đối đầu 10 Siêu Boss Đấu Trường và các Đại Ma Tôn Tiên Giới sở hữu chiêu thức 3D có cảnh báo né tránh.',
    features: [
      'Lò Rèn 3 Nhánh Thần Binh (/vk): Tiến hóa Thần Kiếm, Thần Cung hoặc Thần Chùy theo phong cách chiến đấu riêng.',
      'Lò Rèn 4 Bộ Thần Giáp (/giap) & Tiệm Dược Phẩm (/thuoc): Trang bị giáp khắc chế nguyên tố Boss, Táo Vàng & Totem Bất Tử.',
      'Tại Tiên Giới (/tt maton): Triệu hồi Đại Ma Tôn tung Huyết Ma Kiếm Vũ 3D & Cửu U Hắc Ma Trụ 3D rơi lượng lớn Tinh Hồn và Linh Thạch.'
    ]
  },
  {
    id: 'lobby',
    featured: false,
    cmd: '/lobby • /duangua • /uno • /tx',
    guideKey: 'skyblock',
    image: 'assets/images/map-lobby.jpg',
    title: '🏛️ Đảo Sảnh Chờ Trung Tâm — Đua Ngựa, UNO 108 Lá & Tài Xỉu',
    desc: 'Quảng trường đảo nổi Hoa Anh Đào quy tụ 13 NPC 1 chạm (hỗ trợ cả chạm màn hình PE lẫn Click chuột PC) và tổ hợp giải trí sôi động toàn server.',
    features: [
      'Bàn Bài UNO Chuẩn 108 Lá (/uno): Ngồi trực tiếp lên ghế quanh bàn tại Sảnh Chờ, đánh bài thật (+2, +4, Đổi Màu, Đảo Chiều, Hô UNO!).',
      'Trường Đua Ngựa Trực Tiếp (/duangua): Quan sát 6 chiến mã bứt tốc quanh đường đua khán đài và cổ vũ kịch tính.',
      'Phiên Tài Xỉu & Đỏ Đen (/tx): Mở bát đồng bộ mỗi 1 phút 30 giây toàn server kèm bảng lịch sử Soi Cầu & Top đại gia.'
    ]
  }
];

const ARTIFACT_STAGE_PRESETS = [
  {
    name: 'Hoàng Kim Đế Kiếm & Bát Quái Kim Trận',
    sub: 'Đông Hoàng Thái Nhất Kiếm • Trận Pháp Hoàng Kim 512px',
    arrayImg: 'assets/pack3d/bagua_gold_array.png',
    swordImg: 'assets/pack3d/sword_emperor_gold.png',
    glow: 'rgba(251, 191, 36, 0.65)'
  },
  {
    name: 'Thanh Liên Tiên Kiếm & Bích Ngọc Kiếm Trận',
    sub: 'Thanh Vân Phi Kiếm • Trận Pháp Thanh Liên 512px',
    arrayImg: 'assets/pack3d/bagua_jade_sword_array.png',
    swordImg: 'assets/pack3d/sword_jade_lotus.png',
    glow: 'rgba(45, 212, 191, 0.65)'
  },
  {
    name: 'Tru Tiên Sát Kiếm & Huyết Sát Đại Trận',
    sub: 'Tru Tiên Tứ Kiếm • Trận Pháp Chí Tôn Sát Phạt 512px',
    arrayImg: 'assets/pack3d/bagua_crimson_blood_array.png',
    swordImg: 'assets/pack3d/sword_trutien_crimson.png',
    glow: 'rgba(244, 63, 94, 0.68)'
  },
  {
    name: 'Tử Điện Thần Kiếm & Cửu Thiên Lôi Trận',
    sub: 'Tử Điện Nguyên Anh Kiếm • Trận Pháp Tử Lôi 512px',
    arrayImg: 'assets/pack3d/bagua_violet_thunder_array.png',
    swordImg: 'assets/pack3d/sword_violet_thunder.png',
    glow: 'rgba(168, 85, 247, 0.68)'
  }
];

const TEN_3D_SKILLS = [
  {
    name: '1. 🗡️ Vạn Kiếm Quy Tông 3D',
    realm: 'Trúc Cơ • 2 Chế Độ',
    desc: 'Shift+Click nhanh: Vạn kiếm từ khắp map hội tụ đâm mục tiêu. Giữ Shift tụ lực: Nhập vạn kiếm thành 1 Cự Kiếm to vô hạn theo thời gian giữ, buông tay giáng thẳng từ trời!'
  },
  {
    name: '2. 💠 Thanh Liên Kiếm Trận',
    realm: 'Kết Đan',
    desc: 'Triệu hồi phi kiếm 3D xoay tròn hộ thể tốc độ cao, tự động chém nát và đẩy lùi mọi kẻ địch áp sát.'
  },
  {
    name: '3. 🪷 Phật Nộ Hỏa Liên 3D',
    realm: 'Nguyên Anh • Vô Cực',
    desc: 'Đài sen dị hỏa bay chậm không giới hạn tầm xa — càng bay xa càng phình đại theo cấp nhân, kích nổ tạo mây nấm hủy diệt!'
  },
  {
    name: '4. 🏔️ Phiên Thiên Ấn 3D',
    realm: 'Hóa Thần',
    desc: 'Ngưng tụ đại ấn cổ đại khổng lồ trên bầu trời rồi trấn áp thẳng xuống, gây choáng diện rộng.'
  },
  {
    name: '5. ⚡ Cửu Thiên Thần Lôi Ngục',
    realm: 'Luyện Hư',
    desc: 'Dựng lồng giam cột sét Tử Tiêu 3D khóa chặt quần địch và giáng liên hoàn thiên lôi.'
  },
  {
    name: '6. 🌌 Thái Hư Kiếm Vực (9.2m)',
    realm: 'Hợp Thể',
    desc: 'Mở rộng lãnh địa kiếm đạo bán kính lớn, cường hóa tốc độ và mưa kiếm tự động trong kết giới.'
  },
  {
    name: '7. 🐉 Cửu Long Chí Tôn Pháp Tướng',
    realm: 'Đại Thừa',
    desc: 'Triệu hồi Thần Long Hoàng Kim 3D uốn lượn quanh thân, càn quét mục tiêu bằng long tức.'
  },
  {
    name: '8. ☯ Thái Cực Âm Dương Đồ',
    realm: 'Độ Kiếp',
    desc: 'Trải đồ hình Bát Quái Âm Dương khổng lồ vừa hồi phục sinh mệnh vừa nghiền nát yêu tà.'
  },
  {
    name: '9. ☄️ Tinh Hà Vẫn Lạc',
    realm: 'Chân Tiên',
    desc: 'Kéo đại tinh cầu rực lửa từ cửu thiên giáng xuống mặt đất tạo hố thiên thạch chấn động.'
  },
  {
    name: '10. 🩸 Tru Tiên Tứ Kiếm Trận',
    realm: 'Tiên Vương ➔ Đạo Chủ',
    desc: 'Tuyệt kỹ tối thượng dựng 4 thanh Tru Tiên Cổ Kiếm ở 4 phương trời mở sát trận tru thần diệt ma!'
  }
];

const CULTIVATION_PILLARS = {
  realms: {
    label: '🌌 76 Cảnh Giới (Tầng 0 ➔ 75)',
    items: [
      { tier: 'Tầng 0 – 4', name: 'Phàm Nhân ➔ Luyện Khí (Sơ • Trung • Hậu • Viên Mãn)', stats: '20 ➔ 44 ❤ • Khởi đầu dẫn khí nhập thể', lore: 'Giữ Shift Tọa Thiền tại Tụ Linh Đại Trận (×3.2 ➔ ×4.2 Linh Khí) & săn Yêu Lang Luyện Khí (65❤).' },
      { tier: 'Tầng 5 – 8', name: 'Trúc Cơ Kỳ (4 Tiểu Cảnh Giới)', stats: '60 ➔ 96 ❤ • Mở Ngự Kiếm Phi Hành (/tt bay)', lore: 'Dùng Trúc Cơ Thần Đan (+55% đột phá). Đạp Phi Kiếm 3D bay lên đỉnh Vạn Kiếm Sơn (Y=116)!' },
      { tier: 'Tầng 9 – 16', name: 'Kết Đan Kỳ ➔ Nguyên Anh Kỳ', stats: '124 ➔ 260 ❤ • Khai Tông Lập Phái & Nguyên Anh Thế Mạng', lore: 'Đột phá Nguyên Anh xuất hiện Tâm Ma giữa Lôi Kiếp — chém diệt Tâm Ma hồi ngay 45% sinh mệnh!' },
      { tier: 'Tầng 17 – 32', name: 'Hóa Thần ➔ Luyện Hư ➔ Hợp Thể ➔ Đại Thừa ➔ Độ Kiếp', stats: '310 ➔ 1,050 ❤ • Pháp Tướng & Bội Kiếm 3D Sau Lưng', lore: 'Mở khóa đại chiêu 3D tầm xa, bắt đầu bước chân ra ngoài Bát Hoang Đại Lục săn Yêu Vương.' },
      { tier: 'Tầng 33 – 39', name: 'Tiên Giới: Chân Tiên ➔ Huyền Tiên ➔ Kim Tiên ➔ Tiên Vương ➔ Tiên Đế', stats: '1,240 ➔ 2,400 ❤ • Thanh tim thu gọn 3 hàng chuẩn đẹp', lore: 'Lĩnh ngộ Tru Tiên Tứ Kiếm Trận, thần thức bao phủ thiên địa.' },
      { tier: 'Tầng 40 – 59', name: 'Thần Giới: Bán Thần ➔ Chân Thần ➔ Thần Vương ➔ Thần Hoàng ➔ Vạn Cổ Thần Đế', stats: '2,800 ➔ 9,600 ❤ • Sát thương & Kháng Lôi siêu việt', lore: 'Chinh phục cổ thú hồng hoang, rèn Thần Binh bậc 9–10 (Đông Hoàng Kiếm, Khai Thiên Phủ).' },
      { tier: 'Tầng 60 – 71', name: 'Thánh Cảnh: Hỗn Độn Thánh Nhân ➔ Thiên Đạo Thánh Vương ➔ Hồng Mông Đạo Tổ', stats: '11,000 ➔ 22,500 ❤ • Chưởng khống quy tắc Hồng Mông', lore: 'Sở hữu Hồng Mông Tử Viêm, luyện Cửu Chuyển Thần Đan (×4.5 dược lực).' },
      { tier: 'Tầng 72 – 75', name: 'Đỉnh Phong: Sáng Thế Cổ Thần ➔ Vạn Giới Chúa Tể ➔ Siêu Thoát Bỉ Ngạn ➔ VĨNH HẰNG ĐẠO CHỦ', stats: 'Đỉnh cao tuyệt đối • Bất tử bất diệt', lore: 'Cảnh giới tối thượng tầng 75 của toàn bộ kỷ nguyên Tu Tiên HungKanji!' }
    ]
  },
  weapons: {
    label: '🗡️ 12 Thần Kiếm & Đế Binh (/tt vukhi)',
    items: [
      { tier: 'Bậc 1 – 3', name: 'Hàn Thiết Linh Kiếm ➔ Thanh Vân Phi Kiếm ➔ Xích Dương Chân Hỏa Kiếm', stats: '+22 ➔ +115 ST • +8% ➔ +26% Thần Thông 3D', lore: 'Rèn từ Linh Thạch & Yêu Đan sơ cấp; Bậc 3 đính kèm Xích Dương Chân Hỏa thiêu đốt.' },
      { tier: 'Bậc 4 – 6', name: 'Tử Điện Nguyên Anh Kiếm ➔ Trảm Thần Huyết Ảnh Đao ➔ Thái Hư Tinh Thần Kiếm', stats: '+220 ➔ +720 ST • +38% ➔ +70% Thần Thông 3D', lore: '20% giáng Tử Tiêu Thần Lôi nổ lan, hút 10% sinh mệnh mỗi nhát chém & phá không kiếm khí.' },
      { tier: 'Bậc 7 – 8', name: 'Cửu Long Hàn Băng Thương ➔ Tru Tiên Sát Kiếm', stats: '+1,250 ➔ +2,100 ST • +92% ➔ +120% Thần Thông 3D', lore: 'Đóng băng hàn khí làm chậm yêu thú và triệu hồi sát khí Tru Tiên xuyên thấu hộ thể.' },
      { tier: 'Bậc 9 – 10', name: 'Đông Hoàng Thái Nhất Kiếm ➔ Hỗn Độn Khai Thiên Phủ', stats: '+3,400 ➔ +5,200 ST • +155% ➔ +195% Thần Thông 3D', lore: 'Chí bảo Thần Giới chém rách hư không, khuếch đại cực mạnh Vạn Kiếm Quy Tông.' },
      { tier: 'Bậc 11', name: 'Bất Diệt Phá Thiên Kích', stats: '+7,500 ST • +235% Uy Lực 10 Thần Thông 3D', lore: 'Thần kích bá đạo quét ngang Bát Hoang, bộc phát lôi hỏa hủy diệt.' },
      { tier: 'Bậc 12 (Tối Thượng)', name: '🌌 Hồng Mông Sáng Thế Thần Kiếm', stats: '+10,500 ST • +275% Uy Lực Cả 10 Thần Thông 3D', lore: 'Đế Binh tối cao của Thần Binh Các — mỗi đường kiếm mang kiếm quang Hồng Mông xuyên giáp!' }
    ]
  },
  armors: {
    label: '🛡️ 10 Bộ Tiên Y & Thần Giáp (/tt giap)',
    items: [
      { tier: 'Bậc 1 – 3', name: 'Thanh Vân Đạo Bào ➔ Huyền Thiết Linh Giáp ➔ Tử Kim Chân Nhân Y', stats: '+40 ➔ +180 ❤ • Giảm 10% ➔ 24% ST', lore: 'Hộ thể cơ bản cho đệ tử Nhân Giới vượt lôi kiếp Kết Đan & Nguyên Anh.' },
      { tier: 'Bậc 4 – 5', name: 'Cửu Long Tiên Đế Giáp ➔ Thái Thượng Tiên Vương Bào', stats: '+360 ➔ +620 ❤ • Giảm 32% ➔ 40% ST • Kháng Lôi 45%', lore: 'Tiên giáp tỏa hào quang rồng vàng, giảm mạnh sát thương Cửu Thiên Thần Lôi.' },
      { tier: 'Bậc 6 – 7', name: 'Thái Cổ Chân Thần Chiến Giáp ➔ Chư Thiên Thần Vương Bảo Giáp', stats: '+980 ➔ +1,450 ❤ • Giảm 48% ➔ 55% ST • Kháng Lôi 60%', lore: 'Chiến giáp Thần Giới bất hoại trước chiêu thức của Đại Yêu Tôn.' },
      { tier: 'Bậc 8 – 9', name: 'Hỗn Độn Thánh Nhân Đạo Bào ➔ Hồng Mông Bất Diệt Thần Giáp', stats: '+2,050 ➔ +2,700 ❤ • Giảm 62% ➔ 66% ST • Kháng Lôi 72%', lore: 'Vạn pháp bất xâm, tự động hóa giải chấn động thiên kiếp.' },
      { tier: 'Bậc 10 (Tối Thượng)', name: '🌌 Vĩnh Hằng Sáng Thế Đạo Y', stats: '+3,400 ❤ • Giảm 70% Sát Thương • Kháng 80% Lôi Kiếp', lore: 'Đạo y chí cao của Vĩnh Hằng Đạo Chủ — kết hợp hiển thị gọn 3 hàng tim sắc nét.' }
    ]
  },
  flames: {
    label: '🔥 12 Dị Hỏa • 10 Khí Linh ★20 • 5 Phẩm Đan',
    items: [
      { tier: 'Dị Hỏa 1 – 6', name: 'Phàm Hỏa ➔ Địa Tâm Liên Hỏa ➔ Cốt Linh Lãnh Hỏa ➔ Cửu U Minh Hỏa ➔ Hồng Mông Đế Viêm ➔ Tịnh Liên Yêu Hỏa', stats: 'Tới 100% Không Nổ Lò • +52% Đan Vân', lore: 'Đứng cạnh lò lửa Địa Hỏa Đan Cốc (Đảo Tây Bắc) được cộng thêm +12% tỉ lệ Cực Phẩm Đan Vân.' },
      { tier: 'Dị Hỏa 7 – 12', name: 'Hư Vô Thôn Viêm ➔ Cửu Long Lôi Cương Hỏa ➔ Thái Cổ Thần Hoàng Viêm ➔ Hỗn Độn Tổ Hỏa ➔ Hồng Mông Tử Viêm ➔ 🌌 Vĩnh Hằng Sáng Thế Thần Viêm', stats: '+3,400 ST Thiêu Đốt • 94% Đan Vân • Nổ Thần Đan ×4.5', lore: 'Dị hỏa bậc cao mở tỉ lệ luyện ra phẩm chất thứ 5: [🌌 CỬU CHUYỂN THẦN ĐAN ×4.5]!' },
      { tier: '11 Đạo Thể & 8 Thần Công', name: 'Tẩy Tủy tới 👑 Hồng Mông Sáng Thế Đạo Thể & Hồng Mông Thiên Thư', stats: '×20.0 Tốc Độ Hấp Thu Linh Khí • +Đột Phá Cực Đại', lore: 'Mở /tt congphap để tẩy tủy linh căn và tu luyện 8 bộ tuyệt học thần công.' },
      { tier: '10 Khí Linh ★20 & 20 Kiếm Ý', name: 'Cường Hóa 10 Pháp Bảo Khí Linh Bay Bên Vai Lên ★20', stats: 'Thanh Liên Kiếm, Đông Hoàng Chung... tới Hồng Mông Sáng Thế Tháp ★20', lore: 'Ngộ 20 Tầng Vạn Kiếm Ý trên đỉnh Vạn Kiếm Sơn (Y=116) để xuyên giáp tối đa!' }
    ]
  }
};

const WALKTHROUGH_GUIDES = {
  tutien: {
    title: '☯ Lộ Trình Tu Tiên Từ Phàm Nhân Lên Vĩnh Hằng Đạo Chủ',
    subtitle: '9 bước nhập môn chuẩn tiểu thuyết dành cho tân thủ khi gõ /tutien vao:',
    steps: [
      {
        num: 'Bước 1',
        title: 'Giữ Shift Tọa Thiền Tại Tụ Linh Đại Trận',
        text: 'Đứng thường chỉ hấp thu 15% linh khí loãng. Hãy chạy lên Đảo Bắc (Bát Quái Tụ Linh Đại Trận) và giữ phím Shift để xoay vòng Bát Quái nhận ×3.2 ➔ ×4.2 Linh Khí, đồng thời tiêu trừ Đan Độc & ổn định Đạo Tâm!'
      },
      {
        num: 'Bước 2',
        title: 'Luyện Cấp Nhân Giới Ở Vạn Thú Sơn Mạch',
        text: 'Qua Đảo Đông (Vạn Thú Sơn Mạch) săn quái vừa sức Nhân Giới: Yêu Lang Luyện Khí (65❤) ➔ Trúc Cơ (220❤) ➔ Kết Đan (680❤) ➔ Nguyên Anh (2,100❤) để thu thập Linh Thạch, Linh Thảo và Yêu Đan.'
      },
      {
        num: 'Bước 3',
        title: 'Luyện Trúc Cơ Thần Đan & Mở Ngự Kiếm 3D',
        text: 'Bình cảnh từ Luyện Khí Viên Mãn lên Trúc Cơ rất khó nếu đột phá chay. Hãy mở /tt dan luyện & uống Trúc Cơ Thần Đan (+55% thành công). Lên Trúc Cơ gõ /tt bay để đạp Phi Kiếm 3D bay lượn!'
      },
      {
        num: 'Bước 4',
        title: 'Bay Lên Vạn Kiếm Sơn (Y=116) Ngộ 20 Tầng Kiếm Ý',
        text: 'Đỉnh Vạn Kiếm Sơn lơ lửng ở Đông Bắc không có cầu nối — hãy bật /tt bay bay lên đỉnh chạm vào Thần Bia để lĩnh ngộ tới 20 Tầng Vạn Kiếm Ý (+Xuyên Giáp & Kiếm Khí 3D).'
      },
      {
        num: 'Bước 5',
        title: 'Kiểm Soát Đan Độc & Thu Phục 12 Dị Hỏa',
        text: 'Uống đan liên tục sẽ tăng Đan Độc (>60% giảm nửa dược lực). Hãy ngồi Shift Tọa Thiền, uống Tịnh Liên Thanh Tâm Đan hoặc dùng Phù Lục 0% Đan Độc. Mở /tt dihoa thu phục 12 Dị Hỏa để nổ Cửu Chuyển Thần Đan ×4.5!'
      },
      {
        num: 'Bước 6',
        title: 'Độ Kiếp Sấm Sét & Trảm Tâm Ma Hồi 45% Máu',
        text: 'Từ đỉnh Kim Đan lên Nguyên Anh trở đi, giữa cơn lôi kiếp sẽ xuất hiện Tâm Ma của chính bạn! Hãy uống sẵn Độ Kiếp Đan và vung kiếm chém chết Tâm Ma trước đạo sét cuối để hồi ngay 45% Máu.'
      },
      {
        num: 'Bước 7',
        title: 'Rèn 12 Thần Kiếm (/tt vukhi) & 10 Tiên Y (/tt giap)',
        text: 'Vào Thần Binh Các rèn 12 bậc vũ khí (cộng tới +10,500 ST & +275% uy lực 10 Thần Thông 3D) và Luyện Khí Các rèn 10 bộ Tiên Y (+3,400❤, 70% Giảm Thương).'
      },
      {
        num: 'Bước 8',
        title: 'Làm Chủ Vạn Kiếm Quy Tông Tụ Lực & Góc Nhìn Xa',
        text: 'Cầm kiếm giữ Shift + Chuột Phải càng lâu, hàng vạn phi kiếm hội tụ thành 1 Thanh Cự Kiếm càng khổng lồ không giới hạn — buông tay để giáng đòn hủy thiên diệt địa! Gõ /thanthong cam bật góc nhìn điện ảnh từ xa để chiêm ngưỡng trọn vẹn.'
      }
    ]
  },
  horror: {
    title: '🩸 Cẩm Nang Sinh Tồn Bệnh Viện Tâm Thần Số 13 (/kinhdi)',
    subtitle: 'Đi 1 mình hoặc lập tổ đội /pt tối đa 6 người (túi đồ thật được cất két an toàn 100%):',
    steps: [
      {
        num: 'Bước 1',
        title: 'Quy Trình 3 Bước Thoát Khỏi Bệnh Viện',
        text: '1) Nhìn kim Máy Đo EMF (Ô 2) tìm nhặt Di Vật Phong Ấn. 2) Đem về đứng sát Giếng Tế Lễ Trung Tâm (0, 0) để đốt. 3) Khi đốt đủ (5 / 6 / 7 Di Vật tùy tầng), chạy thẳng ra Cổng Sắt Phía Bắc (Z = -35) trong 45 giây cuối!'
      },
      {
        num: 'Bước 2',
        title: 'Quản Lý Đèn Pin Động (Ô 1) & Pháo Sáng (Ô 3)',
        text: 'Chuột phải cầm Đèn Pin để BẬT/TẮT. Tia đèn sáng giúp nhìn xuyên bóng tối nhưng làm Bác Sĩ Đồ Tể phát hiện từ rất xa! Nếu bị dồn vào góc cụt, bấm Pháo Sáng (Ô 3) làm mù & choáng cả 2 quái vật trong 4.5 giây.'
      },
      {
        num: 'Bước 3',
        title: 'Công Thức Trốn 12 Tủ Gỗ Bất Bại 100%',
        text: 'Khi đèn trần chớp tắt và tim đập dồn dập (Bác Sĩ cách < 18m): Mở cửa chui vào 1 trong 12 Tủ Gỗ Sồi Đậm dọc hành lang ➔ Đóng cửa ➔ Chuột Phải TẮT ĐÈN PIN ➔ GIỮ SHIFT ngồi im hiện "ĐANG NÍN THỞ TRONG TỦ"!'
      },
      {
        num: 'Bước 4',
        title: 'Khắc Chế Y Tá Vặn Cổ (Tầng 2 & Tầng 13)',
        text: 'Y Tá hoạt động theo cơ chế Tượng Khóc: Chỉ cần có người NHÌN THẲNG VÀO MẶT CÔ TA là cô ta đông cứng bất động! Tuyệt đối không quay lưng bỏ chạy ngay — hãy vừa nhìn thẳng vừa đi lùi qua khúc cua.'
      },
      {
        num: 'Bước 5',
        title: 'Hóa Giải Bẫy "Đừng Quay Đầu Lại" & Sập Cầu Dao',
        text: 'Khi nghe tiếng thở lạnh sau gáy kèm chữ đỏ "ĐỪNG QUAY ĐẦU LẠI", hãy giữ thẳng tâm chuột đi tiếp 3.5 giây! Nếu mất điện toàn viện, chạy tới Phòng Lò Hơi Tây Bắc (-17, 102, -15) gạt lại Cầu Dao Điện Tổng.'
      },
      {
        num: 'Bước 6',
        title: 'Cứu Đồng Đội Hấp Hối Trong 25 Giây',
        text: 'Đồng đội bị chém gục có 25 giây đếm ngược hấp hối — hãy cầm Băng Gạc (Ô 5) chạy tới bấm Chuột Phải trực tiếp vào người đồng đội để vực dậy ngay!'
      }
    ]
  },
  aincrad: {
    title: '🏰 Chiến Thuật Leo Tháp Aincrad 100 Tầng & Đấu Trường Siêu Boss',
    subtitle: 'Làm chủ kỹ năng Parry Khiên chuẩn Sword Art Online và rèn Thần Binh khắc chế:',
    steps: [
      {
        num: 'Chiến Thuật 1',
        title: 'Lập Tổ Đội 6 Chiến Binh (/pt)',
        text: 'Gõ /pt moi <tên> để lập đội tối đa 6 người (chat riêng đội bằng /ptc <tin>). Khi đội trưởng mở /thap chọn tầng, toàn bộ thành viên sẽ cùng dịch chuyển vào đại sảnh Boss tầng đó.'
      },
      {
        num: 'Chiến Thuật 2',
        title: 'Parry Đỡ Khiên Hoàn Hảo (< 0.8s) ➔ Switch ×2.2',
        text: 'Đừng giữ khiên liên tục! Hãy giơ Khiên (Chuột Phải) trong vòng 0.8 giây ngay trước khi đòn trọng kích của Boss chạm người để kích hoạt PARRY — làm Boss choáng cứng và mở hiệu ứng SWITCH ×2.2 sát thương cho cả đội!'
      },
      {
        num: 'Chiến Thuật 3',
        title: 'Ngọc Hồi Sinh 10 Giây Giữa Trận',
        text: 'Chuẩn tinh thần SAO: Khi đồng đội ngã xuống, linh hồn họ lưu lại trong 10 giây — hãy áp sát dùng Ngọc Hồi Sinh để kéo đồng đội trở lại trận chiến trước khi tan biến.'
      },
      {
        num: 'Chiến Thuật 4',
        title: 'Rèn 3 Nhánh Thần Binh (/vk) & 4 Thần Giáp (/giap)',
        text: 'Sang Đấu Trường 10 Siêu Boss (/dt) săn nguyên liệu tiến hóa Thần Kiếm (tốc đánh), Thần Cung (xạ tiễn tầm xa) hoặc Thần Chùy (trọng kích phá giáp) kết hợp dược phẩm /thuoc.'
      }
    ]
  },
  skyblock: {
    title: '🏝️ Làm Giàu Skyblock, Tiện Ích Điện Thoại PE & Giải Trí Sảnh Chờ',
    subtitle: 'Mẹo chơi cực nhàn cho cả người chơi PC lẫn cảm ứng Điện Thoại PE:',
    steps: [
      {
        num: 'Mẹo 1',
        title: 'Menu Cảm Ứng 1 Chạm (/m) & Tăng FPS (/fps)',
        text: 'Người chơi Điện Thoại PE chỉ cần gõ chữ "m" vào khung chat (hoặc /m) để mở Bảng Menu Nhanh đầy đủ mọi tính năng. Máy yếu gõ /fps để bật chế độ tối ưu hạt siêu mượt!'
      },
      {
        num: 'Mẹo 2',
        title: 'Đệ Tử Minion 24/7 (/detu) & Thần Khí (/sieushop)',
        text: 'Nhận đảo riêng bằng /is, đặt Đệ Tử Minion tự đào quặng xuyên ngày đêm, rèn Cúp Đào 3×3 + Đũa Bán Rương trong /sieushop, bán nhanh bằng /ban và gửi Xu vào /nganhang nhận lãi tự động.'
      },
      {
        num: 'Mẹo 3',
        title: 'Gọi Trợ Lý AI Tiếng Việt Ngay Trong Khung Chat',
        text: 'Gõ /ai <câu hỏi> hoặc nhắn "ai ơi ..." trong chat để hỏi hướng dẫn, lưu tọa độ nhà (luu nha / ve nha) hoặc dịch chuyển nhanh về tọa độ vừa hy sinh!'
      },
      {
        num: 'Mẹo 4',
        title: 'UNO 108 Lá (/uno), Đua Ngựa (/duangua) & Tài Xỉu (/tx)',
        text: 'Về Sảnh Chờ (/lobby) ngồi trực tiếp vào ghế bàn UNO để đấu bài 108 lá cùng bạn bè, ra khán đài /duangua cổ vũ 6 chiến mã hoặc soi cầu phiên /tx mở bát mỗi 90 giây!'
      }
    ]
  }
};

const PUBLIC_COMMANDS = [
  // Chung & Tiện ích PE
  { cat: 'general', cmd: '/lobby', desc: 'Về Đảo Sảnh Chờ Trung Tâm 13 NPC (/sanh, /hub)' },
  { cat: 'general', cmd: '/m', desc: 'Mở Bảng Menu Nhanh 1 chạm tiện lợi cho Điện Thoại PE & PC' },
  { cat: 'general', cmd: '/camnang', desc: 'Mở Tủ Sách Cẩm Nang hướng dẫn chơi ngay trong game (/hd)' },
  { cat: 'general', cmd: '/dohoa', desc: 'Tải hoặc bật chế độ Sắc Nét cho Gói Đồ Họa Tiên Hiệp 3D HD' },
  { cat: 'general', cmd: '/fps', desc: 'Bật chế độ Siêu Mượt giảm hạt tăng FPS cho máy yếu & PE' },
  { cat: 'general', cmd: '/kenh', desc: 'Xem 4 Kênh Chat riêng biệt theo từng thế giới' },
  { cat: 'general', cmd: '/all <tin nhắn>', desc: 'Nhắn tin lên kênh chung toàn server giữa các Map' },
  { cat: 'general', cmd: '/skin <tên>', desc: 'Đổi hoặc khôi phục Skin nhân vật ngay trong game' },
  { cat: 'general', cmd: '/ai <câu hỏi>', desc: 'Gọi Trợ Lý AI Tiếng Việt giải đáp & hỗ trợ nhanh' },

  // Tu Tiên & 10 Thần Thông 3D
  { cat: 'tutien', cmd: '/tutien vao', desc: 'Bước vào Đại Thế Giới Tu Tiên (túi đồ Tiên Giới độc lập)' },
  { cat: 'tutien', cmd: '/tt', desc: 'Mở Bảng Điều Khiển Tu Tiên Tổng Hợp (76 Cảnh Giới)' },
  { cat: 'tutien', cmd: '/tt dotpha', desc: 'Đột phá cảnh giới & triệu hồi Lôi Kiếp Độ Kiếp' },
  { cat: 'tutien', cmd: '/tt bay', desc: 'Triệu hồi Phi Kiếm 3D dưới chân để Ngự Kiếm Phi Hành' },
  { cat: 'tutien', cmd: '/thanthong', desc: 'Mở Điện 10 Đại Thần Thông 3D & tùy chỉnh Bội Kiếm / Pháp Tướng' },
  { cat: 'tutien', cmd: '/vkqt', desc: 'Thi triển nhanh tuyệt kỹ Vạn Kiếm Quy Tông 3D' },
  { cat: 'tutien', cmd: '/thanthong cam', desc: 'Bật/tắt Góc Nhìn Điện Ảnh Từ Xa để ngắm trọn đại chiêu 3D' },
  { cat: 'tutien', cmd: '/tt vukhi', desc: 'Mở Thần Binh Các rèn 12 Bậc Thần Kiếm & Đế Binh 3D' },
  { cat: 'tutien', cmd: '/tt giap', desc: 'Mở Luyện Khí Các rèn 10 Bộ Tiên Y & 8 Tiên Gia Phù Lục' },
  { cat: 'tutien', cmd: '/tt dan', desc: 'Mở Lò Bát Quái luyện 12 Tiên Đan (5 Phẩm tới Thần Đan ×4.5)' },
  { cat: 'tutien', cmd: '/tt dihoa', desc: 'Thu phục 12 Thiên Địa Dị Hỏa & lĩnh ngộ 20 Tầng Kiếm Ý' },
  { cat: 'tutien', cmd: '/tt congphap', desc: 'Tẩy Tủy 11 Đạo Thể (tới ×20.0) & học 8 Tuyệt Học Thần Công' },
  { cat: 'tutien', cmd: '/tt khilinh', desc: 'Triệu hồi & nâng cấp 10 Pháp Bảo Khí Linh bay hộ thể (★20)' },
  { cat: 'tutien', cmd: '/tt maton', desc: 'Khiêu chiến Đại Ma Tôn 3D tại Vạn Ma Huyết Đàn' },
  { cat: 'tutien', cmd: '/tt tongmon <tên>', desc: 'Khai Tông Lập Phái chiêu mộ đệ tử Tiên Giới' },

  // Kinh Dị 13
  { cat: 'horror', cmd: '/kinhdi', desc: 'Mở bảng chọn tầng Ác Mộng — Bệnh Viện Tâm Thần Số 13' },
  { cat: 'horror', cmd: '/kinhdi hd', desc: 'Xem cẩm nang 9 chương sinh tồn & công thức trốn Tủ Gỗ' },
  { cat: 'horror', cmd: '/roikinhdi', desc: 'Rút lui khỏi Bệnh Viện 13 & nhận lại 100% túi đồ thật' },
  { cat: 'horror', cmd: '/kinhdi top', desc: 'Xem bảng xếp hạng những người sống sót xuất sắc nhất' },

  // Tháp SAO & Boss
  { cat: 'combat', cmd: '/thap', desc: 'Mở cổng chinh phục Tháp Cổ Aincrad 100 Tầng (SAO)' },
  { cat: 'combat', cmd: '/pt moi <tên>', desc: 'Mời bạn bè vào Tổ Đội tối đa 6 người leo Tháp & đi Kinh Dị' },
  { cat: 'combat', cmd: '/ptc <tin nhắn>', desc: 'Trò chuyện nội bộ riêng trong kênh Tổ Đội' },
  { cat: 'combat', cmd: '/dautruong', desc: 'Dịch chuyển tới Map Đấu Trường 10 Siêu Boss (/dt)' },
  { cat: 'combat', cmd: '/vukhi', desc: 'Mở Lò Rèn 3 Nhánh Thần Binh Đấu Trường (/vk)' },
  { cat: 'combat', cmd: '/giap', desc: 'Mở Lò Rèn 4 Bộ Thần Giáp Đấu Trường khắc chế Boss' },
  { cat: 'combat', cmd: '/thuoc', desc: 'Mở Tiệm Táo Vàng, Totem Bất Tử & Dược Phẩm Hồi Máu' },

  // Skyblock & Kinh Tế
  { cat: 'skyblock', cmd: '/is', desc: 'Nhận đảo mới, về Đảo Skyblock riêng hoặc quản lý đảo (/sb)' },
  { cat: 'skyblock', cmd: '/sinhton', desc: 'Chuyển sang Map Sinh Tồn truyền thống (/st)' },
  { cat: 'skyblock', cmd: '/detu', desc: 'Mở Trại Đệ Tử Minion tự động đào quặng & thu hoạch 24/7' },
  { cat: 'skyblock', cmd: '/sieushop', desc: 'Rèn Thần Khí Skyblock (Cúp 3×3, Đũa Bán Rương, Rìu Đốn Cây)' },
  { cat: 'skyblock', cmd: '/shop', desc: 'Mở Cửa Hàng mua bán vật phẩm & nông sản' },
  { cat: 'skyblock', cmd: '/ban', desc: 'Bán nhanh nông sản & đồ quái trong túi lấy Xu' },
  { cat: 'skyblock', cmd: '/balo', desc: 'Mở Balo Đám Mây 54 ô cá nhân mang theo mọi nơi' },
  { cat: 'skyblock', cmd: '/nganhang', desc: 'Gửi tiết kiệm Xu sinh lãi suất tự động' },
  { cat: 'skyblock', cmd: '/nv', desc: 'Mở Bảng Nhiệm Vụ nhận thưởng & tiến trình Skyblock' },
  { cat: 'skyblock', cmd: '/kynang', desc: 'Xem cấp độ Kỹ Năng RPG nhân vật' },
  { cat: 'skyblock', cmd: '/pay <tên> <xu>', desc: 'Chuyển Xu nhanh cho bạn bè trên server' },
  { cat: 'skyblock', cmd: '/top', desc: 'Xem Bảng Xếp Hạng Top Đại Gia Xu toàn server' },

  // Giải Trí Sảnh Chờ
  { cat: 'fun', cmd: '/uno', desc: 'Vào Bàn Đánh Bài UNO chuẩn 108 lá tại Sảnh Chờ' },
  { cat: 'fun', cmd: '/duangua', desc: 'Mở bảng Trường Đua Ngựa trực tiếp 6 chiến mã' },
  { cat: 'fun', cmd: '/tx', desc: 'Mở bảng Phiên Tài Xỉu & Đỏ Đen đồng bộ 1p30s toàn server' },
  { cat: 'fun', cmd: '/quay', desc: 'Mở Vòng Quay Gacha may mắn nhận thưởng hiếm' },
  { cat: 'fun', cmd: '/diemdanh', desc: 'Điểm danh hằng ngày nhận Xu & Vé Quay Gacha miễn phí' },
  { cat: 'fun', cmd: '/danhhieu', desc: 'Chọn Danh Hiệu hiển thị nổi bật trên Chat & Tab' },
  { cat: 'fun', cmd: '/hieuung', desc: 'Chọn Hiệu Ứng Vòng Hào Quang bước chân' }
];

// ============================================================================
// UI STATE & RENDERERS
// ============================================================================

let currentIpPlatform = 'pc';
let currentStageIdx = 0;
let currentPillarKey = 'realms';
let currentGuideKey = 'tutien';
let currentCmdCat = 'all';

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

function copyText(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✔ Đã sao chép: ${label || text}`);
  });
}

function copyInviteMessage() {
  const msg = [
    '🌌 SERVER MINECRAFT HUNGKANJI (PC JAVA + ĐIỆN THOẠI PE)',
    '• PC Java (Không cần Radmin): woody-gigabyte.tun.ply.gg',
    '• PC Java (Radmin VPN): 26.232.81.138:25565',
    '• Điện Thoại PE: woody-rubble.tun.ply.gg | Port: 19132 (hoặc Radmin 26.232.81.138 : 19132)',
    '• Chế độ: Đại Thế Giới Tu Tiên 76 Cảnh Giới & 10 Thần Thông 3D (Vạn Kiếm Quy Tông, Phật Nộ Hỏa Liên), Tháp SAO Aincrad 100 Tầng, Bệnh Viện Kinh Dị 13, Skyblock Minion, Đấu Trường 10 Boss, Đua Ngựa & UNO 108 Lá!'
  ].join('\n');
  copyText(msg, 'Bài mời bạn bè vào Server HungKanji');
}

function switchIpPlatform(platform) {
  currentIpPlatform = platform;
  document.getElementById('tab-pc').classList.toggle('active', platform === 'pc');
  document.getElementById('tab-pe').classList.toggle('active', platform === 'pe');
  const container = document.getElementById('ip-rows');
  container.innerHTML = CONNECTION_ENDPOINTS[platform]
    .map(
      (item) => `
      <div class="ip-row">
        <div>
          <div class="ip-row-label">${item.label}</div>
          <div class="ip-row-value">${item.value}</div>
        </div>
        <button class="copy-mini-btn" onclick="copyText('${item.copy}', '${item.copy}')">📋 Copy</button>
      </div>
    `
    )
    .join('');
}

function renderMaps() {
  const grid = document.getElementById('maps-grid');
  grid.innerHTML = WORLD_MAPS.map(
    (m) => `
    <article class="map-card ${m.featured ? 'featured' : ''}">
      <div class="map-media" onclick="openLightbox('${m.image}', '${m.title}')">
        <img src="${m.image}" alt="${m.title}" loading="lazy" />
        <span class="map-cmd-badge">${m.cmd}</span>
        <span class="zoom-hint">🔍 Bấm phóng to ảnh</span>
      </div>
      <div class="map-body">
        <div>
          <h3 class="map-title">${m.title}</h3>
          <p class="map-desc">${m.desc}</p>
          <ul class="feature-list">
            ${m.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="map-footer">
          <button class="btn btn-outline" onclick="jumpToGuide('${m.guideKey}')">📖 Xem Hướng Dẫn Chơi</button>
          <button class="copy-mini-btn" onclick="copyText('${m.cmd.split('•')[0].trim()}')">Copy lệnh vào Map</button>
        </div>
      </div>
    </article>
  `
  ).join('');
}

function selectArtifactStage(idx) {
  currentStageIdx = idx;
  const p = ARTIFACT_STAGE_PRESETS[idx];
  const arrayEl = document.getElementById('stage-array-img');
  const swordEl = document.getElementById('stage-sword-img');
  arrayEl.src = p.arrayImg;
  arrayEl.style.filter = `drop-shadow(0 0 26px ${p.glow})`;
  swordEl.src = p.swordImg;
  swordEl.style.filter = `drop-shadow(0 0 22px ${p.glow})`;
  document.getElementById('stage-title').textContent = p.name;
  document.getElementById('stage-sub').textContent = p.sub;

  document.querySelectorAll('.stage-btn').forEach((b, i) => {
    b.classList.toggle('active', i === idx);
  });
}

function renderStageAndSkills() {
  const sel = document.getElementById('stage-selector');
  sel.innerHTML = ARTIFACT_STAGE_PRESETS.map(
    (p, i) => `
    <button class="stage-btn ${i === 0 ? 'active' : ''}" onclick="selectArtifactStage(${i})">
      ${p.name}
    </button>
  `
  ).join('');
  selectArtifactStage(0);

  const list = document.getElementById('skills-scroll');
  list.innerHTML = TEN_3D_SKILLS.map(
    (s) => `
    <div class="skill-chip">
      <div class="skill-chip-head">
        <span class="skill-chip-title">${s.name}</span>
        <span class="skill-chip-realm">${s.realm}</span>
      </div>
      <div class="skill-chip-desc">${s.desc}</div>
    </div>
  `
  ).join('');
}

function selectPillar(key) {
  currentPillarKey = key;
  const tabsEl = document.getElementById('pillar-tabs');
  tabsEl.innerHTML = Object.entries(CULTIVATION_PILLARS)
    .map(
      ([k, val]) => `
      <button class="pillar-tab ${k === key ? 'active' : ''}" onclick="selectPillar('${k}')">
        ${val.label}
      </button>
    `
    )
    .join('');

  const gridEl = document.getElementById('pillar-grid');
  gridEl.innerHTML = CULTIVATION_PILLARS[key].items
    .map(
      (item) => `
      <div class="data-item">
        <div class="data-item-top">
          <span class="data-tier">${item.tier}</span>
        </div>
        <div class="data-name">${item.name}</div>
        <div class="data-stats">${item.stats}</div>
        <div class="data-lore">${item.lore}</div>
      </div>
    `
    )
    .join('');
}

function selectGuide(key) {
  currentGuideKey = key;
  const nav = document.getElementById('guide-nav');
  const navItems = [
    { key: 'tutien', label: '☯ Tu Tiên 76 Cảnh Giới & 3D' },
    { key: 'horror', label: '🩸 Bệnh Viện Kinh Dị Số 13' },
    { key: 'aincrad', label: '🏰 Tháp Aincrad 100 Tầng & Boss' },
    { key: 'skyblock', label: '🏝️ Skyblock, PE & Giải Trí Lobby' }
  ];
  nav.innerHTML = navItems
    .map(
      (n) => `
      <button class="guide-nav-btn ${n.key === key ? 'active' : ''}" onclick="selectGuide('${n.key}')">
        ${n.label}
      </button>
    `
    )
    .join('');

  const g = WALKTHROUGH_GUIDES[key];
  document.getElementById('guide-panel').innerHTML = `
    <h3 style="font-size:1.3rem;font-weight:900;margin-bottom:4px;">${g.title}</h3>
    <p style="font-size:0.88rem;color:var(--text-muted);">${g.subtitle}</p>
    <div class="steps-timeline">
      ${g.steps
        .map(
          (s) => `
        <div class="step-box">
          <span class="step-num">${s.num}</span>
          <div class="step-title">${s.title}</div>
          <div class="step-text">${s.text}</div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function jumpToGuide(key) {
  selectGuide(key);
  document.getElementById('cam-nang').scrollIntoView({ behavior: 'smooth' });
}

function setCmdCat(cat) {
  currentCmdCat = cat;
  renderCommands();
}

function renderCommands() {
  const cats = [
    { id: 'all', label: 'Tất Cả Lệnh' },
    { id: 'general', label: '🌐 Chung & PE' },
    { id: 'tutien', label: '☯ Tu Tiên & 3D' },
    { id: 'horror', label: '🩸 Kinh Dị 13' },
    { id: 'combat', label: '⚔️ Tháp SAO & Boss' },
    { id: 'skyblock', label: '🏝️ Skyblock & Kinh Tế' },
    { id: 'fun', label: '🎲 Giải Trí Lobby' }
  ];
  document.getElementById('cmd-filters').innerHTML = cats
    .map(
      (c) => `
      <button class="filter-chip ${c.id === currentCmdCat ? 'active' : ''}" onclick="setCmdCat('${c.id}')">
        ${c.label}
      </button>
    `
    )
    .join('');

  const q = (document.getElementById('cmd-search').value || '').trim().toLowerCase();
  const filtered = PUBLIC_COMMANDS.filter((item) => {
    const matchCat = currentCmdCat === 'all' || item.cat === currentCmdCat;
    const matchQ = !q || item.cmd.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  document.getElementById('cmd-grid').innerHTML = filtered
    .map(
      (item) => `
      <div class="cmd-card" onclick="copyText('${item.cmd.split(' ')[0]}', '${item.cmd}')">
        <div>
          <div class="cmd-syntax">${item.cmd}</div>
          <div class="cmd-desc">${item.desc}</div>
        </div>
        <span class="copy-mini-btn">Copy</span>
      </div>
    `
    )
    .join('');
}

function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  switchIpPlatform('pc');
  renderMaps();
  renderStageAndSkills();
  selectPillar('realms');
  selectGuide('tutien');
  renderCommands();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
