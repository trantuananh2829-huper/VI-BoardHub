import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../../../components/ui/Button'
import { Search } from 'lucide-react'

export default function FinalGuessGrid({
  chameleon,
  secretWord,
  wordBank,
  onGuess,
}) {
  const [selected, setSelected] = useState(null)

  // Show words from the same category first, then others
  const categoryWords = wordBank.filter(w => {
    // We don't have category info in the flat list, so we just show all words
    return true
  })

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary px-4 py-6">
      <div className="flex-1 flex flex-col max-w-lg mx-auto w-full">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center">
            <Search size={32} className="text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-text-primary">🦎 Bạn là Tắc Kè Hoa!</h2>
          <p className="text-text-secondary text-sm mt-2">
            Mọi người đã tìm ra bạn! Hãy đoán từ bí mật:
          </p>
          <p className="text-xs text-text-muted mt-1">
            Danh mục: <span className="font-semibold text-accent">{secretWord.category}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {wordBank.map((word, i) => (
            <motion.button
              key={word}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(selected === word ? null : word)}
              className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 border ${
                selected === word
                  ? 'border-purple-500 bg-purple-500/20 text-purple-400 ring-1 ring-purple-500/30'
                  : 'border-border-subtle bg-bg-secondary text-text-primary hover:border-accent hover:bg-accent/5'
              }`}
            >
              {word}
            </motion.button>
          ))}
        </div>

        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-text-muted text-sm mb-3">
              Bạn chọn: <span className="font-semibold text-purple-400">"{selected}"</span>
            </p>
            <Button
              fullWidth
              size="lg"
              onClick={() => onGuess(selected)}
            >
              🎯 Đoán!
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
