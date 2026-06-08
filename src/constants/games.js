import { Users, Moon, Swords, Brain, Eye } from 'lucide-react'

export const GAMES = [
  {
    id: 'werewolf',
    name: 'Ma Sói',
    description: 'Phe Sói giết người trong đêm, phe Dân tìm ra Sói giữa ban ngày',
    icon: 'Moon',
    iconComponent: Moon,
    minPlayers: 2,
    maxPlayers: 5,
    color: '#EF4444',
    coverImage: '/covers/werewolf.webp',
    bgGradient: 'from-red-900/20 via-bg-secondary to-bg-primary',
    tags: ['Chiến thuật', 'Tâm lý', 'Vai trò ẩn'],
    howToPlay: 'werewolf',
    popular: true
  },
  {
    id: 'spyfall',
    name: 'Gián Điệp',
    description: 'Tìm ra kẻ gián điệp trong nhóm qua những câu hỏi thông minh',
    icon: 'Brain',
    iconComponent: Brain,
    minPlayers: 3,
    maxPlayers: 5,
    color: '#A855F7',
    coverImage: '/covers/thespy.webp',
    bgGradient: 'from-purple-900/20 via-bg-secondary to-bg-primary',
    tags: ['Suy luận', 'Giao tiếp', 'Phản biện'],
    howToPlay: 'spyfall',
    popular: true
  },
  {
    id: 'mafia',
    name: 'Mafia',
    description: 'Phiên bản đơn giản của Ma Sói - Mafia giết người trong đêm',
    icon: 'Swords',
    iconComponent: Swords,
    minPlayers: 3,
    maxPlayers: 5,
    color: '#F59E0B',
    coverImage: '/covers/mafianew.webp',
    bgGradient: 'from-transparent via-bg-secondary/80 to-bg-primary',
    tags: ['Đơn giản', 'Nhanh', 'Kịch tính'],
    howToPlay: 'mafia',
    popular: false
  },
  {
    id: 'tworooms',
    name: 'Hai Phòng & Bom',
    description: 'Phe Xanh bảo vệ Tổng Thống, Phe Đỏ đưa Bomber đến cùng phòng. Trao đổi con tin qua 3 vòng!',
    icon: 'Users',
    iconComponent: Users,
    minPlayers: 4,
    maxPlayers: 8,
    color: '#3B82F6',
    coverImage: '/covers/tworoomandaboom.webp',
    bgGradient: 'from-transparent via-bg-secondary/80 to-bg-primary',
    tags: ['Chiến thuật', 'Đồng đội', 'Tâm lý'],
    howToPlay: 'tworooms',
    popular: true
  },
  {
    id: 'chameleon',
    name: 'Tắc Kè Hoa',
    description: 'Tìm ra Tắc Kè Hoa qua những gợi ý 1 từ! Kẻ giả mạo phải đoán từ bí mật để thoát.',
    icon: 'Eye',
    iconComponent: Eye,
    minPlayers: 3,
    maxPlayers: 8,
    color: '#A855F7',
    coverImage: null,
    bgGradient: 'from-purple-900/20 via-bg-secondary to-bg-primary',
    tags: ['Suy luận', 'Từ ngữ', 'Giao tiếp'],
    howToPlay: 'chameleon',
    popular: true
  }
]

export function getGame(id) {
  return GAMES.find(g => g.id === id)
}
