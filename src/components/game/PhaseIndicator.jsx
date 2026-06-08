import { Moon, Sun, MessageCircle, Vote, AlertCircle } from 'lucide-react'
import { cn } from '../../utils/classNames'

const phaseConfig = {
  night_intro: { icon: Moon, label: '🌙 Đêm - Giới thiệu', color: '#6366F1' },
  night_seer: { icon: Moon, label: '🌙 Đêm - Tiên Tri soi', color: '#A855F7' },
  night_bodyguard: { icon: Moon, label: '🌙 Đêm - Bảo Vệ', color: '#3B82F6' },
  night_werewolf: { icon: Moon, label: '🌙 Đêm - Sói giết', color: '#EF4444' },
  night_mafia: { icon: Moon, label: '🌙 Đêm - Mafia giết', color: '#F59E0B' },
  dawn: { icon: Sun, label: '☀️ Bình minh', color: '#F59E0B' },
  discussion: { icon: MessageCircle, label: '💬 Thảo luận', color: '#22C55E' },
  voting: { icon: Vote, label: '🗳️ Bỏ phiếu', color: '#6366F1' },
  execution: { icon: AlertCircle, label: '⚖️ Xử tử', color: '#EF4444' },
  check_win: { icon: AlertCircle, label: '🏆 Kiểm tra', color: '#22C55E' },
  spyfall_question: { icon: MessageCircle, label: '❓ Hỏi đáp', color: '#A855F7' },
  spyfall_accusation: { icon: AlertCircle, label: '🎯 Tố cáo', color: '#EF4444' },
  spyfall_guess: { icon: Brain, label: '🤔 Gián điệp đoán', color: '#A855F7' },
}

import { Brain } from 'lucide-react'

export default function PhaseIndicator({ phase, round, className }) {
  const config = phaseConfig[phase]
  if (!config) return null

  const Icon = config.icon

  return (
    <div className={cn('flex items-center gap-3 px-4 py-3 rounded-xl bg-bg-tertiary/50', className)}>
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ backgroundColor: `${config.color}20` }}
      >
        <Icon size={20} style={{ color: config.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-text-primary text-sm truncate">{config.label}</p>
        {round && (
          <p className="text-xs text-text-muted">Vòng {round}</p>
        )}
      </div>
    </div>
  )
}
