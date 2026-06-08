export const GAME_RULES = {
  werewolf: {
    title: 'Luật Chơi Ma Sói',
    description: 'Game tâm lý & chiến thuật cho 2-5 người chơi',
    overview: 'Ma Sói là game tâm lý kinh điển, nơi phe Sói cố gắng tiêu diệt dân làng trong bóng tối, còn phe Dân phải tìm ra Sói trước khi quá muộn.',
    setup: [
      'Mỗi người nhận một vai trò bí mật (Sói, Tiên Tri, Bảo Vệ, hoặc Dân Thường)',
      'Chỉ người chơi biết vai trò của mình',
      'Chia vai dựa trên số lượng người chơi'
    ],
    roles: [
      { name: '🐺 Ma Sói', desc: 'Ban đêm, cùng đồng đội chọn một người để giết. Mục tiêu: tiêu diệt hết phe Dân.' },
      { name: '🔮 Tiên Tri', desc: 'Ban đêm, chọn một người để soi và biết họ là Sói hay Dân.' },
      { name: '🛡️ Bảo Vệ', desc: 'Ban đêm, chọn một người để bảo vệ khỏi Sói.' },
      { name: '👤 Dân Thường', desc: 'Không có năng lực đặc biệt. Dùng lập luận để tìm ra Sói.' }
    ],
    phases: [
      '🌙 Đêm - Sói mở mắt nhận diện đồng đội',
      '🌙 Đêm - Tiên Tri soi một người',
      '🌙 Đêm - Bảo Vệ chọn người bảo vệ',
      '🌙 Đêm - Sói chọn nạn nhân',
      '☀️ Bình minh - Thông báo người bị hại',
      '💬 Thảo luận - 3 phút tranh luận',
      '🗳️ Bỏ phiếu - Treo cổ nghi phạm',
      '🏆 Kiểm tra điều kiện thắng'
    ],
    winConditions: [
      '🐺 Phe Sói thắng khi số Sói ≥ số Dân còn sống',
      '👥 Phe Dân thắng khi tất cả Sói đã bị tiêu diệt'
    ],
    tips: [
      'Làm Sói: Giả vờ như dân thường, đừng tỏ ra quá hung hăng',
      'Làm Tiên Tri: Công bố thông tin một cách khéo léo',
      'Làm Dân: Lắng nghe, phân tích và đặt câu hỏi'
    ]
  },
  spyfall: {
    title: 'Luật Chơi Gián Điệp',
    description: 'Game suy luận & giao tiếp cho 3-5 người chơi',
    overview: 'Một người là gián điệp không biết mình đang ở đâu. Những người khác biết địa điểm bí mật và phải khéo léo đặt câu hỏi để tìm ra gián điệp mà không để lộ quá nhiều thông tin.',
    setup: [
      'Một địa điểm bí mật được chọn ngẫu nhiên',
      'Một người được chọn làm Gián Điệp (không biết địa điểm)',
      'Những người còn lại đều biết địa điểm'
    ],
    roles: [
      { name: '🕵️ Gián Điệp', desc: 'Phải đoán địa điểm dựa vào câu hỏi và câu trả lời của mọi người.' },
      { name: '👥 Người Chơi', desc: 'Biết địa điểm. Phải trả lời khéo léo để không lộ thông tin.' }
    ],
    phases: [
      '🔄 Vòng hỏi đáp (8 phút)',
      '🤔 Mỗi người đặt câu hỏi về địa điểm',
      '🎯 Gián Điệp có thể đoán hoặc người chơi tố cáo',
      '🏆 Kiểm tra kết quả và công bố'
    ],
    winConditions: [
      '🕵️ Gián Điệp thắng: Đoán đúng địa điểm',
      '👥 Phe Người Chơi thắng: Gián Điệp đoán sai hoặc bị tố cáo đúng'
    ],
    tips: [
      'Gián Điệp: Đặt câu hỏi chung chung, quan sát phản ứng',
      'Người chơi: Trả lời tự nhiên, đừng nhìn chằm chằm vào người nghi ngờ',
      'Hỏi về các chi tiết cụ thể để bẫy gián điệp'
    ]
  },
  tworooms: {
    title: 'Luật Chơi Hai Phòng & Một Quả Bom',
    description: 'Game chiến thuật & đồng đội cho 4-8 người chơi',
    overview: 'Trò chơi tâm lý nơi phe Xanh bảo vệ Tổng Thống và phe Đỏ cố gắng đưa Bomber vào cùng phòng với Tổng Thống. Qua 3 vòng trao đổi con tin, ai sẽ chiến thắng?',
    setup: [
      'Chia ngẫu nhiên thành 2 phe: Xanh và Đỏ',
      'Phe Xanh có Tổng Thống, phe Đỏ có Kẻ Đánh Bom',
      'Chia ngẫu nhiên thành 2 phòng: A và B',
      'Mỗi người biết vai trò và phe của mình, nhưng KHÔNG biết phe của người khác'
    ],
    roles: [
      { name: '🏛️ Tổng Thống (Phe Xanh)', desc: 'Phe Xanh thắng nếu bạn ở KHÁC phòng với Bomber.' },
      { name: '💣 Kẻ Đánh Bom (Phe Đỏ)', desc: 'Phe Đỏ thắng nếu bạn ở CÙNG phòng với Tổng Thống.' },
      { name: '🔵 Đặc Vụ Xanh', desc: 'Bảo vệ Tổng Thống, giúp Tổng Thống tránh xa Bomber.' },
      { name: '🔴 Đặc Vụ Đỏ', desc: 'Giúp Bomber đến cùng phòng với Tổng Thống.' }
    ],
    phases: [
      '🏠 Phân công phòng và vai trò',
      '💬 Thảo luận trong phòng (4 phút)',
      '🗳️ Bầu Trưởng phòng',
      '🔄 Trưởng phòng chọn con tin gửi sang phòng bên kia',
      '🔁 Lặp lại 3 vòng với thời gian giảm dần (4-3-2 phút)',
      '🏆 Kiểm tra: Tổng Thống và Bomber có cùng phòng không?'
    ],
    winConditions: [
      '🔵 Phe Xanh thắng: Tổng Thống và Bomber ở KHÁC phòng',
      '🔴 Phe Đỏ thắng: Tổng Thống và Bomber ở CÙNG phòng'
    ],
    tips: [
      'Phe Xanh: Cố gắng giấu tung tích Tổng Thống, đừng để lộ',
      'Phe Đỏ: Tìm cách đưa Bomber đến phòng có Tổng Thống',
      'Làm Trưởng phòng: Chọn gửi ai một cách chiến lược!'
    ]
  },
  chameleon: {
    title: 'Luật Chơi Tắc Kè Hoa',
    description: 'Game suy luận & từ ngữ cho 3-8 người chơi',
    overview: 'Một người là Tắc Kè Hoa — không biết từ bí mật. Những người khác biết từ đó và phải đưa ra gợi ý 1 từ. Tắc Kè Hoa cố gắng hòa nhập. Sau vòng gợi ý, mọi người bỏ phiếu. Nếu bị phát hiện, Tắc Kè Hoa vẫn có cơ hội đoán từ để thoát!',
    setup: [
      'Một từ bí mật được chọn ngẫu nhiên từ 5 danh mục (Đồ ăn, Động vật, Thể thao, Nghề nghiệp, Công nghệ)',
      'Một người được chọn làm Tắc Kè Hoa (không biết từ bí mật)',
      'Những người còn lại đều biết từ bí mật',
      'Từ bí mật chỉ hiển thị trong lúc xem vai trò'
    ],
    roles: [
      { name: '🦎 Tắc Kè Hoa', desc: 'Không biết từ bí mật. Phải đưa ra 1 từ gợi ý hợp lý, hoà nhập với mọi người. Nếu bị phát hiện, có thể đoán từ để thoát.' },
      { name: '👤 Người Chơi', desc: 'Biết từ bí mật. Đưa ra 1 từ gợi ý — đủ cụ thể để chứng tỏ bạn biết từ, nhưng đủ mơ hồ để Tắc Kè Hoa không đoán ra.' }
    ],
    phases: [
      '🔄 Xem vai trò — mỗi người lần lượt xem vai trò và từ bí mật (nếu không phải Tắc Kè Hoa)',
      '💬 Vòng gợi ý — mỗi người đưa ra 1 từ gợi ý liên quan đến từ bí mật',
      '💭 Thảo luận — cả nhóm thảo luận tự do dựa trên các gợi ý',
      '🗳️ Bỏ phiếu — mỗi người bầu chọn ai là Tắc Kè Hoa',
      '🔍 Phán quyết — tiết lộ kết quả bỏ phiếu',
      '🎯 Đoán từ — Tắc Kè Hoa có cơ hội đoán từ bí mật (nếu bị phát hiện)',
      '🏆 Công bố kết quả'
    ],
    winConditions: [
      '🦎 Tắc Kè Hoa thắng: Bị tố cáo nhưng đoán đúng từ bí mật, hoặc không bị tố cáo',
      '👥 Mọi người thắng: Tố cáo đúng Tắc Kè Hoa và nó đoán sai từ bí mật'
    ],
    tips: [
      'Làm Tắc Kè Hoa: Chọn 1 từ chung chung nhưng liên quan đến danh mục, quan sát phản ứng mọi người',
      'Làm Người Chơi: Đưa gợi ý đủ cụ thể để người khác tin bạn, nhưng đủ mơ hồ để Tắc Kè Hoa không đoán ra',
      'Để ý ai đưa ra gợi ý quá chung chung hoặc quá cụ thể bất thường'
    ]
  },
  mafia: {
    title: 'Luật Chơi Mafia',
    description: 'Game đơn giản & kịch tính cho 3-5 người chơi',
    overview: 'Phiên bản đơn giản hơn của Ma Sói. Mafia giết người trong đêm, dân làng thảo luận và bỏ phiếu ban ngày. Không có vai trò đặc biệt.',
    setup: [
      'Mỗi người nhận vai trò bí mật (Mafia hoặc Dân Thường)',
      'Số lượng Mafia tùy theo số người chơi',
      'Chỉ người chơi biết vai trò của mình'
    ],
    roles: [
      { name: '🔫 Mafia', desc: 'Ban đêm chọn một người để giết. Mục tiêu: tiêu diệt hết dân làng.' },
      { name: '👤 Dân Thường', desc: 'Không có năng lực đặc biệt. Thảo luận và bỏ phiếu ban ngày.' }
    ],
    phases: [
      '🌙 Đêm - Mafia mở mắt, chọn nạn nhân',
      '☀️ Bình minh - Thông báo người chết',
      '💬 Thảo luận - 2 phút tranh luận',
      '🗳️ Bỏ phiếu - Treo cổ nghi phạm',
      '🏆 Kiểm tra điều kiện thắng'
    ],
    winConditions: [
      '🔫 Mafia thắng khi số Mafia ≥ số Dân còn sống',
      '👥 Dân thắng khi tất cả Mafia đã bị tiêu diệt'
    ],
    tips: [
      'Làm Mafia: Tỏ ra vô tội, đổ tội cho người khác',
      'Làm Dân: Quan sát ai hay đổ tội vô căn cứ',
      'Ghi nhớ ai bỏ phiếu cho ai trong các vòng trước'
    ]
  }
}
