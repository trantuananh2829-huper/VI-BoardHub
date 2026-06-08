export const ROUTES = {
  HOME: '/',
  LOBBY: (gameId) => `/lobby/${gameId}`,
  HOW_TO_PLAY: (gameId) => `/how-to-play/${gameId}`,
  ROLES: (gameId) => `/roles/${gameId}`,
  GAME: (gameId) => `/game/${gameId}`,
  GAME_OVER: (gameId) => `/game-over/${gameId}`,
  SETTINGS: '/settings'
}
