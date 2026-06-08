import { create } from 'zustand'

const useSettingsStore = create((set) => ({
  soundEnabled: true,
  vibrationEnabled: true,
  darkMode: true,
  language: 'vi',

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  toggleVibration: () => set((state) => ({ vibrationEnabled: !state.vibrationEnabled })),
  setLanguage: (lang) => set({ language: lang }),
}))

export default useSettingsStore
