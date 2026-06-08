import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GAMES } from '../constants/games'
import AnimatedPage from '../components/layout/AnimatedPage'
import { Settings, Users } from 'lucide-react'
import { cn } from '../utils/classNames'

export default function HomePage() {
  const navigate = useNavigate()
  const [hoveredGame, setHoveredGame] = useState(null)

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary relative px-4 py-6">
        {/* Background image */}
        <div className="fixed inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/covers/background.jpeg)',
              filter: 'brightness(0.4) blur(2px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-bg-primary/40 to-bg-primary/80" />
        </div>
        <div className="relative z-10 max-w-lg mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl font-extrabold text-text-primary tracking-tight">
                BoardHub
              </h1>
              <p className="text-text-muted text-sm mt-1">
                Party games cho bạn bè & gia đình
              </p>
            </div>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 rounded-full hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors"
            >
              <Settings size={22} />
            </button>
          </motion.div>

          {/* Game Grid */}
          <div className="space-y-4">
            {GAMES.map((game, i) => {
              const Icon = game.iconComponent
              const isHovered = hoveredGame === game.id

              return (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                <motion.button
                  animate={{
                    ...(isHovered ? {
                      x: [0, -2, 2, -1, 1, 0],
                      scale: 1.02,
                    } : {
                      x: 0,
                      scale: 1,
                    }),
                  }}
                  transition={{
                    x: isHovered ? { duration: 0.4, ease: 'easeInOut' } : { duration: 0.2 },
                    scale: { duration: 0.2 },
                  }}
                  onMouseEnter={() => setHoveredGame(game.id)}
                  onMouseLeave={() => setHoveredGame(null)}
                  onClick={() => navigate(`/lobby/${game.id}`)}
                  className={cn(
                    'w-full text-left relative overflow-hidden rounded-2xl p-6 border min-h-[160px]',
                    'border-border-subtle',
                    isHovered ? 'border-accent/40' : '',
                    'bg-gradient-to-br',
                    game.bgGradient || 'from-bg-secondary to-bg-secondary'
                  )}
                  style={game.coverImage ? {
                    backgroundImage: `linear-gradient(to bottom, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.85) 100%), url(${game.coverImage})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center',
                  } : {}}
                >
                  {/* Growl rings */}
                  {isHovered && (
                    <>
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.2 }}
                        animate={{ scale: 1.2, opacity: 0 }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, ${game.color}, transparent 70%)`,
                        }}
                      />
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.15 }}
                        animate={{ scale: 1.3, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.15 }}
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, ${game.color}, transparent 70%)`,
                        }}
                      />
                    </>
                  )}

                  <motion.div
                    className="relative z-10 flex items-start gap-4"
                    animate={isHovered ? { y: [0, -1, 1, -1, 1, 0] } : { y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                  >
                    {/* Icon */}
                    <motion.div
                      animate={isHovered ? { rotate: [0, -5, 5, -3, 3, 0] } : { rotate: 0 }}
                      transition={{ duration: 0.5, ease: 'easeInOut' }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${game.color}20` }}
                    >
                      <Icon size={28} style={{ color: game.color }} />
                    </motion.div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <motion.div
                        animate={isHovered ? { x: [0, -1, 1, 0] } : { x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center gap-2 mb-1"
                      >
                        <h3 className="text-lg font-bold text-text-primary">{game.name}</h3>
                        {game.popular && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                            Phổ biến
                          </span>
                        )}
                      </motion.div>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {game.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="flex items-center gap-1 text-xs text-text-muted">
                          <Users size={12} />
                          {game.minPlayers}-{game.maxPlayers} người
                        </span>
                        {game.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Growling arrow */}
                    <motion.div
                      animate={isHovered ? {
                        x: [0, 3, 0, 3, 0],
                        scale: [1, 1.2, 1, 1.2, 1],
                      } : { x: 0, scale: 1 }}
                      transition={{ duration: 0.5, ease: 'easeInOut' }}
                      className="mt-1"
                      style={{ color: isHovered ? game.color : undefined }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </motion.button>
                </motion.div>
              )
            })}
          </div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-8 text-text-muted text-xs"
          >
            Chọn game và bắt đầu chơi cùng bạn bè!
          </motion.p>
        </div>
      </div>
    </AnimatedPage>
  )
}
