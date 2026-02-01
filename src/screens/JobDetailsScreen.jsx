import { t } from '../translations'

export default function JobDetailsScreen({ job, language, onGoHome }) {
  const handleCall = () => {
    // In a real app, this would trigger a call
    alert('इस नौकरी के लिए नियोक्ता को कॉल किया जा रहा है...')
  }

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-md mx-auto">
        <button
          onClick={onGoHome}
          className="bg-white text-primary font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition mb-6"
        >
          ← {t(language, 'back')}
        </button>

        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="text-8xl mb-6">{job.icon}</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{job.title}</h1>

          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-6 mb-6">
            <p className="text-5xl font-bold">{job.wage}</p>
            <p className="text-sm opacity-90">{t(language, 'wage')}</p>
          </div>

          <div className="space-y-4 mb-8 text-left">
            <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
              <span className="text-2xl">⏱️</span>
              <div>
                <p className="text-gray-600 text-sm">{t(language, 'time')}</p>
                <p className="text-gray-800 font-bold">{job.time}</p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-gray-600 text-sm">{t(language, 'location')}</p>
                <p className="text-gray-800 font-bold">{job.location}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleCall}
            className="w-full bg-success hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg flex items-center justify-center gap-2"
          >
            <span className="text-2xl">📞</span>
            {t(language, 'callEmployer')}
          </button>
        </div>
      </div>
    </div>
  )
}
