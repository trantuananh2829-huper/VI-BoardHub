import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'

export default function GameLog({ log = [], className }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [log])

  return (
    <div
      ref={scrollRef}
      className={cn(
        'bg-bg-secondary/50 rounded-xl p-4 max-h-48 overflow-y-auto space-y-1.5',
        'border border-border-subtle',
        className
      )}
    >
      {log.length === 0 && (
        <p className="text-text-muted text-sm text-center py-4">Chưa có sự kiện nào</p>
      )}
      {log.map((entry, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05 }}
          className={cn(
            'text-sm py-1 px-2 rounded-lg',
            entry.type === 'system' && 'text-accent font-medium',
            entry.type === 'kill' && 'text-danger',
            entry.type === 'info' && 'text-text-secondary',
            entry.type === 'vote' && 'text-warning',
            entry.type === 'win' && 'text-success font-semibold'
          )}
        >
          {entry.text}
        </motion.div>
      ))}
    </div>
  )
}
