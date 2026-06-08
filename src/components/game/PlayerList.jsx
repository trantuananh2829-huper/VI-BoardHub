import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'

const roleBadgeColors = {
  werewolf: 'red',
  seer: 'purple',
  bodyguard: 'blue',
  villager: 'green',
  mafia: 'yellow',
  spy: 'purple',
  citizen: 'green',
}

const roleBadgeLabels = {
  werewolf: '🐺 Sói',
  seer: '🔮 Tiên Tri',
  bodyguard: '🛡️ Bảo Vệ',
  villager: '👤 Dân',
  mafia: '🔫 Mafia',
  spy: '🕵️ Gián Điệp',
  citizen: '👤 Dân',
}

export default function PlayerList({
  players,
  onSelect,
  selectedId,
  selectable = false,
  showRole = false,
  showStatus = true,
  className,
}) {
  return (
    <div className={cn('space-y-2', className)}>
      {players.map((player, i) => (
        <motion.button
          key={player.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => selectable && onSelect?.(player)}
          disabled={!selectable || !player.isAlive}
          className={cn(
            'w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200',
            'border border-border-subtle',
            selectable && player.isAlive && 'cursor-pointer hover:border-accent hover:bg-accent/5',
            selectedId === player.id && 'border-accent bg-accent/10',
            !player.isAlive && 'opacity-40'
          )}
        >
          <Avatar name={player.name} isAlive={player.isAlive} />
          <div className="flex-1 text-left min-w-0">
            <p className="font-medium text-text-primary truncate">{player.name}</p>
            {(showRole || player.isRevealed) && player.role && (
              <Badge color={roleBadgeColors[player.role] || 'gray'} className="mt-0.5">
                {roleBadgeLabels[player.role] || player.role}
              </Badge>
            )}
          </div>
          {showStatus && (
            <span className={cn(
              'text-xs font-medium',
              player.isAlive ? 'text-success' : 'text-text-muted'
            )}>
              {player.isAlive ? 'Còn sống' : 'Đã chết'}
            </span>
          )}
          {selectable && player.isAlive && selectedId === player.id && (
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          )}
        </motion.button>
      ))}
    </div>
  )
}
