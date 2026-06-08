import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Users, Play, Minus, ArrowRight } from 'lucide-react'
import { getGame } from '../constants/games'
import AnimatedPage from '../components/layout/AnimatedPage'
import Header from '../components/layout/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import useLobbyStore from '../store/lobbyStore'
import { cn } from '../utils/classNames'
import { generateId } from '../utils/shuffle'

export default function LobbyPage() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = getGame(gameId)
  const { players, addPlayer, removePlayer, updatePlayerName, setPlayerCount } = useLobbyStore()

  const [newPlayerName, setNewPlayerName] = useState('')
  const [nameError, setNameError] = useState('')

  useEffect(() => {
    if (!game) {
      navigate('/')
    }
  }, [game, navigate])

  if (!game) return null

  const canStart = players.length >= game.minPlayers && players.length <= game.maxPlayers
  const remaining = game.maxPlayers - players.length

  const handleAddPlayer = () => {
    const name = newPlayerName.trim()
    if (!name) {
      setNameError('Vui lòng nhập tên')
      return
    }
    if (players.length >= game.maxPlayers) {
      setNameError(`Tối đa ${game.maxPlayers} người chơi`)
      return
    }
    if (players.some(p => p.name === name)) {
      setNameError('Tên đã tồn tại')
      return
    }
    addPlayer(name)
    setNewPlayerName('')
    setNameError('')
  }

  const handleStart = () => {
    if (!canStart) return
    navigate(`/roles/${gameId}`)
  }

  const IconComponent = game.iconComponent

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary px-4 py-6">
        <div className="max-w-lg mx-auto">
          <Header
            title="Tạo Phòng"
            showBack
            showSettings
            backTo="/"
          />

          {/* Game Info */}
          <Card className="mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${game.color}20` }}
              >
                <IconComponent size={22} style={{ color: game.color }} />
              </div>
              <div>
                <h2 className="font-semibold text-text-primary">{game.name}</h2>
                <p className="text-xs text-text-muted">
                  {game.minPlayers}-{game.maxPlayers} người chơi
                </p>
              </div>
            </div>
          </Card>

          {/* Add Player */}
          <Card hover={false} className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary flex items-center gap-2">
                <Users size={16} />
                Người chơi
              </h3>
              <span className="text-xs text-text-muted">
                {players.length}/{game.maxPlayers}
              </span>
            </div>

            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Nhập tên người chơi..."
                value={newPlayerName}
                onChange={(e) => {
                  setNewPlayerName(e.target.value)
                  setNameError('')
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddPlayer()
                }}
                error={nameError}
                className="flex-1"
              />
              <Button
                variant="secondary"
                size="md"
                onClick={handleAddPlayer}
                disabled={players.length >= game.maxPlayers}
                rounded={false}
                className="rounded-xl"
              >
                <Plus size={18} />
              </Button>
            </div>

            {/* Player List */}
            <AnimatePresence>
              {players.length === 0 ? (
                <div className="text-center py-6 text-text-muted text-sm">
                  <p>Chưa có người chơi</p>
                  <p className="mt-1 text-xs">Nhập tên và thêm vào danh sách</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {players.map((player, i) => (
                    <motion.div
                      key={player.id}
                      initial={{ opacity: 0, x: -20, height: 0 }}
                      animate={{ opacity: 1, x: 0, height: 'auto' }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-bg-tertiary"
                    >
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: player.avatarColor + '30', color: player.avatarColor }}>
                        {player.name[0].toUpperCase()}
                      </div>
                      <span className="flex-1 font-medium text-text-primary">{player.name}</span>
                      <button
                        onClick={() => removePlayer(player.id)}
                        className="p-1.5 rounded-full hover:bg-danger/20 text-text-muted hover:text-danger transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </Card>

          {/* Start Button */}
          <div className="space-y-3">
            <Button
              size="xl"
              fullWidth
              disabled={!canStart}
              onClick={handleStart}
            >
              {canStart ? (
                <>
                  <Play size={20} /> Bắt đầu game
                </>
              ) : (
                <>
                  Cần thêm {remaining} người chơi nữa
                </>
              )}
            </Button>

            {!canStart && players.length > 0 && players.length < game.minPlayers && (
              <p className="text-center text-sm text-warning">
                Cần ít nhất {game.minPlayers} người chơi để bắt đầu
              </p>
            )}

            <Button
              variant="ghost"
              fullWidth
              size="sm"
              onClick={() => navigate(`/how-to-play/${gameId}`)}
            >
              <ArrowRight size={14} /> Xem luật chơi
            </Button>
          </div>
        </div>
      </div>
    </AnimatedPage>
  )
}
