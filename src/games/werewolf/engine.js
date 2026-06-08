import { WEREWOLF_CONFIG, WEREWOLF_ROLES } from './config'
import { shuffle } from '../../utils/shuffle'

export function createWerewolfGame(players) {
  const count = players.length
  const dist = WEREWOLF_CONFIG.roleDistribution[count] || WEREWOLF_CONFIG.roleDistribution[5]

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
    role: roles[i] || 'villager',
    team: WEREWOLF_ROLES[roles[i] || 'villager'].team,
    isAlive: true,
    isRevealed: false,
    protectedBy: null,
    lastProtected: false,
    hasVoted: false,
  }))

  return {
    phase: 'night_intro',
    round: 1,
    players: gamePlayers,
    nightActions: {
      seerTarget: null,
      bodyguardTarget: null,
      werewolfTarget: null,
    },
    votes: {},
    log: [{ text: `🐺 Ma Sói bắt đầu! Vai trò đã được phân công.`, type: 'system', time: Date.now() }],
    winner: null,
    isActive: true,
    gameType: 'werewolf',
  }
}

export function processWerewolfNightAction(state, playerId, targetId) {
  const player = state.players.find(p => p.id === playerId)
  if (!player || !player.isAlive) return state

  const actions = { ...state.nightActions }

  if (player.role === 'seer') {
    actions.seerTarget = targetId
    return { ...state, nightActions: actions }
  }
  if (player.role === 'bodyguard') {
    actions.bodyguardTarget = targetId
    return { ...state, nightActions: actions, bodyguardTargetPlayerId: playerId }
  }
  if (player.role === 'werewolf') {
    actions.werewolfTarget = targetId
    return { ...state, nightActions: actions }
  }

  return state
}

export function resolveWerewolfNight(state) {
  const { nightActions, players } = state
  let newPlayers = players.map(p => ({ ...p, protectedBy: null }))
  let log = [...state.log]
  const victim = nightActions.werewolfTarget

  if (victim) {
    const targetPlayer = newPlayers.find(p => p.id === victim)
    if (targetPlayer && targetPlayer.isAlive) {
      const isProtected = state.bodyguardTargetPlayerId && state.nightActions.bodyguardTarget === victim
      if (isProtected) {
        log.push({ text: `🛡️ Có người đã được bảo vệ! Không ai chết đêm nay.`, type: 'info', time: Date.now() })
      } else {
        targetPlayer.isAlive = false
        log.push({ text: `💀 ${targetPlayer.name} đã bị Sói giết trong đêm!`, type: 'kill', time: Date.now() })
      }
    }
  } else {
    log.push({ text: `🌙 Một đêm yên bình, không ai bị giết.`, type: 'info', time: Date.now() })
  }

  // Tell seer the result
  if (nightActions.seerTarget) {
    const target = newPlayers.find(p => p.id === nightActions.seerTarget)
    if (target) {
      const isWolf = target.team === 'werewolf'
      log.push({ text: `🔮 Tiên Tri đã soi: ${target.name} là ${isWolf ? '🐺 SÓI!' : '👤 Dân làng.'}`, type: 'info', time: Date.now() })
    }
  }

  return {
    ...state,
    players: newPlayers,
    nightActions: {
      seerTarget: null,
      bodyguardTarget: null,
      werewolfTarget: null,
    },
    log,
  }
}

export function resolveWerewolfVoting(state) {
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
        text: `⚖️ ${target.name} (${target.role}) bị treo cổ với ${maxVotes} phiếu!`,
        type: 'kill',
        time: Date.now()
      })
    }
  } else {
    newLog.push({ text: `⚖️ Không đủ phiếu! Không ai bị treo cổ hôm nay.`, type: 'info', time: Date.now() })
  }

  return {
    ...state,
    players: newPlayers,
    votes: {},
    log: newLog,
  }
}

export function checkWerewolfWin(state) {
  const alivePlayers = state.players.filter(p => p.isAlive)
  const aliveWolves = alivePlayers.filter(p => p.team === 'werewolf').length
  const aliveVillagers = alivePlayers.filter(p => p.team === 'villager').length

  if (aliveWolves === 0) {
    return { ...state, winner: 'villager', isActive: false, log: [...state.log, { text: '🎉 Phe Dân làng đã chiến thắng! Tất cả Sói đã bị tiêu diệt!', type: 'win', time: Date.now() }] }
  }
  if (aliveWolves >= aliveVillagers) {
    return { ...state, winner: 'werewolf', isActive: false, log: [...state.log, { text: '🐺 Phe Ma Sói đã chiến thắng! Sói đã áp đảo dân làng!', type: 'win', time: Date.now() }] }
  }

  return { ...state }
}
