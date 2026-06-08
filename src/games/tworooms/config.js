export const TWOROOMS_CONFIG = {
  minPlayers: 4,
  maxPlayers: 8,
  roleDistribution: {
    4: { blue: 2, red: 2 },
    5: { blue: 3, red: 2 },
    6: { blue: 3, red: 3 },
    7: { blue: 4, red: 3 },
    8: { blue: 4, red: 4 },
  },
  phases: [
    'room_assignment',
    'discussion',
    'leader_election',
    'hostage_selection',
    'room_swap',
    'game_over',
  ],
  timers: {
    round1: 240,
    round2: 180,
    round3: 120,
  },
  hostagesPerRound: 1,
  maxRounds: 3,
}

export const TWOROOMS_ROLES = {
  president: {
    id: 'president',
    name: 'Tổng Thống',
    team: 'blue',
    description: 'Bạn là TỔNG THỐNG! 🏛️ Phe Xanh thắng nếu bạn ở khác phòng với Bomber.',
    icon: 'Shield',
    color: '#3B82F6',
  },
  bomber: {
    id: 'bomber',
    name: 'Kẻ Đánh Bom',
    team: 'red',
    description: 'Bạn là KẺ ĐÁNH BOM! 💣 Phe Đỏ thắng nếu bạn ở cùng phòng với Tổng Thống.',
    icon: 'Bomb',
    color: '#EF4444',
  },
  blue_agent: {
    id: 'blue_agent',
    name: 'Đặc Vụ Xanh',
    team: 'blue',
    description: 'Bạn là Đặc Vụ phe Xanh. 🔵 Hãy bảo vệ Tổng Thống và đưa Bomber ra khỏi phòng!',
    icon: 'User',
    color: '#3B82F6',
  },
  red_agent: {
    id: 'red_agent',
    name: 'Đặc Vụ Đỏ',
    team: 'red',
    description: 'Bạn là Đặc Vụ phe Đỏ. 🔴 Hãy đưa Bomber vào cùng phòng với Tổng Thống!',
    icon: 'User',
    color: '#EF4444',
  },
}
