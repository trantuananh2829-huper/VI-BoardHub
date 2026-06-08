import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getGame } from '../constants/games'
import useGameStore from '../store/gameStore'
import AnimatedPage from '../components/layout/AnimatedPage'
import PhaseIndicator from '../components/game/PhaseIndicator'
import PlayerList from '../components/game/PlayerList'
import VotePanel from '../components/game/VotePanel'
import GameLog from '../components/game/GameLog'
import Timer from '../components/ui/Timer'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import { cn } from '../utils/classNames'
import { SPYFALL_LOCATIONS } from '../data/spyfall-words'
import { WEREWOLF_CONFIG } from '../games/werewolf/config'
import { MAFIA_CONFIG } from '../games/mafia/config'
import { TWOROOMS_CONFIG } from '../games/tworooms/config'
import {
  processWerewolfNightAction,
  resolveWerewolfNight,
  resolveWerewolfVoting,
  checkWerewolfWin,
} from '../games/werewolf/engine'
import {
  checkSpyfallGuess,
  checkSpyfallAccusation,
} from '../games/spyfall/engine'
import {
  resolveMafiaNight,
  resolveMafiaVoting,
  checkMafiaWin,
} from '../games/mafia/engine'
import {
  castLeaderVote,
  resolveLeaderElection,
  selectHostage,
  advanceRound,
  checkTwoRoomsWin,
} from '../games/tworooms/engine'
import {
  recordClue,
  recordVote,
  resolveVerdict,
  checkFinalGuess,
} from '../games/chameleon/engine'
import { getAllWordsFlat } from '../games/chameleon/config'
import RoomView from '../games/tworooms/components/RoomView'
import LeaderElection from '../games/tworooms/components/LeaderElection'
import HostageSelection from '../games/tworooms/components/HostageSelection'
import ClueInput from '../games/chameleon/components/ClueInput'
import ChameleonVoting from '../games/chameleon/components/ChameleonVoting'
import FinalGuessGrid from '../games/chameleon/components/FinalGuessGrid'
import VerdictReveal from '../games/chameleon/components/VerdictReveal'
import { Eye, Shield, Moon, Search, Hand, Check, X, Skull, MessageCircle, Users } from 'lucide-react'

