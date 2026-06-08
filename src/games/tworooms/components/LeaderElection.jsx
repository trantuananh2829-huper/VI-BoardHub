import { useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, Check } from 'lucide-react'
import Button from '../../../components/ui/Button'
import { cn } from '../../../utils/classNames'

export default function LeaderElection({
  room,
  roomPlayers,
  currentVoterId,
  onVote,
  hasVoted,
  voteCount,
  totalPlayers,
}) {
  const [selected, setSelected] = useState(null)

  const handleVote = () => {
    if (selected && !hasVoted) {
      onVote(selected)
      setSelected(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-warning/20 flex items-center justify-center">
          <Crown size={28} className="text-warning" />
        </div>
        <h3 className="font-bold text-text-primary">Bầu Trưởng phòng</h3>
        <p className="text-sm text-text-secondary">Phòng {room === 'A' ? 'A' : 'B'}</p>
        <p className="text-xs text-text-muted mt-1">Đã bỏ phiếu: {voteCount}/{totalPlayers}</p>
      </div>

      {!hasVoted ? (
        <>
          <div className="space-y-2">
            {roomPlayers.map((p, i) => (
              <motion.button
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(selected === p.id ? null : p.id)}
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200',
                  'border border-border-subtle hover:border-accent hover:bg-accent/5',
                  selected === p.id && 'border-accent bg-accent/10 ring-1 ring-accent/30'
                )}
              >
                <div className="w-9 h-9 rounded-full bg-bg-tertiary flex items-center justify-center text-sm font-bold text-text-secondary">
                  {p.name[0].toUpperCase()}
                </div>
                <span className="flex-1 text-left font-medium text-text-primary">{p.name}</span>
                {selected === p.id && (
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
          <Button fullWidth disabled={!selected} onClick={handleVote}>
            <Crown size={16} /> Bầu chọn
          </Button>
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
          <p className="text-text-muted text-sm">Chờ những người khác trong phòng...</p>
        </motion.div>
      )}
    </div>
  )
}
