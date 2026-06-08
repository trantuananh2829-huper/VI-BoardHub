import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'

export default function ActionButton({
  icon: Icon,
  label,
  description,
  color = '#6366F1',
  onClick,
  disabled,
  selected,
  className,
}) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200',
        'border-border-subtle hover:border-accent',
        selected ? 'bg-accent/10 border-accent ring-1 ring-accent/30' : '',
        disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
      style={selected ? { borderColor: color } : {}}
    >
      {Icon && (
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon size={24} style={{ color }} />
        </div>
      )}
      <div className="text-left flex-1">
        <p className="font-semibold text-text-primary">{label}</p>
        {description && (
          <p className="text-xs text-text-muted mt-0.5">{description}</p>
        )}
      </div>
    </motion.button>
  )
}
