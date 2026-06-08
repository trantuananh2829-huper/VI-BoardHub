import { cn } from '../../utils/classNames'

const sizeMap = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
}

export default function Avatar({ className, name, size = 'md', isAlive = true }) {
  const initial = (name || '?')[0].toUpperCase()
  const hue = name ? name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 137.5 % 360 : 0

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-bold border-2 border-border-subtle',
        'transition-all duration-200',
        sizeMap[size],
        !isAlive && 'opacity-40 grayscale',
        className
      )}
      style={{ background: `linear-gradient(135deg, hsl(${hue}, 70%, 30%), hsl(${(hue + 60) % 360}, 70%, 40%))` }}
    >
      {initial}
    </div>
  )
}
