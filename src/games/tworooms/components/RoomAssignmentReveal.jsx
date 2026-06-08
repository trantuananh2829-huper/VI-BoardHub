import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ChevronRight, Check, Users, Sparkles } from 'lucide-react'
import Button from '../../../components/ui/Button'

export default function RoomAssignmentReveal({
  player,
  roomPlayers,
  nextPlayerName,
  onComplete,
  allDone,
}) {
  const [step, setStep] = useState('cover')
  const [revealed, setRevealed] = useState(false)

  const teamColor = player.team === 'blue' ? '#3B82F6' : '#EF4444'

  const handleReady = () => {
    setStep('reveal')
  }

  const handleReveal = () => {
    setRevealed(true)
  }

  const handleDone = () => {
    setRevealed(false)
    setStep('cover')
    onComplete()
  }

  const roleEmoji = player.role === 'president' ? '🏛️' : player.role === 'bomber' ? '💣' : '👤'
  const roleLabel = player.role === 'president' ? 'Tổng Thống' : player.role === 'bomber' ? 'Kẻ Đánh Bom' : player.team === 'blue' ? 'Đặc Vụ Xanh' : 'Đặc Vụ Đỏ'
  const teamLabel = player.team === 'blue' ? 'Phe Xanh 🔵' : 'Phe Đỏ 🔴'

  const roleDescription = player.role === 'president'
    ? 'Bạn là TỔNG THỐNG! 🏛️\nPhe Xanh thắng nếu bạn ở KHÁC phòng với Bomber.'
    : player.role === 'bomber'
      ? 'Bạn là KẺ ĐÁNH BOM! 💣\nPhe Đỏ thắng nếu bạn ở CÙNG phòng với Tổng Thống.'
      : player.team === 'blue'
        ? 'Bạn là Đặc Vụ phe Xanh. 🔵\nHãy bảo vệ Tổng Thống!'
        : 'Bạn là Đặc Vụ phe Đỏ. 🔴\nHãy giúp Bomber đến cùng phòng với Tổng Thống!'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-primary px-4">
      <AnimatePresence mode="wait">
        {step === 'cover' && (
          <motion.div
            key="cover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center max-w-sm"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
              <EyeOff className="text-accent" size={28} />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Đến lượt bạn!</h2>
            <p className="text-text-secondary mb-8">
              Đưa máy cho <span className="font-semibold text-text-primary">{player.name}</span>
            </p>
            {nextPlayerName && (
              <div className="flex items-center justify-center gap-2 text-sm text-text-muted mb-6">
                <span>Người tiếp theo:</span>
                <span className="font-medium text-text-secondary">{nextPlayerName}</span>
                <ChevronRight size={14} />
              </div>
            )}
            <Button size="xl" fullWidth onClick={handleReady}>
              <Eye size={20} />
              Tôi là {player.name}
            </Button>
          </motion.div>
        )}

        {step === 'reveal' && !revealed && (
          <motion.div
            key="hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center max-w-sm w-full"
          >
            {/* Room Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 ${
              player.room === 'A' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-500/20 text-purple-400'
            }`}>
              <Users size={16} />
              <span className="font-semibold">Phòng {player.room === 'A' ? 'A' : 'B'}</span>
            </div>

            {/* Blurred/Hidden role preview */}
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto rounded-full bg-bg-tertiary flex items-center justify-center mb-4 blur-sm">
                <span className="text-4xl opacity-30">{roleEmoji}</span>
              </div>
              <h2 className="text-2xl font-bold mb-1 text-text-primary blur-sm select-none">
                {roleLabel}
              </h2>
              <p className="text-sm text-text-secondary mb-1 blur-sm select-none">{teamLabel}</p>
            </div>

            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
              <Sparkles className="text-accent" size={28} />
            </div>
            <p className="text-text-secondary text-sm mb-6 px-4">
              Nhấn để xem vai trò bí mật của bạn
            </p>

            <Button size="xl" fullWidth onClick={handleReveal}>
              <Eye size={20} /> Xem vai trò
            </Button>
          </motion.div>
        )}

        {step === 'reveal' && revealed && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center max-w-sm w-full"
          >
            {/* Room Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${
                player.room === 'A' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-purple-500/20 text-purple-400'
              }`}
            >
              <Users size={16} />
              <span className="font-semibold">Phòng {player.room === 'A' ? 'A' : 'B'}</span>
            </motion.div>

            {/* Role Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: `${teamColor}20` }}
            >
              <span className="text-4xl">{roleEmoji}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-2xl font-bold mb-1"
              style={{ color: teamColor }}
            >
              {roleLabel}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm text-text-secondary mb-4"
            >
              {teamLabel}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-text-primary text-sm leading-relaxed whitespace-pre-line mb-6 px-4"
            >
              {roleDescription}
            </motion.p>

            {/* Room Teammates */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-bg-secondary border border-border-subtle rounded-xl p-4 mb-6 text-left mx-4"
            >
              <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">
                Cùng phòng {player.room === 'A' ? 'A' : 'B'}
              </p>
              <div className="space-y-1.5">
                {roomPlayers
                  .filter(p => p.id !== player.id)
                  .map(p => (
                    <div key={p.id} className="flex items-center gap-2 text-sm text-text-secondary">
                      <div className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center text-xs font-bold text-text-muted">
                        {p.name[0].toUpperCase()}
                      </div>
                      {p.name}
                    </div>
                  ))}
                {roomPlayers.filter(p => p.id !== player.id).length === 0 && (
                  <p className="text-xs text-text-muted">Bạn ở một mình trong phòng này</p>
                )}
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-text-secondary text-sm mb-6 px-4"
            >
              Hãy nhớ kỹ vai trò và phòng của bạn. Đừng để người khác nhìn thấy!
            </motion.p>

            <Button
              size="xl"
              variant="secondary"
              fullWidth
              onClick={handleDone}
            >
              <Check size={20} />
              {allDone ? 'Bắt đầu game!' : 'Đã nhớ, chuyển máy'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
