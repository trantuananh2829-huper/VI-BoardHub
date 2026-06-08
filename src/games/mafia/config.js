export const MAFIA_CONFIG = {
  minPlayers: 3,
  maxPlayers: 5,
  roleDistribution: {
    3: { mafia: 1, citizen: 2 },
    4: { mafia: 1, citizen: 3 },
    5: { mafia: 2, citizen: 3 }
  },
  phases: ['night_mafia', 'dawn', 'discussion', 'voting', 'execution', 'check_win'],
  timers: {
    discussion: 120,
    voting: 60,
    nightAction: 30
  }
}
