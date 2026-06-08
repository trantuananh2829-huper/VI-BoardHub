import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../../../components/ui/Button'
import Avatar from '../../../components/ui/Avatar'
import { Check, X, Users } from 'lucide-react'

export default function ChameleonVoting({
  currentPlayer,
  otherPlayers,
  clues,
  onVote,
  hasVoted,
  isLast,
  nextPlayerName,
  onDone,
  isRunoff,
  runoffPlayers,
}) {
  const [selected, setSelected] = useState(null)

  const handleVote = () => {
    if (!selected) return
    onVote(currentPlayer.id, selected)
  }

  const handleSkip = () => {
    onVote(currentPlayer.id, null)
  }

  if (hasVoted) {
    return (
      <div className="flex flex-col min-h-screen bg-bg-primary px-4 py-6">
        <div className="flex-1 flex flex-col max-w-lg mx-auto w-full">
          <div className="text-center py-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center"
            >
              <Check size={28} className="text-success" />
            </motion.div>
            <p className="text-text-primary font-semibold text-lg mb-1">Đã bỏ phiếu! 🗳️</p>
            <p className="text-text-muted text-sm mb-6">Chờ những người khác...</p>
            <Button
              fullWidth
              onClick={onDone}
              variant={isLast ? 'primary' : 'secondary'}
            >
              {isLast ? '🔍 Xem kết quả' : `🔄 Chuyển máy cho ${nextPlayerName || 'người tiếp theo'}`}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const playerList = isRunoff && runoffPlayers
    ? otherPlayers.filter(p => runoffPlayers.includes(p.id))
    : otherPlayers

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary px-4 py-6">
      <div className="flex-1 flex flex-col max-w-lg mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-warning/20 flex items-center justify-center">
            <Users size={32} className="text-warning" />
          </div>
          <h2 className="text-xl font-bold text-text-primary">🗳️ Bỏ phiếu</h2>
          <p className="text-text-secondary text-sm mt-2">
            Đến lượt: <span className="font-semibold text-text-primary">{currentPlayer?.name}</span>
          </p>
          {isRunoff && (
            <p className="text-danger text-xs mt-1">⚠️ Bỏ phiếu lại giữa những người bị nghi ngờ!</p>
          )}
        </div>

        <p className="text-text-primary font-medium mb-3 text-center">
          Ai là Tắc Kè Hoa? 🦎
        </p>

        {/* Clue reference */}
        {clues.length > 0 && (
          <div className="bg-bg-secondary rounded-xl p-3 border border-border-subtle mb-4">
            <p className="text-xs text-text-muted mb-1">📋 Gợi ý:</p>
            <div className="flex flex-wrap gap-1.5">
              {clues.map((c, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-secondary">
                  {c.playerName}: "{c.word}"
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Player list */}
        <div className="space-y-2 flex-1">
          {playerList.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(selected === p.id ? null : p.id)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 border ${
                selected === p.id
                  ? 'border-warning bg-warning/10 ring-1 ring-warning/30'
                  : 'border-border-subtle hover:border-accent hover:bg-accent/5'
              }`}
            >
              <Avatar name={p.name} size="md" />
              <span className="flex-1 text-left font-medium text-text-primary">{p.name}</span>
              {selected === p.id && (
                <div className="w-6 h-6 rounded-full bg-warning flex items-center justify-center">
                  <Check size={14} className="text-white" />
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          <Button variant="ghost" onClick={handleSkip} className="flex-1">
            <X size={16} /> Bỏ qua
          </Button>
          <Button fullWidth disabled={!selected} onClick={handleVote}>
            <Check size={18} /> Bầu chọn
          </Button>
        </div>
      </div>
    </div>
  )
}
