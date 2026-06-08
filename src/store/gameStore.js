import { create } from 'zustand'

const initialGameState = {
  currentGame: null,
  phase: null,
  round: 1,
  players: [],
  nightActions: {},
  votes: {},
  log: [],
  winner: null,
  isActive: false,
  // Two Rooms state
  rooms: { A: { leader: null, players: [] }, B: { leader: null, players: [] } },
  electionVotes: { A: {}, B: {} },
  leaderSelected: { A: false, B: false },
  hostageSelected: { A: false, B: false },
  // Chameleon state
  secretWord: null,
}

const useGameStore = create((set, get) => ({
  ...initialGameState,

  startGame: (gameType, players) => {
    set({
      currentGame: gameType,
      phase: null,
      round: 1,
      players,
      nightActions: {},
      votes: {},
      log: [{ time: Date.now(), text: `🎮 Game ${gameType} bắt đầu!`, type: 'system' }],
      winner: null,
      isActive: true,
    })
  },

  setPhase: (phase) => set({ phase }),

  nextRound: () => set((state) => ({ round: state.round + 1 })),

  updatePlayer: (playerId, updates) =>
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, ...updates } : p
      ),
    })),

  setNightAction: (action, targetId) =>
    set((state) => ({
      nightActions: { ...state.nightActions, [action]: targetId }
    })),

  recordVote: (playerId, targetId) =>
    set((state) => ({
      votes: { ...state.votes, [playerId]: targetId }
    })),

  resetVotes: () => set({ votes: {} }),

  addLog: (text, type = 'info') =>
    set((state) => ({
      log: [...state.log, { time: Date.now(), text, type }]
    })),

  killPlayer: (playerId) =>
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, isAlive: false } : p
      ),
    })),

  setWinner: (winner) => set({ winner, isActive: false }),

  endGame: () => set({ isActive: false }),

  setPlayers: (players) => set({ players }),

  setLog: (log) => set({ log }),

  setRooms: (rooms) => set({ rooms }),

  setElectionVotes: (electionVotes) => set({ electionVotes }),

  setLeaderSelected: (leaderSelected) => set({ leaderSelected }),

  setHostageSelected: (hostageSelected) => set({ hostageSelected }),

  setSecretWord: (secretWord) => set({ secretWord }),

  resetGame: () => set(initialGameState),

  getAlivePlayers: () => get().players.filter(p => p.isAlive),

  getPlayersByRole: (role) => get().players.filter(p => p.role === role),

  getLivingPlayersByRole: (role) => get().players.filter(p => p.isAlive && p.role === role),
}))

export default useGameStore
