import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../../utils/classNames'
import Button from '../../../components/ui/Button'
import { Send, MessageCircle } from 'lucide-react'

export default function ClueInput({
  player,
  clues,
  onConfirmClue,
  isLast,
  nextPlayerName,
  onDone,
}) {
  const [word, setWord] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const handleConfirm = () => {
    if (!word.trim() || confirmed) return
    onConfirmClue(player.id, word.trim())
    setConfirmed(true)
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary px-4 py-6">
      <div className="flex-1 flex flex-col max-w-lg mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center">
            <MessageCircle size={32} className="text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-text-primary">🦎 Tắc Kè Hoa</h2>
          {!confirmed ? (
            <p className="text-text-secondary text-sm mt-2">
              Đến lượt: <span className="font-semibold text-text-primary">{player.name}</span>
            </p>
          ) : (
            <p className="text-success text-sm mt-2">✅ Đã gợi ý xong!</p>
          )}
        </div>

        {!confirmed ? (
          <>
            {/* Input */}
            <div className="bg-bg-secondary rounded-2xl p-5 border border-border-subtle mb-4">
              <p className="text-text-secondary text-sm mb-3">Nhập <strong>1 từ</strong> gợi ý liên quan đến từ bí mật:</p>
              <input
                type="text"
                value={word}
                onChange={(e) => {
                  // Only allow 1 word (no spaces)
                  const val = e.target.value.replace(/\s+/g, ' ')
                  setWord(val)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleConfirm()
                }}
                placeholder="Gõ từ gợi ý..."
                maxLength={30}
                className="w-full bg-bg-tertiary border border-border-subtle rounded-xl px-4 py-3 text-text-primary text-lg font-medium outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all"
                autoFocus
              />
              <p className="text-xs text-text-muted mt-2">
                {word.trim() ? (word.trim().includes(' ') ? '⚠️ Chỉ 1 từ thôi!' : '✅ 1 từ') : 'Nhập gợi ý của bạn'}
              </p>
            </div>

            <Button
              fullWidth
              disabled={!word.trim() || word.trim().includes(' ')}
              onClick={handleConfirm}
            >
              <Send size={18} /> Xác nhận
            </Button>
          </>
        ) : (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center"
            >
              <Send size={28} className="text-success" />
            </motion.div>
            <p className="text-text-primary font-semibold mb-1">Từ gợi ý của bạn: <span className="text-purple-400">"{word.trim()}"</span></p>
            <p className="text-text-muted text-sm mb-6">Hãy nhớ từ này khi thảo luận!</p>
            <Button
              fullWidth
              onClick={onDone}
              variant={isLast ? 'primary' : 'secondary'}
            >
              {isLast ? '📋 Xem tất cả gợi ý' : `🔄 Chuyển máy cho ${nextPlayerName || 'người tiếp theo'}`}
            </Button>
          </div>
        )}

        {/* Clue History */}
        {clues.length > 0 && (
          <div className="mt-6">
            <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">
              📋 Gợi ý đã đưa ra
            </p>
            <div className="space-y-1.5">
              {clues.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm',
                    'bg-bg-tertiary/50 border border-border-subtle'
                  )}
                >
                  <span className="font-medium text-text-primary">{c.playerName}:</span>
                  <span className="text-purple-400 font-semibold">"{c.word}"</span>
                  {i === clues.length - 1 && (
                    <span className="ml-auto text-xs text-accent animate-pulse">(mới nhất)</span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
