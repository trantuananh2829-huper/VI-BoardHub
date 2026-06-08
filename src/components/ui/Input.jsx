import { forwardRef } from 'react'
import { cn } from '../../utils/classNames'

const Input = forwardRef(({ className, icon: Icon, error, ...props }, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
      )}
      <input
        ref={ref}
        className={cn(
          'w-full bg-bg-tertiary border border-border-subtle rounded-xl px-4 py-3',
          'text-text-primary placeholder:text-text-muted',
          'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
          'transition-all duration-200',
          Icon && 'pl-11',
          error && 'border-danger focus:border-danger focus:ring-danger/30',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