export default function GamePage() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = getGame(gameId)
  const store = useGameStore()

  const [currentAction, setCurrentAction] = useState(null)
  const [selectedTarget, setSelectedTarget] = useState(null)
  const [hasActed, setHasActed] = useState(false)
  const [showLog, setShowLog] = useState(false)
  const [spyfallGuess, setSpyfallGuess] = useState(null)
  // Two Rooms specific state
  const [currentRoomTab, setCurrentRoomTab] = useState('A')
  const [currentVoterId, setCurrentVoterId] = useState(null)
  const [votedInElection, setVotedInElection] = useState(false)
  const [electionRoom, setElectionRoom] = useState('A')

  // Chameleon specific state
  const [clues, setClues] = useState([])
  const [clueIndex, setClueIndex] = useState(0)
  const [clueDone, setClueDone] = useState(false)
  const [voterIndex, setVoterIndex] = useState(0)
  const [voteDone, setVoteDone] = useState(false)
  const [chameleonVotes, setChameleonVotes] = useState({})
  const [runoffMode, setRunoffMode] = useState(false)
  const [runoffPlayers, setRunoffPlayers] = useState([])
  const [verdictAccusedId, setVerdictAccusedId] = useState(null)
  const [verdictIsChameleon, setVerdictIsChameleon] = useState(false)

  const { players, phase, round, log, winner, isActive, votes, nightActions, rooms } = store

  useEffect(() => {
    if (!game || !store.isActive) {
      navigate('/')
      return
    }
    if (!phase) {
      const initialPhase = gameId === 'tworooms' ? 'room_assignment'
        : gameId === 'chameleon' ? 'role_assignment'
        : 'night_intro'
      store.setPhase(initialPhase)
    }
  }, [game, store.isActive, phase])

  useEffect(() => {
    if (winner) {
      setTimeout(() => navigate(`/game-over/${gameId}`), 2000)
    }
  }, [winner, navigate, gameId])

  // Auto-advance some phases
  useEffect(() => {
    if (!phase || !isActive) return

    if (phase === 'night_intro') {
      const timer = setTimeout(() => {
        store.addLog('🌙 Sói đã nhận diện nhau. Bắt đầu hành động đêm!', 'system')
        const nextPhases = {
          werewolf: 'night_seer',
          mafia: 'night_mafia',
        }
        store.setPhase(nextPhases[gameId] || 'night_seer')
        setHasActed(false)
      }, 3000)
      return () => clearTimeout(timer)
    }

    // Two Rooms: room_assignment auto-advances to discussion
    if (phase === 'room_assignment' && gameId === 'tworooms') {
      const timer = setTimeout(() => {
        store.setPhase('discussion')
        store.addLog('💬 Bắt đầu thảo luận! Các phòng hãy trao đổi thông tin.', 'system')
      }, 2000)
      return () => clearTimeout(timer)
    }

    // Chameleon: role_assignment auto-advances to clue
    if (phase === 'role_assignment' && gameId === 'chameleon') {
      const timer = setTimeout(() => {
        store.setPhase('clue')
        store.addLog('💬 Bắt đầu đưa gợi ý! Mỗi người hãy đưa ra 1 từ gợi ý.', 'system')
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [phase, isActive, gameId])

  // Two Rooms: handle when both Leader elections are done
  useEffect(() => {
    if (gameId !== 'tworooms' || phase !== 'leader_election') return
    const state = useGameStore.getState()
    const roomAComplete = state.leaderSelected?.A
    const roomBComplete = state.leaderSelected?.B
    if (roomAComplete && roomBComplete) {
      store.setPhase('hostage_selection')
      store.addLog('👑 Cả hai phòng đã có Trưởng phòng!', 'system')
    }
  }, [phase, gameId, store])

  // Two Rooms: handle when both hostage selections are done
  useEffect(() => {
    if (gameId !== 'tworooms' || phase !== 'hostage_selection') return
    const state = useGameStore.getState()
    const roomADone = state.hostageSelected?.A
    const roomBDone = state.hostageSelected?.B
    if (roomADone && roomBDone) {
      if (state.round >= TWOROOMS_CONFIG.maxRounds) {
        // Game over after round 3
        const winResult = checkTwoRoomsWin(state)
        store.setPlayers(winResult.players)
        store.setLog(winResult.log)
        store.setWinner(winResult.winner)
      } else {
        const nextState = advanceRound(state)
        store.setPlayers(nextState.players)
        store.setLog(nextState.log)
        store.nextRound()
        store.setPhase('discussion')
      }
    }
  }, [phase, gameId, store])

  const handleNightAction = useCallback((targetId) => {
    if (hasActed) return
    setSelectedTarget(targetId)
  }, [hasActed])

  const confirmNightAction = useCallback(() => {
    if (!selectedTarget || hasActed) return

    if (gameId === 'werewolf') {
      store.setNightAction(
        phase === 'night_seer' ? 'seerTarget' :
        phase === 'night_bodyguard' ? 'bodyguardTarget' :
        'werewolfTarget',
        selectedTarget
      )
      store.addLog(`🎯 Đã chọn mục tiêu`, 'info')
    } else if (gameId === 'mafia') {
      store.setNightAction('mafiaTarget', selectedTarget)
      store.addLog(`🎯 Đã chọn mục tiêu`, 'info')
    }

    setHasActed(true)
    setSelectedTarget(null)
  }, [selectedTarget, hasActed, phase, gameId, store])

  const advanceNight = useCallback(() => {
    const nightPhases = gameId === 'werewolf'
      ? ['night_seer', 'night_bodyguard', 'night_werewolf']
      : ['night_mafia']

    const currentIdx = nightPhases.indexOf(phase)
    if (currentIdx < nightPhases.length - 1) {
      store.setPhase(nightPhases[currentIdx + 1])
      setHasActed(false)
    } else {
      const currentState = useGameStore.getState()
      if (gameId === 'werewolf') {
        const nightResult = resolveWerewolfNight(currentState)
        store.setPlayers(nightResult.players)
        store.setLog(nightResult.log)
      } else if (gameId === 'mafia') {
        const nightResult = resolveMafiaNight(currentState)
        store.setPlayers(nightResult.players)
        store.setLog(nightResult.log)
      }
      store.setPhase('dawn')
      const dawnTimer = setTimeout(() => {
        store.addLog('☀️ Trời sáng! Mọi người hãy thức dậy!', 'system')
        store.setPhase('discussion')
      }, 3000)
      return () => clearTimeout(dawnTimer)
    }
  }, [phase, gameId, store])

  const handleVote = useCallback((targetId) => {
    const currentPlayer = players.find(p => p.isAlive)
    if (currentPlayer) {
      store.recordVote(currentPlayer.id, targetId)
      store.addLog(`🗳️ ${currentPlayer.name} đã bỏ phiếu`, 'vote')
    }
  }, [players, store])

  const resolveVotePhase = useCallback(() => {
    const currentState = useGameStore.getState()
    let result
    if (gameId === 'werewolf') {
      result = resolveWerewolfVoting(currentState)
    } else {
      result = resolveMafiaVoting(currentState)
    }
    store.setPlayers(result.players)
    store.setLog(result.log)
    store.resetVotes()

    const winResult = gameId === 'werewolf'
      ? checkWerewolfWin(result)
      : checkMafiaWin(result)

    if (winResult.winner) {
      store.setWinner(winResult.winner)
      store.setLog(winResult.log)
    } else {
      store.nextRound()
      store.setPhase('night_intro')
      setTimeout(() => {
        store.setPhase(gameId === 'werewolf' ? 'night_seer' : 'night_mafia')
        setHasActed(false)
      }, 2000)
    }
  }, [gameId, store])

  const handleSpyfallGuess = useCallback((locationId) => {
    const currentState = useGameStore.getState()
    const spy = currentState.players.find(p => p.role === 'spy')
    if (!spy || !spy.isAlive) return
    const location = SPYFALL_LOCATIONS.find(l => l.id === locationId)
    const result = checkSpyfallGuess(currentState, spy.id, location)
    store.setWinner(result.winner)
    store.setLog(result.log)
    store.endGame()
  }, [])

  const handleSpyfallAccusation = useCallback((accusedId) => {
    const currentState = useGameStore.getState()
    const accuser = currentState.players.find(p => p.isAlive)
    if (!accuser) return
    const result = checkSpyfallAccusation(currentState, accuser.id, accusedId)
    store.setWinner(result.winner)
    store.setLog(result.log)
    store.endGame()
  }, [])

  // Two Rooms handlers
  const handleLeaderVote = useCallback((targetId) => {
    if (!currentVoterId) return
    const currentState = useGameStore.getState()
    const result = castLeaderVote(currentState, electionRoom, currentVoterId, targetId)
    store.setPlayers(result.players)
    store.setLog(result.log)
    store.updatePlayer(currentVoterId, { leaderVote: targetId })
    setVotedInElection(true)
  }, [currentVoterId, electionRoom, store])

  const handleDoneWithElection = useCallback(() => {
    // Check if all in the current room have voted
    const currentState = useGameStore.getState()
    const roomPlayers = currentState.players.filter(p => p.room === electionRoom)
    const allVoted = roomPlayers.every(p => p.leaderVote !== null)

    if (allVoted) {
      const resolved = resolveLeaderElection(currentState, electionRoom)
      store.setPlayers(resolved.players)
      store.setLog(resolved.log)
      if (resolved.rooms) {
        store.setRooms(resolved.rooms)
      }
      if (resolved.leaderSelected) {
        store.setLeaderSelected(resolved.leaderSelected)
      }

      // Move to next room or proceed
      if (electionRoom === 'A') {
        setElectionRoom('B')
        setCurrentVoterId(null)
        setVotedInElection(false)
      }
    } else {
      setVotedInElection(false)
    }
  }, [electionRoom, store])

  const handleHostageSelection = useCallback((hostageId) => {
    const currentState = useGameStore.getState()
    const room = currentRoomTab
    const result = selectHostage(currentState, room, hostageId)
    store.setPlayers(result.players)
    store.setLog(result.log)
    store.setRooms(result.rooms)
    store.setHostageSelected(result.hostageSelected)
  }, [currentRoomTab, store])

  // Chameleon handlers
  const handleChameleonClue = useCallback((playerId, word) => {
    const currentState = useGameStore.getState()
    const result = recordClue(currentState, playerId, word)
    store.setPlayers(result.players)
    store.setLog(result.log)
    setClues(result.clues)
    setClueIndex(result.currentClueIndex)
    setClueDone(true)
  }, [store])

  const handleChameleonVote = useCallback((playerId, targetId) => {
    const currentState = useGameStore.getState()
    const result = recordVote(currentState, playerId, targetId)
    store.setPlayers(result.players)
    store.setLog(result.log)
    setChameleonVotes(result.voteTally)
    setVoterIndex(result.currentVoterIndex)
    setVoteDone(true)
  }, [store])

  const handleChameleonVerdictContinue = useCallback(() => {
    // Verdict already resolved in voting phase — stored in local state
    if (verdictIsChameleon) {
      // Chameleon caught — proceed to final guess
      store.setPhase('final_guess')
    } else {
      // Innocent caught — Chameleon wins
      store.setWinner('chameleon')
      setTimeout(() => navigate(`/game-over/${gameId}`), 500)
    }
  }, [store, verdictIsChameleon, navigate, gameId])

  const handleChameleonFinalGuess = useCallback((guessedWord) => {
    const currentState = useGameStore.getState()
    const result = checkFinalGuess(currentState, guessedWord)
    store.setPlayers(result.players)
    store.setLog(result.log)
    store.setWinner(result.winner)
    setTimeout(() => navigate(`/game-over/${gameId}`), 2000)
  }, [store, navigate, gameId])

  if (!game) return null

  const alivePlayers = players.filter(p => p.isAlive)
  const currentPlayer = alivePlayers[0]

  const getTimerForRound = () => {
    if (round === 1) return TWOROOMS_CONFIG.timers.round1
    if (round === 2) return TWOROOMS_CONFIG.timers.round2
    return TWOROOMS_CONFIG.timers.round3
  }

  const getPhaseContent = () => {
    // Two Rooms phases
    if (gameId === 'tworooms') {
      const roomAPlayers = players.filter(p => p.room === 'A')
      const roomBPlayers = players.filter(p => p.room === 'B')
      const leaderA = players.find(p => p.isLeader && p.room === 'A')
      const leaderB = players.find(p => p.isLeader && p.room === 'B')

      switch (phase) {
        case 'room_assignment':
          return (
            <div className="text-center py-12 space-y-4">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Users size={64} className="mx-auto text-accent" />
              </motion.div>
              <h2 className="text-2xl font-bold text-text-primary">🏛️ Hai Phòng & Một Quả Bom</h2>
              <p className="text-text-secondary">Đang phân công phòng và vai trò...</p>
            </div>
          )

        case 'discussion':
          return (
            <div className="space-y-4">
              {/* Room Tabs */}
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentRoomTab('A')}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200',
                    currentRoomTab === 'A'
                      ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                      : 'bg-bg-tertiary text-text-muted border border-border-subtle'
                  )}
                >
                  🏠 Phòng A
                </button>
                <button
                  onClick={() => setCurrentRoomTab('B')}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200',
                    currentRoomTab === 'B'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'bg-bg-tertiary text-text-muted border border-border-subtle'
                  )}
                >
                  🏠 Phòng B
                </button>
              </div>

              <Timer
                seconds={getTimerForRound()}
                onComplete={() => {
                  store.addLog('⏰ Hết giờ thảo luận! Bắt đầu bầu Trưởng phòng!', 'system')
                  store.setPhase('leader_election')
                  setElectionRoom('A')
                  setCurrentVoterId(null)
                  setVotedInElection(false)
                }}
              />

              <RoomView
                room={currentRoomTab}
                players={players}
                round={round}
                maxRounds={TWOROOMS_CONFIG.maxRounds}
                timer={getTimerForRound()}
                phase="discussion"
                roomLabel={currentRoomTab === 'A' ? 'A' : 'B'}
                roomColor={currentRoomTab === 'A' ? '#6366F1' : '#A855F7'}
              />
            </div>
          )

        case 'leader_election':
          const electionPlayers = electionRoom === 'A' ? roomAPlayers : roomBPlayers
          const electionVotes = store.electionVotes?.[electionRoom] || {}
          const voteCount = Object.keys(electionVotes).length

          return (
            <div className="space-y-4">
              <div className="text-center mb-2">
                <span className="text-sm text-text-muted">
                  🗳️ Đang bầu phòng {electionRoom === 'A' ? 'A' : 'B'}
                  {electionRoom === 'A' && electionVotes.A !== undefined ? ' ✅ Đã xong' : ''}
                  {electionRoom === 'B' && electionVotes.B !== undefined ? ' ✅ Đã xong' : ''}
                </span>
              </div>
              <LeaderElection
                room={electionRoom}
                roomPlayers={electionPlayers}
                currentVoterId={currentVoterId}
                onVote={handleLeaderVote}
                hasVoted={votedInElection}
                voteCount={voteCount}
                totalPlayers={electionPlayers.length}
              />
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    // Simulate next voter
                    const notVoted = electionPlayers.find(p => p.leaderVote === null)
                    if (notVoted) {
                      setCurrentVoterId(notVoted.id)
                      setVotedInElection(false)
                    }
                  }}
                  className="flex-1"
                  disabled={electionPlayers.every(p => p.leaderVote !== null)}
                >
                  <Users size={16} /> Chuyển máy
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleDoneWithElection}
                  disabled={!electionPlayers.every(p => p.leaderVote !== null) && electionRoom === 'B'}
                  className="flex-1"
                >
                  <Check size={16} /> Xác nhận
                </Button>
              </div>
            </div>
          )

        case 'hostage_selection':
          const hostageRoomPlayers = currentRoomTab === 'A' ? roomAPlayers : roomBPlayers
          const roomLeader = currentRoomTab === 'A' ? leaderA : leaderB
          const otherRoom = currentRoomTab === 'A' ? 'B' : 'A'
          const otherRoomPlayers = currentRoomTab === 'A' ? roomBPlayers : roomAPlayers
          const hostageSent = currentRoomTab === 'A'
            ? store.hostageSelected?.A
            : store.hostageSelected?.B
          const allHostagesSent = store.hostageSelected?.A && store.hostageSelected?.B

          return (
            <div className="space-y-4">
              {/* Room Tabs */}
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentRoomTab('A')}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200',
                    currentRoomTab === 'A'
                      ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                      : 'bg-bg-tertiary text-text-muted border border-border-subtle'
                  )}
                >
                  🏠 Phòng A {store.hostageSelected?.A ? '✅' : ''}
                </button>
                <button
                  onClick={() => setCurrentRoomTab('B')}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200',
                    currentRoomTab === 'B'
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'bg-bg-tertiary text-text-muted border border-border-subtle'
                  )}
                >
                  🏠 Phòng B {store.hostageSelected?.B ? '✅' : ''}
                </button>
              </div>

              {allHostagesSent ? (
                <div className="text-center py-8 space-y-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-14 h-14 mx-auto rounded-full bg-accent/20 flex items-center justify-center"
                  >
                    <Users size={28} className="text-accent" />
                  </motion.div>
                  <p className="text-text-primary font-semibold">🔄 Đang trao đổi con tin...</p>
                  <p className="text-text-muted text-sm">Chuẩn bị cho vòng tiếp theo</p>
                </div>
              ) : (
                <HostageSelection
                  room={currentRoomTab}
                  roomPlayers={hostageRoomPlayers}
                  leaderId={roomLeader?.id}
                  onSelectHostage={handleHostageSelection}
                  hostageSent={hostageSent}
                  otherRoomLabel={otherRoom === 'A' ? 'A' : 'B'}
                />
              )}
            </div>
          )

        default:
          return <p className="text-center text-text-muted">Đang tải...</p>
      }
    }

    // Original game phases for werewolf, mafia, spyfall
    switch (phase) {
      case 'night_intro':
        return (
          <div className="text-center py-12 space-y-4">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Moon size={64} className="mx-auto text-accent" />
            </motion.div>
            <h2 className="text-2xl font-bold text-text-primary">🌙 Đêm đầu tiên</h2>
            <p className="text-text-secondary">
              {gameId === 'werewolf' ? 'Sói hãy mở mắt và nhìn xem đồng đội của mình...' :
               'Chuẩn bị bắt đầu...'}
            </p>
          </div>
        )

      case 'night_seer':
        return (
          <div className="space-y-4">
            <PhaseIndicator phase={phase} round={round} />
            <p className="text-center text-sm text-text-secondary">🔮 Tiên Tri, hãy chọn người để soi!</p>
            {!hasActed ? (
              <>
                <PlayerList players={alivePlayers} onSelect={handleNightAction} selectedId={selectedTarget} selectable />
                <Button fullWidth disabled={!selectedTarget} onClick={confirmNightAction}><Eye size={18} /> Xác nhận soi</Button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-text-primary font-semibold">✅ Đã soi xong!</p>
                <Button variant="ghost" onClick={advanceNight} className="mt-4">Tiếp tục</Button>
              </div>
            )}
          </div>
        )

      case 'night_bodyguard':
        return (
          <div className="space-y-4">
            <PhaseIndicator phase={phase} round={round} />
            <p className="text-center text-sm text-text-secondary">🛡️ Bảo Vệ, hãy chọn người để bảo vệ!</p>
            {!hasActed ? (
              <>
                <PlayerList players={alivePlayers} onSelect={handleNightAction} selectedId={selectedTarget} selectable />
                <Button fullWidth disabled={!selectedTarget} onClick={confirmNightAction}><Shield size={18} /> Xác nhận bảo vệ</Button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-text-primary font-semibold">✅ Đã bảo vệ xong!</p>
                <Button variant="ghost" onClick={advanceNight} className="mt-4">Tiếp tục</Button>
              </div>
            )}
          </div>
        )

      case 'night_werewolf':
      case 'night_mafia':
        return (
          <div className="space-y-4">
            <PhaseIndicator phase={phase} round={round} />
            <p className="text-center text-sm text-text-secondary">
              {phase === 'night_mafia' ? '🔫 Mafia' : '🐺 Sói'}, hãy chọn nạn nhân!
            </p>
            {!hasActed ? (
              <>
                <PlayerList players={alivePlayers} onSelect={handleNightAction} selectedId={selectedTarget} selectable />
                <Button fullWidth disabled={!selectedTarget} onClick={confirmNightAction}><Skull size={18} /> Xác nhận giết</Button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-text-primary font-semibold">🌙 Đã hành động xong!</p>
                <Button variant="ghost" onClick={advanceNight} className="mt-4">Kết thúc đêm</Button>
              </div>
            )}
          </div>
        )

      case 'dawn':
        return (
          <div className="text-center py-12 space-y-4">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
              className="w-20 h-20 mx-auto rounded-full bg-warning/20 flex items-center justify-center">
              <span className="text-4xl">☀️</span>
            </motion.div>
            <h2 className="text-2xl font-bold text-text-primary">Bình minh</h2>
            <GameLog log={log.slice(-3)} />
          </div>
        )

      case 'role_assignment':
        if (gameId === 'chameleon') {
          return (
            <div className="text-center py-12 space-y-4">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Eye size={64} className="mx-auto text-purple-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-text-primary">🦎 Tắc Kè Hoa</h2>
              <p className="text-text-secondary">Đã xem hết vai trò! Bắt đầu chơi...</p>
            </div>
          )
        }
        return <p className="text-center text-text-muted">Đang tải...</p>

      case 'clue':
        if (gameId === 'chameleon') {
          const currentClueGiver = players.find(p => !p.clue)
          if (!currentClueGiver) {
            return <p className="text-center text-text-muted">Tất cả đã đưa ra gợi ý!</p>
          }
          const isLastClueGiver = players.filter(p => !p.clue).length === 1
          const nextClueGiver = players.find((p, i) => p.id !== currentClueGiver.id && !p.clue)
          return (
            <ClueInput
              player={currentClueGiver}
              clues={clues}
              onConfirmClue={handleChameleonClue}
              isLast={isLastClueGiver}
              nextPlayerName={nextClueGiver?.name}
              onDone={() => {
                if (isLastClueGiver) {
                  store.setPhase('discussion')
                  store.addLog('📋 Tất cả đã đưa ra gợi ý! Hãy thảo luận và tìm ra Tắc Kè Hoa!', 'system')
                } else {
                  setClueDone(false)
                }
              }}
            />
          )
        }
        return null

      case 'discussion':
        if (gameId === 'chameleon') {
          const chameleon = players.find(p => p.isChameleon)
          return (
            <div className="space-y-4">
              <PhaseIndicator phase={phase} />
              <div className="text-center mb-2">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <MessageCircle size={28} className="text-purple-400" />
                </div>
                <h2 className="text-lg font-bold text-text-primary">💬 Thảo luận</h2>
                <p className="text-text-secondary text-sm mt-1">
                  Có 1 <span className="text-purple-400 font-semibold">Tắc Kè Hoa</span> trong số {players.length} người!
                </p>
              </div>

              {/* Clues */}
              <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle">
                <p className="text-xs text-text-muted font-semibold uppercase tracking-wider mb-2">📋 Các gợi ý</p>
                <div className="space-y-1.5">
                  {clues.length === 0 ? (
                    <p className="text-text-muted text-sm">Chưa có gợi ý nào</p>
                  ) : (
                    clues.map((c, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-bg-tertiary/50">
                        <span className="font-medium text-text-primary">{c.playerName}:</span>
                        <span className="text-purple-400 font-semibold">"{c.word}"</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={() => {
                  store.setPhase('voting')
                  store.addLog('🗳️ Bắt đầu bỏ phiếu tìm Tắc Kè Hoa!', 'system')
                }}
              >
                🗳️ Sẵn sàng bỏ phiếu
              </Button>
            </div>
          )
        }

        if (gameId === 'spyfall') {
          return (
            <div className="space-y-4">
              <PhaseIndicator phase="spyfall_question" />
              <Timer seconds={480} onComplete={() => { store.addLog('⏰ Hết giờ! Gián điệp phải đoán!', 'system'); store.setPhase('spyfall_guess') }} />
              <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle">
                <p className="text-sm text-text-primary text-center">🕵️ Mỗi người lần lượt đặt câu hỏi về địa điểm!</p>
                <p className="text-xs text-text-muted text-center mt-1">Trả lời khéo léo để không lộ thông tin cho gián điệp</p>
              </div>
              <Button variant="secondary" fullWidth onClick={() => setShowLog(true)}>
                <MessageCircle size={16} /> Tố cáo
              </Button>
              <AnimatePresence>
                {showLog && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}
                      className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 w-full max-w-sm">
                      <h3 className="font-semibold text-text-primary mb-4">🎯 Tố cáo ai là gián điệp?</h3>
                      <div className="space-y-2">
                        {alivePlayers.map(p => (
                          <button key={p.id} onClick={() => handleSpyfallAccusation(p.id)}
                            className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-border-subtle hover:border-accent transition-colors">
                            <Avatar name={p.name} size="sm" />
                            <span className="text-text-primary">{p.name}</span>
                          </button>
                        ))}
                      </div>
                      <Button variant="ghost" fullWidth className="mt-4" onClick={() => setShowLog(false)}><X size={16} /> Hủy</Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        }
        return (
          <div className="space-y-4">
            <PhaseIndicator phase={phase} round={round} />
            <Timer seconds={gameId === 'werewolf' ? WEREWOLF_CONFIG.timers.discussion : MAFIA_CONFIG.timers.discussion}
              onComplete={() => { store.addLog('⏰ Hết giờ thảo luận!', 'system'); store.setPhase('voting') }} />
            <div className="bg-bg-secondary rounded-xl p-4 border border-border-subtle">
              <p className="text-sm text-text-primary text-center">💬 Thảo luận với nhau để tìm ra kẻ phản bội!</p>
            </div>
            <PlayerList players={players} showStatus />
            <GameLog log={log.slice(-5)} />
          </div>
        )

      case 'voting':
        if (gameId === 'chameleon') {
          const currentVoter = players.find(p => p.vote === null)
          if (!currentVoter) {
            return <p className="text-center text-text-muted">Tất cả đã bỏ phiếu!</p>
          }
          const votedCount = players.filter(p => p.vote !== null).length
          const isLastVoter = votedCount >= players.length - 1
          const nextVoter = players.find(p => p.vote === null && p.id !== currentVoter.id)
          const otherPlayers = players.filter(p => p.id !== currentVoter.id)
          return (
            <ChameleonVoting
              currentPlayer={currentVoter}
              otherPlayers={otherPlayers}
              clues={clues}
              onVote={handleChameleonVote}
              hasVoted={voteDone}
              isLast={isLastVoter}
              nextPlayerName={nextVoter?.name}
              onDone={() => {
                setVoteDone(false)
                if (isLastVoter) {
                  // All votes in, resolve verdict
                  const currentState = useGameStore.getState()
                  const result = resolveVerdict(currentState)
                  store.setPlayers(result.players)
                  store.setLog(result.log)

                  if (result.winner) {
                    // Innocent caught — show verdict screen first
                    setVerdictAccusedId(result.accusedPlayerId)
                    setVerdictIsChameleon(false)
                    store.setPhase('verdict')
                  } else if (result.phase === 'final_guess') {
                    // Chameleon caught — show verdict screen first
                    const accused = result.players.find(p => p.isRevealed)
                    setVerdictAccusedId(accused?.id || result.accusedPlayerId)
                    setVerdictIsChameleon(true)
                    store.setPhase('verdict')
                  } else if (result.runoffMode) {
                    setRunoffMode(true)
                    setRunoffPlayers(result.runoffPlayers || [])
                    setVoterIndex(0)
                    setVoteDone(false)
                    setChameleonVotes({})
                  }
                }
              }}
              isRunoff={runoffMode}
              runoffPlayers={runoffPlayers}
            />
          )
        }
        return (
          <div className="space-y-4">
            <PhaseIndicator phase={phase} round={round} />
            <Timer seconds={gameId === 'werewolf' ? WEREWOLF_CONFIG.timers.voting : MAFIA_CONFIG.timers.voting}
              onComplete={resolveVotePhase} />
            {currentPlayer ? (
              <VotePanel players={players} currentPlayerId={currentPlayer.id}
                onVote={handleVote} hasVoted={Object.keys(votes).includes(currentPlayer.id)} />
            ) : (
              <p className="text-center text-text-muted">Không có người chơi còn sống</p>
            )}
          </div>
        )

      case 'verdict':
        if (gameId === 'chameleon') {
          const accused = players.find(p => p.id === verdictAccusedId)
          return (
            <VerdictReveal
              accusedPlayer={accused || players[0]}
              isChameleon={verdictIsChameleon}
              voteTally={chameleonVotes}
              secretWord={store.secretWord || { category: '' }}
              onContinue={handleChameleonVerdictContinue}
            />
          )
        }
        return null

      case 'final_guess':
        if (gameId === 'chameleon') {
          const chameleon = players.find(p => p.isChameleon)
          const wordBank = getAllWordsFlat()
          return (
            <FinalGuessGrid
              chameleon={chameleon || players[0]}
              secretWord={store.secretWord || { category: '', text: '' }}
              wordBank={wordBank}
              onGuess={handleChameleonFinalGuess}
            />
          )
        }
        return null

      case 'spyfall_guess':
        return (
          <div className="space-y-4">
            <PhaseIndicator phase="spyfall_guess" />
            <p className="text-center text-sm text-text-secondary">🕵️ Gián điệp, hãy đoán địa điểm!</p>
            <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
              {SPYFALL_LOCATIONS.slice(0, 30).map(loc => (
                <button key={loc.id} onClick={() => handleSpyfallGuess(loc.id)}
                  className="text-left p-3 rounded-xl border border-border-subtle hover:border-accent hover:bg-accent/5 transition-colors text-sm text-text-primary">
                  {loc.name}
                </button>
              ))}
            </div>
          </div>
        )

      default:
        return <p className="text-center text-text-muted">Đang tải...</p>
    }
  }

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate(`/game-over/${gameId}`)}
              className="p-2 rounded-full hover:bg-bg-tertiary text-text-secondary">
              <X size={20} />
            </button>
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span>Vòng {round}</span>
              <span className="w-1 h-1 rounded-full bg-text-muted" />
              <span>{players.length} người</span>
            </div>
            <button onClick={() => setShowLog(!showLog)}
              className="p-2 rounded-full hover:bg-bg-tertiary text-text-secondary">
              <MessageCircle size={20} />
            </button>
          </div>

          <motion.div key={phase} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {getPhaseContent()}
          </motion.div>

          <AnimatePresence>
            {showLog && (
              <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
                className="fixed inset-x-0 bottom-0 z-40 bg-bg-secondary border-t border-border-subtle rounded-t-2xl p-4 max-h-64">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-text-primary">📜 Lịch sử</h3>
                  <button onClick={() => setShowLog(false)} className="p-1 rounded-full hover:bg-bg-tertiary text-text-muted"><X size={16} /></button>
                </div>
                <GameLog log={log} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AnimatedPage>
  )
}
