import { SPYFALL_CONFIG } from './config'
import { SPYFALL_LOCATIONS, getRandomLocation } from '../../data/spyfall-words'
import { shuffle, randomItem } from '../../utils/shuffle'

export function createSpyfallGame(players) {
  const location = getRandomLocation()
  const spyIndex = Math.floor(Math.random() * players.length)

  const gamePlayers = players.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: i === spyIndex ? 'spy' : 'citizen',
    team: i === spyIndex ? 'spy' : 'citizen',
    isAlive: true,
    isRevealed: false,
    location: i === spyIndex ? null : location,
  }))

  return {
    phase: 'spyfall_question',
    round: 1,
    players: gamePlayers,
    secretLocation: location,
    questions: [],
    accusations: [],
    gameType: 'spyfall',
    isActive: true,
    winner: null,
    log: [
      { text: `🕵️ Game Gián Điệp bắt đầu! Địa điểm đã được chọn.`, type: 'system', time: Date.now() },
      { text: `📍 Có ${players.length} người chơi, 1 người là gián điệp!`, type: 'info', time: Date.now() },
    ],
  }
}

export function checkSpyfallGuess(state, spyPlayerId, guessedLocation) {
  const spy = state.players.find(p => p.id === spyPlayerId)
  if (!spy) return state

  const correct = guessedLocation?.id === state.secretLocation?.id
  const newLog = [...state.log]

  if (correct) {
    newLog.push({ text: `🎯 Gián Điệp (${spy.name}) đã đoán ĐÚNG: ${state.secretLocation.name}!`, type: 'win', time: Date.now() })
    return { ...state, winner: 'spy', isActive: false, log: newLog }
  } else {
    newLog.push({ text: `❌ Gián Điệp (${spy.name}) đã đoán SAI! Địa điểm là: ${state.secretLocation.name}`, type: 'kill', time: Date.now() })
    return { ...state, winner: 'citizen', isActive: false, log: newLog }
  }
}

export function checkSpyfallAccusation(state, accuserId, targetId) {
  const target = state.players.find(p => p.id === targetId)
  const accuser = state.players.find(p => p.id === accuserId)
  if (!target || !accuser) return state

  const isSpy = target.role === 'spy'
  const newLog = [...state.log]

  if (isSpy) {
    newLog.push({ text: `✅ ${accuser.name} tố cáo đúng! ${target.name} là Gián Điệp!`, type: 'win', time: Date.now() })
    return {
      ...state,
      winner: 'citizen',
      isActive: false,
      log: newLog,
      players: state.players.map(p => p.id === targetId ? { ...p, isRevealed: true } : p),
    }
  } else {
    newLog.push({ text: `❌ ${accuser.name} tố cáo sai! ${target.name} không phải Gián Điệp!`, type: 'kill', time: Date.now() })
    return {
      ...state,
      winner: 'spy',
      isActive: false,
      log: newLog,
    }
  }
}
