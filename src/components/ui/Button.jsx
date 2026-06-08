import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'
import { useSound } from '../../hooks/useSound'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-hover shadow-lg shadow-accent/25',
  secondary: 'bg-transparent border border-border-active text-text-primary hover:bg-bg-tertiary',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary',
  danger: 'bg-danger text-white hover:bg-red-600',
  success: 'bg-success text-white hover:bg-green-600',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-8 py-4 text-lg',
}

const Button = forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  children,
  disabled,
  loading,
  fullWidth,
  rounded,
  ...props
}, ref) => {
  const { playClick } = useSound()
  const { onClick: externalOnClick, ...rest } = props

  const handleClick = (e) => {
    if (!disabled && !loading) playClick()
    externalOnClick?.(e)
  }

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200',
        'focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-bg-primary',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        rounded !== false && 'rounded-full',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      onClick={handleClick}
      {...rest}
    >
      {loading ? (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : Icon ? (
        <Icon size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18} />
      ) : null}
      {children}
    </motion.button>
  )
})

Button.displayName = 'Button'
export default Button
