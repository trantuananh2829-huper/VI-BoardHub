import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'

export default function Header({ title, showBack = true, showSettings = false, backTo, onBack }) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else if (backTo) {
      navigate(backTo)
    } else {
      navigate(-1)
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between mb-6"
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={handleBack}
            className="p-2 -ml-2 rounded-full hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <h1 className={cn(
          'text-xl font-bold text-text-primary',
          !showBack && 'text-2xl'
        )}>
          {title}
        </h1>
      </div>
      {showSettings && (
        <button
          onClick={() => navigate('/settings')}
          className="p-2 rounded-full hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors"
        >
          <Settings size={20} />
        </button>
      )}
    </motion.header>
  )
}
