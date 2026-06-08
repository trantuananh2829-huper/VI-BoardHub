import { cn } from '../../utils/classNames'

export default function ProgressBar({ className, value, max = 100, color = 'accent' }) {
  const pct = Math.min((value / max) * 100, 100)
  const isLow = pct < 20

  return (
    <div className={cn('w-full h-2 bg-bg-tertiary rounded-full overflow-hidden', className)}>
      <div
        className={cn(
          'h-full rounded-full transition-all duration-500 ease-linear',
          color === 'accent' && 'bg-accent',
          color === 'danger' && 'bg-danger',
          color === 'success' && 'bg-success',
          color === 'warning' && 'bg-warning',
          isLow && 'animate-pulse'
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
