import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'

export default function Card({ className, children, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, borderColor: '#3F3F46' } : {}}
      transition={{ duration: 0.15 }}
      className={cn(
        'bg-bg-secondary border border-border-subtle rounded-2xl p-6',
        'transition-colors duration-200',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
