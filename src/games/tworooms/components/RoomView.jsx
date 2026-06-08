import { Users, Clock, Crown } from 'lucide-react'
import { cn } from '../../../utils/classNames'
import { formatTime } from '../../../utils/formatTime'
import ProgressBar from '../../../components/ui/ProgressBar'

export default function RoomView({
  room,
  players,
  round,
  maxRounds,
  timer,
  phase,
  roomLabel,
  roomColor,
}) {
  const roomPlayers = players.filter(p => p.room === room)
  const leaderId = players.find(p => p.isLeader && p.room === room)?.id

  return (
    <div className="space-y-4">
      {/* Room Header */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl"
        style={{ backgroundColor: `${roomColor}15` }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${roomColor}25` }}
        >
          <Users size={20} style={{ color: roomColor }} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-text-primary" style={{ color: roomColor }}>
            Phòng {roomLabel}
          </h3>
          <p className="text-xs text-text-muted">
            {roomPlayers.length} người · Vòng {round}/{maxRounds}
          </p>
        </div>
        {phase === 'discussion' && (
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-text-muted" />
            <span className="text-sm font-mono tabular-nums text-text-primary">{formatTime(timer)}</span>
          </div>
        )}
      </div>

      {/* Timer Bar */}
      {phase === 'discussion' && (
        <ProgressBar
          value={timer}
          max={round === 1 ? 240 : round === 2 ? 180 : 120}
          color={timer < 30 ? 'danger' : 'accent'}
        />
      )}

      {/* Phase Label */}
      <div className="text-center">
        {phase === 'discussion' && (
          <p className="text-sm text-text-secondary">
            💬 Thảo luận và tìm ra ai là đồng đội của bạn!
          </p>
        )}
        {phase === 'leader_election' && (
          <p className="text-sm text-warning">
            🗳️ Bầu Trưởng phòng! Mỗi người bỏ phiếu chọn 1 người.
          </p>
        )}
        {phase === 'hostage_selection' && (
          <p className="text-sm text-text-secondary">
            👑 Trưởng phòng hãy chọn 1 người để gửi sang phòng bên kia!
          </p>
        )}
      </div>

      {/* Players in Room */}
      <div className="space-y-2">
        {roomPlayers.map((p) => {
          const isLeader = p.id === leaderId
          return (
            <div
              key={p.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl border border-border-subtle',
                'bg-bg-secondary/50'
              )}
            >
              <div className="w-8 h-8 rounded-full bg-bg-tertiary flex items-center justify-center text-xs font-bold text-text-secondary">
                {p.name[0].toUpperCase()}
              </div>
              <span className="flex-1 font-medium text-text-primary">{p.name}</span>
              {isLeader && (
                <div className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-warning/20 text-warning">
                  <Crown size={12} /> Trưởng phòng
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
