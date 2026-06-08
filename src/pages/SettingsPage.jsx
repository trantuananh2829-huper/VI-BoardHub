import { useNavigate } from 'react-router-dom'
import AnimatedPage from '../components/layout/AnimatedPage'
import Header from '../components/layout/Header'
import Card from '../components/ui/Card'
import { Volume2, Vibrate, Languages, ArrowLeft } from 'lucide-react'
import useSettingsStore from '../store/settingsStore'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { soundEnabled, vibrationEnabled, language, toggleSound, toggleVibration, setLanguage } = useSettingsStore()

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-bg-primary px-4 py-6">
        <div className="max-w-lg mx-auto">
          <Header title="Cài đặt" showBack backTo="/" />

          <div className="space-y-3">
            <Card hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Volume2 size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">Âm thanh</p>
                    <p className="text-xs text-text-muted">Bật/tắt hiệu ứng âm thanh</p>
                  </div>
                </div>
                <button
                  onClick={toggleSound}
                  className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                    soundEnabled ? 'bg-accent' : 'bg-bg-tertiary'
                  } relative`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform duration-200 ${
                    soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </Card>

            <Card hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <Vibrate size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">Rung</p>
                    <p className="text-xs text-text-muted">Rung khi đến lượt</p>
                  </div>
                </div>
                <button
                  onClick={toggleVibration}
                  className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                    vibrationEnabled ? 'bg-accent' : 'bg-bg-tertiary'
                  } relative`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform duration-200 ${
                    vibrationEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </Card>

            <Card hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <Languages size={20} className="text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">Ngôn ngữ</p>
                    <p className="text-xs text-text-muted">Tiếng Việt</p>
                  </div>
                </div>
                <span className="text-sm text-text-muted">VI</span>
              </div>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-text-muted">BoardHub v1.0</p>
            <p className="text-xs text-text-muted mt-1">Party Board Games Collection</p>
          </div>
        </div>
      </div>
    </AnimatedPage>
  )
}
