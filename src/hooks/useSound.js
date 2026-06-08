import { useCallback } from 'react'
import useSettingsStore from '../store/settingsStore'

const audioCache = {}

function getAudio(src) {
  if (!audioCache[src]) {
    audioCache[src] = new Audio(src)
  }
  return audioCache[src]
}

export function useSound() {
  const soundEnabled = useSettingsStore((s) => s.soundEnabled)

  const playClick = useCallback(() => {
    if (!soundEnabled) return
    const audio = getAudio('/sfx/click.mp3')
    audio.currentTime = 0
    audio.play().catch(() => {})
  }, [soundEnabled])

  const playGameOver = useCallback(() => {
    if (!soundEnabled) return
    const audio = getAudio('/sfx/gameover.mp3')
    audio.currentTime = 0
    audio.play().catch(() => {})
  }, [soundEnabled])

  return { playClick, playGameOver }
}
