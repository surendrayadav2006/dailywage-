import { t } from '../translations'

export default function HomeScreen({ language, onSelectRole, onChangeLanguage }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="text-6xl mb-6">💼</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Daily Wage</h1>
        <p className="text-gray-600 mb-8">Work & Connect</p>

        <div className="space-y-4 mb-8">
          <button
            onClick={() => onSelectRole('worker')}
            className="w-full bg-success hover:bg-green-600 text-white font-bold py-6 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg flex items-center justify-center gap-3"
          >
            <span className="text-3xl">👤</span>
            {t(language, 'needWork')}
          </button>

          <button
            onClick={() => onSelectRole('employer')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-6 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg flex items-center justify-center gap-3"
          >
            <span className="text-3xl">👨‍💼</span>
            {t(language, 'needWorker')}
          </button>
        </div>

        <button
          onClick={onChangeLanguage}
          className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-300 text-sm"
        >
          🌍 {t(language, 'changeLanguage')}
        </button>
      </div>
    </div>
  )
}
