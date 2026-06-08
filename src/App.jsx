import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import HomePage from './pages/HomePage'
import LobbyPage from './pages/LobbyPage'
import HowToPlayPage from './pages/HowToPlayPage'
import RoleAssignmentPage from './pages/RoleAssignmentPage'
import GamePage from './pages/GamePage'
import GameOverPage from './pages/GameOverPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lobby/:gameId" element={<LobbyPage />} />
        <Route path="/how-to-play/:gameId" element={<HowToPlayPage />} />
        <Route path="/roles/:gameId" element={<RoleAssignmentPage />} />
        <Route path="/game/:gameId" element={<GamePage />} />
        <Route path="/game-over/:gameId" element={<GameOverPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </AnimatePresence>
  )
}
