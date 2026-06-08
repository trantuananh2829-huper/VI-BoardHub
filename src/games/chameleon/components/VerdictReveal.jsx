import { motion } from 'framer-motion'
import Button from '../../../components/ui/Button'
import { Check, X, Search } from 'lucide-react'

export default function VerdictReveal({
  accusedPlayer,
  isChameleon,
  voteTally,
  secretWord,
  onContinue,
}) {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary px-4 py-6">
      <div className="flex-1 flex flex-col max-w-lg mx-auto w-full items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 12 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: isChameleon ? '#22C55E20' : '#EF444420',
            }}
          >
            {isChameleon ? (
              <Search size={48} className="text-success" />
            ) : (
              <X size={48} className="text-danger" />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-2xl font-extrabold mb-2" style={{
              color: isChameleon ? '#22C55E' : '#EF4444'
            }}>
              {isChameleon ? `🦎 ${accusedPlayer.name} là Tắc Kè Hoa!` : `❌ ${accusedPlayer.name} không phải!`}
            </h1>

            {!isChameleon && (
              <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle mb-4">
                <p className="text-text-secondary text-sm">
                  Tắc Kè Hoa thực sự vẫn còn trong nhóm và chiến thắng!
                </p>
              </div>
            )}

            {isChameleon && (
              <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle mb-4">
                <p className="text-text-primary font-semibold mb-1">🤔 Cơ hội cuối!</p>
                <p className="text-text-secondary text-sm">
                  Tắc Kè Hoa có một cơ hội để đoán từ bí mật (danh mục: <strong>{secretWord.category}</strong>)
                </p>
              </div>
            )}

            {/* Vote tally */}
            <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle mb-4 text-left">
              <p className="text-xs text-text-muted mb-2 font-semibold uppercase tracking-wider">
                📊 Kết quả bỏ phiếu
              </p>
              <div className="space-y-1">
                {Object.entries(voteTally).map(([playerId, count]) => {
                  return (
                    <div key={playerId} className="flex items-center justify-between text-sm">
                      <span className="text-text-primary">{playerId === accusedPlayer.id ? '🦎 ' : ''}???</span>
                      <span className="text-text-muted">{count} phiếu</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              fullWidth
              size="lg"
              onClick={onContinue}
            >
              {isChameleon ? '🤔 Đoán từ bí mật' : '👥 Xem kết quả'}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
