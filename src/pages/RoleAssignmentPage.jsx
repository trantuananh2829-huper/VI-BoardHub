import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getGame } from '../constants/games'
import { createWerewolfGame } from '../games/werewolf/engine'
import { createSpyfallGame } from '../games/spyfall/engine'
import { createMafiaGame } from '../games/mafia/engine'
import { createTwoRoomsGame } from '../games/tworooms/engine'
import { createChameleonGame } from '../games/chameleon/engine'
import useGameStore from '../store/gameStore'
import useLobbyStore from '../store/lobbyStore'
import PassDeviceCover from '../components/layout/PassDeviceCover'
import RoomAssignmentReveal from '../games/tworooms/components/RoomAssignmentReveal'
import { Eye, Moon, EyeOff, Shield, User, Brain, Bomb } from 'lucide-react'
import { WEREWOLF_ROLES } from '../games/werewolf/config'

const roleIcons = {
  werewolf: Moon,
  seer: Eye,
  bodyguard: Shield,
  villager: User,
  mafia: Moon,
  spy: Brain,
  citizen: User,
  president: Shield,
  bomber: Bomb,
  blue_agent: User,
  red_agent: User,
}

const roleColors = {
  werewolf: '#EF4444',
  seer: '#A855F7',
  bodyguard: '#3B82F6',
  villager: '#22C55E',
  mafia: '#F59E0B',
  spy: '#A855F7',
  citizen: '#22C55E',
  president: '#3B82F6',
  bomber: '#EF4444',
  blue_agent: '#3B82F6',
  red_agent: '#EF4444',
}

export default function RoleAssignmentPage() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = getGame(gameId)
  const { players } = useLobbyStore()
  const startGame = useGameStore(s => s.startGame)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [assignedPlayers, setAssignedPlayers] = useState([])
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!game || players.length === 0) {
      navigate(`/lobby/${gameId}`)
      return
    }

    let gameState
    switch (gameId) {
      case 'werewolf':
        gameState = createWerewolfGame(players)
        break
      case 'spyfall':
        gameState = createSpyfallGame(players)
        break
      case 'mafia':
        gameState = createMafiaGame(players)
        break
      case 'tworooms':
        gameState = createTwoRoomsGame(players)
        break
      case 'chameleon':
        gameState = createChameleonGame(players)
        break
      default:
        navigate('/')
        return
    }

    setAssignedPlayers(gameState.players)
    startGame(gameId, gameState.players)
    if (gameId === 'chameleon') {
      useGameStore.getState().setSecretWord(gameState.secretWord)
    }
  }, [game, gameId, players, navigate, startGame])

  const currentPlayer = assignedPlayers[currentIndex]
  const nextPlayer = assignedPlayers[currentIndex + 1]
  const isLast = currentIndex >= assignedPlayers.length - 1

  const handleRoleViewed = useCallback(() => {
    if (isLast) {
      // All roles viewed, start the game
      navigate(`/game/${gameId}`)
    } else {
      setCurrentIndex(prev => prev + 1)
    }
  }, [isLast, navigate, gameId])

  if (!game || !currentPlayer) return null

  // Two Rooms has its own custom reveal component
  if (gameId === 'tworooms') {
    return (
      <div className="min-h-screen bg-bg-primary">
        <RoomAssignmentReveal
          player={currentPlayer}
          roomPlayers={assignedPlayers}
          nextPlayerName={nextPlayer?.name}
          onComplete={handleRoleViewed}
          allDone={isLast}
        />
      </div>
    )
  }

  const roleInfo = WEREWOLF_ROLES[currentPlayer.role]
  const roleName = (currentPlayer.role === 'spy')
    ? '🕵️ Gián Điệp'
    : (currentPlayer.role === 'citizen')
      ? '👤 Người Chơi'
      : (currentPlayer.role === 'chameleon')
        ? '🦎 Tắc Kè Hoa'
        : (currentPlayer.role === 'player')
          ? '👤 Người Chơi'
          : (roleInfo?.name || currentPlayer.role)
  const roleColor = roleColors[currentPlayer.role] || '#6366F1'
  const RoleIcon = roleIcons[currentPlayer.role] || User

  // Build role-specific description for each game
  let roleDescription = ''
  if (gameId === 'spyfall') {
    if (currentPlayer.role === 'spy') {
      roleDescription = 'Bạn là GIÁN ĐIỆP! 🕵️\n\nBạn KHÔNG biết địa điểm bí mật. Hãy lắng nghe câu hỏi và câu trả lời của mọi người để đoán ra địa điểm! Nếu đoán đúng, bạn thắng!'
    } else if (currentPlayer.location) {
      const loc = currentPlayer.location
      roleDescription = `📍 Địa điểm bí mật: ${loc.name}\n\nTừ khóa gợi ý: ${loc.relatedWords.slice(0, 5).join(', ')}\n\nTrả lời câu hỏi một cách khéo léo để không lộ thông tin cho Gián Điệp!`
    }
  } else if (gameId === 'werewolf') {
    if (roleInfo) {
      roleDescription = roleInfo.description
    }
  } else if (gameId === 'mafia') {
    if (currentPlayer.role === 'mafia') {
      roleDescription = 'Bạn là Mafia! 🔫\n\nBan đêm, hãy chọn một người để giết. Ban ngày, giả vờ như dân thường để không bị phát hiện!'
    } else {
      roleDescription = 'Bạn là Dân Thường. 👤\n\nBan ngày, hãy thảo luận và bỏ phiếu để tìm ra Mafia!'
    }
  } else if (gameId === 'chameleon') {
    if (currentPlayer.isChameleon) {
      roleDescription = 'Bạn là TẮC KÈ HOA! 🦎\n\nBạn KHÔNG biết từ bí mật. Hãy lắng nghe gợi ý của mọi người và cố gắng hòa nhập! Nếu bị phát hiện, bạn vẫn có cơ hội đoán từ để thoát!'
    } else {
      roleDescription = `📍 Từ bí mật: ${currentPlayer.secretWord?.text || ''}\n\nDanh mục: ${currentPlayer.secretWord?.category || ''}\n\nHãy đưa ra 1 từ gợi ý liên quan đến từ này khi đến lượt bạn! Gợi ý khéo léo để không lộ thông tin cho Tắc Kè Hoa!`
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <PassDeviceCover
        currentPlayer={currentPlayer.name}
        nextPlayer={nextPlayer?.name}
        onComplete={handleRoleViewed}
        role={roleName}
        roleColor={roleColor}
        roleIcon={RoleIcon}
        roleDescription={roleDescription}
        allDone={isLast}
      />
    </div>
  )
}
