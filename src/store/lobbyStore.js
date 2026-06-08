import { create } from 'zustand'

const useLobbyStore = create((set, get) => ({
  selectedGame: null,
  players: [],
  playerCount: 2,

  selectGame: (gameId) => set({ selectedGame: gameId, players: [], playerCount: 2 }),

  setPlayerCount: (count) => set({ playerCount: count }),

  setPlayers: (players) => set({ players }),

  addPlayer: (name) =>
    set((state) => ({
      players: [
        ...state.players,
        {
          id: `p${Date.now()}`,
          name,
          avatarColor: `hsl(${Math.random() * 360}, 70%, 50%)`,
        },
      ],
    })),

  removePlayer: (playerId) =>
    set((state) => ({
      players: state.players.filter((p) => p.id !== playerId),
    })),

  updatePlayerName: (playerId, name) =>
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, name } : p
      ),
    })),

  resetLobby: () => set({ selectedGame: null, players: [], playerCount: 2 }),
}))

export default useLobbyStore
