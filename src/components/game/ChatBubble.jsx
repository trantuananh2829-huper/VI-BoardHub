import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'
import Avatar from '../ui/Avatar'

export default function ChatBubble({ message, isOwn, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex gap-2 items-start', isOwn ? 'flex-row-reverse' : '', className)}
    >
      <Avatar name={message.playerName} size="sm" />
      <div
        className={cn(
          'max-w-[80%] px-3 py-2 rounded-2xl text-sm',
          isOwn
            ? 'bg-accent text-white rounded-tr-md'
            : 'bg-bg-tertiary text-text-primary rounded-tl-md'
        )}
      >
        <p className="font-medium text-xs opacity-70 mb-0.5">{message.playerName}</p>
        <p>{message.text}</p>
      </div>
    </motion.div>
  )
}
