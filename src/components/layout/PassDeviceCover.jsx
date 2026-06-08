import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ChevronRight, Check } from 'lucide-react'
import Button from '../ui/Button'

export default function PassDeviceCover({
  currentPlayer,
  nextPlayer,
  onComplete,
  role,
  roleColor,
  roleIcon: RoleIcon,
  roleDescription,
  allDone,
}) {
  const [step, setStep] = useState('cover')
  const [revealed, setRevealed] = useState(false)

  const handleReady = () => {
    setStep('reveal')
    setTimeout(() => setRevealed(true), 500)
  }

  const handleDone = () => {
    setRevealed(false)
    setStep('cover')
    onComplete()
  }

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
              Đưa máy cho <span className="font-semibold text-text-primary">{currentPlayer}</span>
            </p>
            {nextPlayer && (
              <div className="flex items-center justify-center gap-2 text-sm text-text-muted mb-6">
                <span>Người tiếp theo:</span>
                <span className="font-medium text-text-secondary">{nextPlayer}</span>
                <ChevronRight size={14} />
              </div>
            )}
            <Button size="xl" fullWidth onClick={handleReady}>
              <Eye size={20} />
              Tôi là {currentPlayer}
            </Button>
          </motion.div>
        )}

        {step === 'reveal' && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center max-w-sm"
          >
            <div className="mb-6">
              <div
                className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4"
                style={{ background: `${roleColor}25` }}
              >
                {RoleIcon && <RoleIcon size={36} style={{ color: roleColor }} />}
              </div>
              {revealed ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="text-2xl font-bold mb-1" style={{ color: roleColor }}>
                    {role}
                  </h2>
                  {roleDescription && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mb-6 px-4"
                    >
                      <p className="text-text-primary text-sm leading-relaxed whitespace-pre-line">
                        {roleDescription}
                      </p>
                    </motion.div>
                  )}
                  <p className="text-text-secondary text-sm mb-8 px-4">
                    Hãy nhớ kỹ vai trò của bạn. Đừng để người khác nhìn thấy!
                  </p>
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
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <p className="text-text-muted">Đang chuẩn bị...</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
