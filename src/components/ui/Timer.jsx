import { useState, useEffect, useRef } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '../../utils/classNames'
import { formatTime } from '../../utils/formatTime'
import ProgressBar from './ProgressBar'

export default function Timer({ seconds, isRunning = true, onComplete, className }) {
  const [remaining, setRemaining] = useState(seconds)
  const [initial] = useState(seconds)
  const intervalRef = useRef(null)
  const completedRef = useRef(false)

  useEffect(() => {
    if (isRunning && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            if (!completedRef.current) {
              completedRef.current = true
              onComplete?.()
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, onComplete])

  useEffect(() => {
    setRemaining(seconds)
    completedRef.current = false
  }, [seconds])

  const isLow = remaining < 10

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Clock size={16} className={cn(isLow && 'text-danger animate-pulse', 'transition-colors')} />
      <span className={cn(
        'tabular-nums font-mono font-semibold',
        isLow ? 'text-danger' : 'text-text-primary'
      )}>
        {formatTime(remaining)}
      </span>
      {initial > 0 && (
        <ProgressBar
          className="w-20"
          value={remaining}
          max={initial}
          color={isLow ? 'danger' : 'accent'}
        />
      )}
    </div>
  )
}
