import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { cn } from '../../utils/classNames'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'

export default function VotePanel({ players, currentPlayerId, onVote, hasVoted, onSkip }) {
  const [selected, setSelected] = useState(null)

  const alivePlayers = players.filter(p => p.isAlive && p.id !== currentPlayerId)
  const currentPlayer = players.find(p => p.id === currentPlayerId)

  const handleVote = () => {
    if (selected && !hasVoted) {
      onVote(selected)
      setSelected(null)
    }
  }

  return (
    <div className="space-y-4">
      {!hasVoted ? (
        <>
          <p className="text-sm text-text-secondary text-center">
            {currentPlayer?.name}, bạn bỏ phiếu cho ai?
          </p>
          <div className="space-y-2">
            {alivePlayers.map((player, i) => (
              <motion.button
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(selected === player.id ? null : player.id)}
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200',
                  'border border-border-subtle hover:border-accent hover:bg-accent/5',
                  selected === player.id && 'border-accent bg-accent/10 ring-1 ring-accent/30'
                )}
              >
                <Avatar name={player.name} size="md" />
                <span className="flex-1 text-left font-medium text-text-primary">{player.name}</span>
                {selected === player.id && (
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            {onSkip && (
              <Button variant="ghost" onClick={onSkip} className="flex-1">
                <X size={16} /> Bỏ qua
              </Button>
            )}
            <Button
              fullWidth
              disabled={!selected}
              onClick={handleVote}
            >
              <Check size={18} /> Xác nhận
            </Button>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6"
        >
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-success/20 flex items-center justify-center">
            <Check size={28} className="text-success" />
          </div>
          <p className="text-text-primary font-semibold">Đã bỏ phiếu!</p>
          <p className="text-text-muted text-sm">Chờ những người khác...</p>
        </motion.div>
      )}
    </div>
  )
}
