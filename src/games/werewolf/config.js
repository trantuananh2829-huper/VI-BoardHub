export const WEREWOLF_CONFIG = {
  minPlayers: 2,
  maxPlayers: 5,
  roleDistribution: {
    2: { werewolf: 1, seer: 0, bodyguard: 0, villager: 1 },
    3: { werewolf: 1, seer: 1, bodyguard: 0, villager: 1 },
    4: { werewolf: 1, seer: 1, bodyguard: 1, villager: 1 },
    5: { werewolf: 2, seer: 1, bodyguard: 1, villager: 1 }
  },
  phases: [
    'night_intro',
    'night_seer',
    'night_bodyguard',
    'night_werewolf',
    'dawn',
    'discussion',
    'voting',
    'execution',
    'check_win'
  ],
  timers: {
    discussion: 180,
    voting: 60,
    nightAction: 30
  }
}

export const WEREWOLF_ROLES = {
  werewolf: {
    id: 'werewolf',
    name: 'Ma Sói',
    team: 'werewolf',
    description: 'Ban đêm, cùng đồng đội chọn 1 người để giết. Mục tiêu: tiêu diệt phe Dân.',
    icon: 'Moon',
    color: '#EF4444',
    nightAction: 'kill'
  },
  seer: {
    id: 'seer',
    name: 'Tiên Tri',
    team: 'villager',
    description: 'Ban đêm, chọn 1 người để soi. Biết họ là Sói hay Dân.',
    icon: 'Eye',
    color: '#A855F7',
    nightAction: 'see'
  },
  bodyguard: {
    id: 'bodyguard',
    name: 'Bảo Vệ',
    team: 'villager',
    description: 'Ban đêm, chọn 1 người để bảo vệ. Người này sẽ không bị giết đêm đó.',
    icon: 'Shield',
    color: '#3B82F6',
    nightAction: 'protect'
  },
  villager: {
    id: 'villager',
    name: 'Dân Thường',
    team: 'villager',
    description: 'Không có năng lực đặc biệt. Dùng lập luận để tìm ra Sói.',
    icon: 'User',
    color: '#22C55E',
    nightAction: null
  }
}
