import { TWOROOMS_CONFIG, TWOROOMS_ROLES } from './config'
import { shuffle } from '../../utils/shuffle'

export function createTwoRoomsGame(players) {
  const count = players.length
  const dist = TWOROOMS_CONFIG.roleDistribution[count] || TWOROOMS_CONFIG.roleDistribution[4]

  // Build role list: 1 president, 1 bomber, rest are agents
  const roles = [
    'president',
    'bomber',
    ...Array(dist.blue - 1).fill('blue_agent'),
    ...Array(dist.red - 1).fill('red_agent'),
  ]

  const shuffledRoles = shuffle(roles)
  const shuffledPlayers = shuffle(players)

  // Assign rooms: split into Room A and Room B as evenly as possible
  const half = Math.ceil(count / 2)
  const roomAssignments = shuffledPlayers.map((p, i) => ({
    ...p,
    room: i < half ? 'A' : 'B',
  }))

  const gamePlayers = roomAssignments.map((p, i) => {
    const role = shuffledRoles[i] || 'blue_agent'
    return {
      id: p.id,
      name: p.name,
      role,
      team: TWOROOMS_ROLES[role]?.team || 'blue',
      room: p.room,
      isLeader: false,
      leaderVote: null,
      isAlive: true,
      isRevealed: false,
    }
  })

  // Build rooms object
  const rooms = {
    A: { leader: null, players: gamePlayers.filter(p => p.room === 'A').map(p => p.id) },
    B: { leader: null, players: gamePlayers.filter(p => p.room === 'B').map(p => p.id) },
  }

  return {
    phase: 'room_assignment',
    round: 1,
    players: gamePlayers,
    rooms,
    nightActions: {},
    votes: {},
    hostageExchanges: [],
    currentRoom: 'A',
    electionVotes: { A: {}, B: {} },
    electionPhaseRoom: 'A',
    leaderSelected: { A: false, B: false },
    hostageSelected: { A: false, B: false },
    gameType: 'tworooms',
    isActive: true,
    winner: null,
    log: [
      { text: `🏛️ Hai Phòng & Một Quả Bom bắt đầu! ${count} người chơi.`, type: 'system', time: Date.now() },
      { text: `🔵 Phe Xanh bảo vệ Tổng Thống, 🔴 Phe Đỏ bảo vệ Bomber!`, type: 'info', time: Date.now() },
    ],
  }
}

export function castLeaderVote(state, room, voterId, targetId) {
  const newElectionVotes = {
    A: { ...state.electionVotes.A },
    B: { ...state.electionVotes.B },
  }
  newElectionVotes[room][voterId] = targetId

  return {
    ...state,
    electionVotes: newElectionVotes,
    players: state.players.map(p =>
      p.id === voterId ? { ...p, leaderVote: targetId } : p
    ),
  }
}

export function resolveLeaderElection(state, room) {
  const votes = state.electionVotes[room]
  const roomPlayers = state.players.filter(p => p.room === room)
  const voteCounts = {}

  Object.values(votes).forEach(targetId => {
    if (targetId) {
      voteCounts[targetId] = (voteCounts[targetId] || 0) + 1
    }
  })

  let maxVotes = 0
  let leader = null
  let tie = false

  for (const [id, count] of Object.entries(voteCounts)) {
    if (count > maxVotes) {
      maxVotes = count
      leader = id
      tie = false
    } else if (count === maxVotes) {
      tie = true
    }
  }

  const newLog = [...state.log]

  if (leader && !tie) {
    newLog.push({ text: `👑 ${state.players.find(p => p.id === leader)?.name} được bầu làm Trưởng phòng ${room === 'A' ? 'A' : 'B'}!`, type: 'system', time: Date.now() })
    return {
      ...state,
      rooms: {
        ...state.rooms,
        [room]: { ...state.rooms[room], leader },
      },
      players: state.players.map(p => ({
        ...p,
        isLeader: p.id === leader,
      })),
      leaderSelected: { ...state.leaderSelected, [room]: true },
      log: newLog,
    }
  }

  // Tie → clear votes for run-off
  newLog.push({ text: `⚠️ Hòa phiếu! Bỏ phiếu lại cho phòng ${room === 'A' ? 'A' : 'B'}.`, type: 'info', time: Date.now() })
  return {
    ...state,
    electionVotes: { ...state.electionVotes, [room]: {} },
    players: state.players.map(p => p.room === room ? { ...p, leaderVote: null } : p),
    log: newLog,
  }
}

export function selectHostage(state, room, hostageId) {
  const leader = state.rooms[room].leader
  if (!leader) return state

  const newPlayers = state.players.map(p => ({ ...p }))
  const newLog = [...state.log]
  const hostage = newPlayers.find(p => p.id === hostageId)

  if (hostage) {
    const newRoom = room === 'A' ? 'B' : 'A'
    hostage.room = newRoom
    const fromRoom = room === 'A' ? 'A' : 'B'
    const toRoom = room === 'A' ? 'B' : 'A'
    newLog.push({ text: `🔄 ${hostage.name} được gửi từ phòng ${fromRoom} sang phòng ${toRoom}!`, type: 'info', time: Date.now() })
  }

  return {
    ...state,
    players: newPlayers,
    rooms: {
      A: { ...state.rooms.A, players: newPlayers.filter(p => p.room === 'A').map(p => p.id) },
      B: { ...state.rooms.B, players: newPlayers.filter(p => p.room === 'B').map(p => p.id) },
    },
    hostageSelected: { ...state.hostageSelected, [room]: true },
    log: newLog,
  }
}

export function advanceRound(state) {
  const newRound = state.round + 1
  const newLog = [...state.log]
  newLog.push({ text: `🔄 Vòng ${newRound} bắt đầu! Các phòng đã được sắp xếp lại.`, type: 'system', time: Date.now() })

  return {
    ...state,
    round: newRound,
    phase: 'discussion',
    electionVotes: { A: {}, B: {} },
    leaderSelected: { A: false, B: false },
    hostageSelected: { A: false, B: false },
    players: state.players.map(p => ({ ...p, isLeader: false, leaderVote: null })),
    rooms: {
      A: { leader: null, players: state.players.filter(p => p.room === 'A').map(p => p.id) },
      B: { leader: null, players: state.players.filter(p => p.room === 'B').map(p => p.id) },
    },
    log: newLog,
  }
}

export function checkTwoRoomsWin(state) {
  const president = state.players.find(p => p.role === 'president')
  const bomber = state.players.find(p => p.role === 'bomber')

  if (!president || !bomber) return { ...state, winner: 'blue', isActive: false }

  const sameRoom = president.room === bomber.room
  const newLog = [...state.log]

  newLog.push({ text: `🏛️ Tổng Thống ở phòng ${president.room === 'A' ? 'A' : 'B'}`, type: 'info', time: Date.now() })
  newLog.push({ text: `💣 Bomber ở phòng ${bomber.room === 'A' ? 'A' : 'B'}`, type: 'info', time: Date.now() })

  if (sameRoom) {
    newLog.push({ text: '💥 CÙNG PHÒNG! 🔴 Phe Đỏ chiến thắng!', type: 'win', time: Date.now() })
    return { ...state, winner: 'red', isActive: false, log: newLog }
  } else {
    newLog.push({ text: '✅ KHÁC PHÒNG! 🔵 Phe Xanh chiến thắng!', type: 'win', time: Date.now() })
    return { ...state, winner: 'blue', isActive: false, log: newLog }
  }
}
