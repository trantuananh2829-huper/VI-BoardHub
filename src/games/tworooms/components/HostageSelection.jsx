import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, ArrowRight, Check, ShieldOff } from 'lucide-react'
import Button from '../../../components/ui/Button'
import { cn } from '../../../utils/classNames'

export default function HostageSelection({
  room,
  roomPlayers,
  leaderId,
  onSelectHostage,
  hostageSent,
  otherRoomLabel,
}) {
  const [selected, setSelected] = useState(null)
  const isLeader = !!leaderId

  const eligiblePlayers = roomPlayers.filter(p => p.id !== leaderId)

  const handleSend = () => {
    if (selected && !hostageSent) {
      onSelectHostage(selected)
      setSelected(null)
    }
  }

  if (hostageSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-6 space-y-4"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
          <ArrowRight size={28} className="text-accent" />
        </div>
        <p className="text-text-primary font-semibold">✅ Đã gửi con tin!</p>
        <p className="text-text-muted text-sm">Chờ phòng bên kia chọn xong...</p>
      </motion.div>
    )
  }

  if (!isLeader) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
          <ShieldOff size={28} className="text-text-muted" />
        </div>
        <p className="text-text-primary font-semibold">Chờ Trưởng phòng chọn</p>
        <p className="text-text-muted text-sm mt-1">Trưởng phòng đang chọn ai sẽ bị gửi đi...</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-warning/20 flex items-center justify-center">
          <Send size={28} className="text-warning" />
        </div>
        <h3 className="font-bold text-text-primary">Chọn con tin</h3>
        <p className="text-sm text-text-secondary">
          Gửi 1 người từ phòng {room === 'A' ? 'A' : 'B'} sang phòng {otherRoomLabel}
        </p>
        <p className="text-xs text-text-muted mt-1">Bạn không thể gửi chính mình</p>
      </div>

      <div className="space-y-2">
        {eligiblePlayers.map((p, i) => (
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

      <Button fullWidth disabled={!selected} onClick={handleSend}>
        <Send size={16} /> Gửi con tin
      </Button>
    </div>
  )
}
