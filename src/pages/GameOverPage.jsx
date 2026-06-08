import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getGame } from '../constants/games'
import useGameStore from '../store/gameStore'
import AnimatedPage from '../components/layout/AnimatedPage'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import GameLog from '../components/game/GameLog'
import { useSound } from '../hooks/useSound'
import { Home, RotateCcw, Trophy, Moon, Users, Swords, Brain, Shield } from 'lucide-react'

const winMessages = {
  werewolf: {
    werewolf: { title: '🐺 Ma Sói Chiến Thắng!', desc: 'Sói đã tiêu diệt hết dân làng và thống trị ngôi làng!', color: '#EF4444' },
    villager: { title: '👥 Dân Làng Chiến Thắng!', desc: 'Dân làng đã tìm ra và tiêu diệt hết Sói!', color: '#22C55E' },
  },
  mafia: {
    mafia: { title: '🔫 Mafia Chiến Thắng!', desc: 'Mafia đã tiêu diệt hết dân làng!', color: '#F59E0B' },
    citizen: { title: '👥 Dân Làng Chiến Thắng!', desc: 'Dân làng đã tìm ra và tiêu diệt hết Mafia!', color: '#22C55E' },
  },
  spyfall: {
    spy: { title: '🕵️ Gián Điệp Chiến Thắng!', desc: 'Gián điệp đã đoán đúng địa điểm và trốn thoát!', color: '#A855F7' },
    citizen: { title: '👥 Người Chơi Chiến Thắng!', desc: 'Đã tìm ra gián điệp trước khi quá muộn!', color: '#22C55E' },
  },
  tworooms: {
    blue: { title: '🔵 Phe Xanh Chiến Thắng!', desc: 'Tổng Thống ở khác phòng với Bomber! Phe Xanh bảo vệ thành công!', color: '#3B82F6' },
    red: { title: '🔴 Phe Đỏ Chiến Thắng!', desc: 'Bomber ở cùng phòng với Tổng Thống! KABOOM! 💥', color: '#EF4444' },
  },
  chameleon: {
    chameleon: { title: '🦎 Tắc Kè Hoa Chiến Thắng!', desc: 'Tắc Kè Hoa đã thoát thành công! Không ai phát hiện ra!', color: '#A855F7' },
    players: { title: '👥 Mọi Người Chiến Thắng!', desc: 'Đã tìm ra Tắc Kè Hoa trước khi quá muộn!', color: '#22C55E' },
  },
}

export default function GameOverPage() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = getGame(gameId)
  const { players, winner, log, currentGame, resetGame } = useGameStore()
  const { playGameOver } = useSound()

  useEffect(() => {
    if (winner) {
      playGameOver()
    }
  }, [winner, playGameOver])

  if (!game || !winner) {
    return (
      <AnimatedPage>
        <div className="min-h-screen bg-bg-primary px-4 py-6 flex items-center justify-center">
          <div className="text-center">
            <p className="text-text-muted mb-4">Không có dữ liệu game</p>
            <Button onClick={() => navigate('/')}>
              <Home size={18} /> Về trang chủ
            </Button>
          </div>
        </div>
      </AnimatedPage>
    )
  }

  const msg = winMessages[gameId]?.[winner] || {
    title: '🏆 Kết thúc!',
    desc: 'Game đã kết thúc!',
    color: '#6366F1',
  }

  const sortedPlayers = [...players].sort((a, b) => {
    if (a.team === winner && b.team !== winner) return -1
    if (a.team !== winner && b.team === winner) return 1
    return 0
  })

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary px-4 py-6 flex items-center justify-center">
        <div className="max-w-sm w-full">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="text-center mb-6"
          >
            <div
              className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: `${msg.color}20` }}
            >
              <Trophy size={48} style={{ color: msg.color }} />
            </div>
            <h1 className="text-2xl font-extrabold mb-1" style={{ color: msg.color }}>
              {msg.title}
            </h1>
            <p className="text-sm text-text-secondary px-4">{msg.desc}</p>
          </motion.div>

          {/* Players */}
          <Card hover={false} className="mb-4">
            <h3 className="font-semibold text-text-primary text-sm mb-3">Danh sách người chơi</h3>
            <div className="space-y-2">
              {sortedPlayers.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`flex items-center gap-3 p-2.5 rounded-xl ${
                    p.team === winner ? 'bg-success/10' : 'bg-bg-tertiary/50'
                  }`}
                >
                  <Avatar name={p.name} size="sm" isAlive={p.isAlive} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {p.name}
                      {p.team === winner && ' 👑'}
                    </p>
                    <p className="text-xs text-text-muted">
                      {p.role === 'werewolf' ? '🐺 Ma Sói' :
                       p.role === 'seer' ? '🔮 Tiên Tri' :
                       p.role === 'bodyguard' ? '🛡️ Bảo Vệ' :
                       p.role === 'villager' ? '👤 Dân Thường' :
                       p.role === 'mafia' ? '🔫 Mafia' :
                       p.role === 'spy' ? '🕵️ Gián Điệp' :
                       p.role === 'citizen' ? '👤 Dân Thường' :
                       p.role === 'president' ? `🏛️ Tổng Thống (Phòng ${p.room === 'A' ? 'A' : 'B'})` :
                       p.role === 'bomber' ? `💣 Kẻ Đánh Bom (Phòng ${p.room === 'A' ? 'A' : 'B'})` :
                       p.role === 'blue_agent' ? `🔵 Đặc Vụ Xanh (Phòng ${p.room === 'A' ? 'A' : 'B'})` :
                       p.role === 'red_agent' ? `🔴 Đặc Vụ Đỏ (Phòng ${p.room === 'A' ? 'A' : 'B'})` :
                       p.role === 'chameleon' ? '🦎 Tắc Kè Hoa' :
                       p.role === 'player' ? '👤 Người Chơi' : p.role}
                    </p>
                    {gameId === 'chameleon' && p.clue && (
                      <p className="text-xs text-purple-400/70 mt-0.5">
                        Gợi ý: "{p.clue}"
                      </p>
                    )}
                    {gameId === 'chameleon' && p.isChameleon && (
                      <p className="text-xs text-purple-400/70 mt-0.5">
                        🦎 Tắc Kè Hoa
                      </p>
                    )}
                  </div>
                  {p.team === winner && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success font-medium">
                      Thắng
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Game Log */}
          <Card hover={false} className="mb-6">
            <h3 className="font-semibold text-text-primary text-sm mb-2">📜 Diễn biến</h3>
            <GameLog log={log.slice(-6)} />
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button
              size="xl"
              fullWidth
              onClick={() => {
                resetGame()
                navigate(`/lobby/${gameId}`)
              }}
            >
              <RotateCcw size={20} /> Chơi lại
            </Button>
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                resetGame()
                navigate('/')
              }}
            >
              <Home size={18} /> Về trang chủ
            </Button>
          </div>
        </div>
      </div>
    </AnimatedPage>
  )
}
