import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getGame } from '../constants/games'
import { GAME_RULES } from '../data/game-rules'
import AnimatedPage from '../components/layout/AnimatedPage'
import Header from '../components/layout/Header'
import Button from '../components/ui/Button'
import { ArrowLeft, Play } from 'lucide-react'

export default function HowToPlayPage() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = getGame(gameId)
  const rules = GAME_RULES[gameId]

  if (!game || !rules) {
    navigate('/')
    return null
  }

  const IconComponent = game.iconComponent

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary px-4 py-6">
        <div className="max-w-lg mx-auto">
          <Header title="Luật Chơi" showBack backTo={`/lobby/${gameId}`} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${game.color}20` }}>
                <IconComponent size={24} style={{ color: game.color }} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">{rules.title}</h1>
                <p className="text-sm text-text-muted">{rules.description}</p>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-4">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-2">Tổng quan</h2>
              <p className="text-text-primary leading-relaxed">{rules.overview}</p>
            </div>

            {/* Setup */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-4">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Chuẩn bị</h2>
              <ol className="space-y-2">
                {rules.setup.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text-primary">
                    <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Roles */}
            {rules.roles && (
              <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-4">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Vai trò</h2>
                <div className="space-y-3">
                  {rules.roles.map((role, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-lg">{role.name.split(' ')[0]}</span>
                      <div>
                        <p className="font-medium text-text-primary text-sm">{role.name}</p>
                        <p className="text-xs text-text-muted mt-0.5">{role.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Phases */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-4">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Các giai đoạn</h2>
              <div className="space-y-2">
                {rules.phases.map((phase, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span className="text-text-primary">{phase}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Win Conditions */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-4">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Điều kiện thắng</h2>
              <div className="space-y-2">
                {rules.winConditions.map((cond, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5">🏆</span>
                    <span className="text-text-primary">{cond}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            {rules.tips && (
              <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 mb-6">
                <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Mẹo chơi</h2>
                <div className="space-y-2">
                  {rules.tips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-warning mt-0.5">💡</span>
                      <span className="text-text-primary">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Play Button */}
            <Button
              size="xl"
              fullWidth
              onClick={() => navigate(`/lobby/${gameId}`)}
            >
              <Play size={20} /> Quay lại tạo phòng
            </Button>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  )
}
