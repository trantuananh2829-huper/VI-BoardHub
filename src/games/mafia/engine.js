import { MAFIA_CONFIG } from './config'
import { shuffle } from '../../utils/shuffle'

export function createMafiaGame(players) {
  const count = players.length
  const dist = MAFIA_CONFIG.roleDistribution[count] || MAFIA_CONFIG.roleDistribution[5]

  let roles = []
  for (const [role, num] of Object.entries(dist)) {
    for (let i = 0; i < num; i++) {
      roles.push(role)
    }
  }
  roles = shuffle(roles)

  const gamePlayers = players.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: roles[i] || 'citizen',
    team: roles[i] === 'mafia' ? 'mafia' : 'citizen',
    isAlive: true,
    isRevealed: false,
    hasVoted: false,
  }))

  return {
    phase: 'night_mafia',
    round: 1,
    players: gamePlayers,
    nightActions: { mafiaTarget: null },
    votes: {},
    log: [
      { text: `🔫 Mafia bắt đầu! Vai trò đã được phân công.`, type: 'system', time: Date.now() },
    ],
    winner: null,
    isActive: true,
    gameType: 'mafia',
  }
}

export function resolveMafiaNight(state) {
  const { nightActions } = state
  const victim = nightActions.mafiaTarget
  const newPlayers = state.players.map(p => ({ ...p }))
  const newLog = [...state.log]

  if (victim) {
    const target = newPlayers.find(p => p.id === victim)
    if (target && target.isAlive) {
      target.isAlive = false
      newLog.push({ text: `💀 ${target.name} đã bị Mafia giết trong đêm!`, type: 'kill', time: Date.now() })
    }
  } else {
    newLog.push({ text: `🌙 Đêm yên bình, không ai bị giết.`, type: 'info', time: Date.now() })
  }

  return {
    ...state,
    players: newPlayers,
    nightActions: { mafiaTarget: null },
    log: newLog,
  }
}

export function resolveMafiaVoting(state) {
  const { votes } = state
  const voteCounts = {}

  Object.values(votes).forEach(targetId => {
    if (targetId) {
      voteCounts[targetId] = (voteCounts[targetId] || 0) + 1
    }
  })

  let maxVotes = 0
  let eliminated = null
  for (const [id, count] of Object.entries(voteCounts)) {
    if (count > maxVotes) {
      maxVotes = count
      eliminated = id
    } else if (count === maxVotes) {
      eliminated = null
    }
  }

  const newPlayers = state.players.map(p => ({ ...p }))
  const newLog = [...state.log]

  if (eliminated) {
    const target = newPlayers.find(p => p.id === eliminated)
    if (target && target.isAlive) {
      target.isAlive = false
      target.isRevealed = true
      newLog.push({
        text: `⚖️ ${target.name} (${target.role === 'mafia' ? '🔫 Mafia' : '👤 Dân'}) bị treo cổ với ${maxVotes} phiếu!`,
        type: 'kill',
        time: Date.now()
      })
    }
  } else {
    newLog.push({ text: `⚖️ Không đủ phiếu! Không ai bị treo cổ.`, type: 'info', time: Date.now() })
  }

  return {
    ...state,
    players: newPlayers,
    votes: {},
    log: newLog,
  }
}

export function checkMafiaWin(state) {
  const alivePlayers = state.players.filter(p => p.isAlive)
  const aliveMafia = alivePlayers.filter(p => p.team === 'mafia').length
  const aliveCitizens = alivePlayers.filter(p => p.team === 'citizen').length

  if (aliveMafia === 0) {
    return {
      ...state,
      winner: 'citizen',
      isActive: false,
      log: [...state.log, { text: '🎉 Phe Dân làng đã chiến thắng! Tất cả Mafia đã bị tiêu diệt!', type: 'win', time: Date.now() }]
    }
  }
  if (aliveMafia >= aliveCitizens) {
    return {
      ...state,
      winner: 'mafia',
      isActive: false,
      log: [...state.log, { text: '🔫 Mafia đã chiến thắng! Mafia đã áp đảo dân làng!', type: 'win', time: Date.now() }]
    }
  }

  return { ...state }
}
