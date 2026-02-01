import { t } from '../translations'

export default function LanguageScreen({ onSelectLanguage }) {
  const languages = [
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary to-secondary p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="text-5xl mb-6">🌍</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Daily Wage</h1>
        <p className="text-gray-600 mb-8">నీ పని, నీ వేతనం</p>

        <h2 className="text-xl font-semibold text-gray-700 mb-6">
          భాష ఎంచుకోండి / भाषा चुनें / மொழியைத் தேர்ந்தெடுக்கவும்
        </h2>

        <div className="space-y-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => onSelectLanguage(lang.code)}
              className="w-full bg-primary hover:bg-secondary text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg"
            >
              <span className="text-2xl mr-3">{lang.flag}</span>
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
