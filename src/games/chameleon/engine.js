import { CHAMELEON_CONFIG, getRandomWord } from './config'
import { shuffle } from '../../utils/shuffle'

export function createChameleonGame(players) {
  const secretWord = getRandomWord()
  const chameleonIndex = Math.floor(Math.random() * players.length)

  const gamePlayers = players.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: i === chameleonIndex ? 'chameleon' : 'player',
    isChameleon: i === chameleonIndex,
    isAlive: true,
    isRevealed: false,
    clue: null,
    vote: null,
    // Non-Chameleons know the secret word
    secretWord: i === chameleonIndex ? null : secretWord,
  }))

  const order = shuffle(gamePlayers.map(p => p.id))

  return {
    phase: 'role_assignment',
    round: 1,
    players: gamePlayers,
    secretWord,
    clues: [],
    votingOrder: order,
    currentClueIndex: 0,
    currentVoterIndex: 0,
    voteTally: {},
    accusedPlayerId: null,
    verdictReached: false,
    gameType: 'chameleon',
    isActive: true,
    winner: null,
    log: [
      { text: `🦎 Tắc Kè Hoa bắt đầu! ${players.length} người chơi, 1 người là Tắc Kè Hoa!`, type: 'system', time: Date.now() },
      { text: `📂 Từ bí mật thuộc danh mục: ${secretWord.category}`, type: 'info', time: Date.now() },
    ],
  }
}

export function recordClue(state, playerId, word) {
  const newClues = [...state.clues, { playerId, playerName: state.players.find(p => p.id === playerId)?.name, word }]
  const newPlayers = state.players.map(p =>
    p.id === playerId ? { ...p, clue: word } : p
  )

  return {
    ...state,
    players: newPlayers,
    clues: newClues,
    currentClueIndex: state.currentClueIndex + 1,
    log: [...state.log, { text: `💬 ${state.players.find(p => p.id === playerId)?.name}: "${word}"`, type: 'info', time: Date.now() }],
  }
}

export function recordVote(state, playerId, targetId) {
  const newPlayers = state.players.map(p =>
    p.id === playerId ? { ...p, vote: targetId } : p
  )

  // Update tally
  const newTally = { ...state.voteTally }
  if (targetId) {
    newTally[targetId] = (newTally[targetId] || 0) + 1
  }

  return {
    ...state,
    players: newPlayers,
    voteTally: newTally,
    currentVoterIndex: state.currentVoterIndex + 1,
    log: [...state.log, { text: '🗳️ Đã bỏ phiếu', type: 'vote', time: Date.now() }],
  }
}

export function resolveVerdict(state) {
  const tally = state.voteTally
  const votes = Object.entries(tally)

  if (votes.length === 0) {
    // No one voted — Chameleon wins
    return {
      ...state,
      accusedPlayerId: null,
      verdictReached: true,
      winner: 'chameleon',
      isActive: false,
      log: [...state.log, { text: '🦎 Không ai bị tố cáo! Tắc Kè Hoa chiến thắng!', type: 'win', time: Date.now() }],
    }
  }

  // Find max votes
  let maxVotes = 0
  let topPlayers = []

  for (const [id, count] of votes) {
    if (count > maxVotes) {
      maxVotes = count
      topPlayers = [id]
    } else if (count === maxVotes) {
      topPlayers.push(id)
    }
  }

  // Check for tie
  if (topPlayers.length > 1) {
    // Tie — run off between tied players
    return {
      ...state,
      players: state.players.map(p => ({
        ...p,
        vote: topPlayers.includes(p.id) ? p.vote : null,
        // Reset votes for non-tied players too
      })),
      voteTally: {},
      currentVoterIndex: 0,
      log: [...state.log, { text: '⚠️ Hòa phiếu! Bỏ phiếu lại giữa những người bị nghi ngờ.', type: 'info', time: Date.now() }],
      runoffMode: true,
      runoffPlayers: topPlayers,
    }
  }

  const accusedId = topPlayers[0]
  const accused = state.players.find(p => p.id === accusedId)
  const isChameleon = accused?.isChameleon

  const newLog = [...state.log]

  if (isChameleon) {
    newLog.push({ text: `🔍 ${accused.name} là TẮC KÈ HOA! 🦎`, type: 'win', time: Date.now() })
    newLog.push({ text: `🤔 Tắc Kè Hoa có cơ hội đoán từ bí mật!`, type: 'info', time: Date.now() })
    return {
      ...state,
      accusedPlayerId: accusedId,
      verdictReached: true,
      phase: 'final_guess',
      players: state.players.map(p => p.id === accusedId ? { ...p, isRevealed: true } : p),
      log: newLog,
    }
  } else {
    newLog.push({ text: `❌ ${accused.name} KHÔNG phải Tắc Kè Hoa!`, type: 'kill', time: Date.now() })
    newLog.push({ text: '🦎 Tắc Kè Hoa chiến thắng!', type: 'win', time: Date.now() })
    return {
      ...state,
      accusedPlayerId: accusedId,
      verdictReached: true,
      winner: 'chameleon',
      isActive: false,
      log: newLog,
    }
  }
}

export function checkFinalGuess(state, guessedWord) {
  const correct = guessedWord.toLowerCase() === state.secretWord.text.toLowerCase()
  const newLog = [...state.log]

  if (correct) {
    newLog.push({ text: `🎯 Tắc Kè Hoa đoán ĐÚNG: "${state.secretWord.text}"! Thoát thành công!`, type: 'win', time: Date.now() })
    return { ...state, winner: 'chameleon', isActive: false, log: newLog }
  } else {
    newLog.push({ text: `❌ Tắc Kè Hoa đoán SAI! Từ bí mật là: "${state.secretWord.text}"`, type: 'kill', time: Date.now() })
    newLog.push({ text: '👥 Mọi người chiến thắng!', type: 'win', time: Date.now() })
    return { ...state, winner: 'players', isActive: false, log: newLog }
  }
}
