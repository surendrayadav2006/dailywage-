import { t } from '../translations'

export default function WorkerJobsScreen({ language, onSelectJob, onGoHome }) {
  const jobs = [
    { id: 1, icon: '🏠', title: 'घर की सफाई', wage: '₹500', time: '4 घंटे', location: '2 किमी दूर' },
    { id: 2, icon: '🚗', title: 'डिलीवरी', wage: '₹400', time: '3 घंटे', location: '1 किमी दूर' },
    { id: 3, icon: '🛠️', title: 'मरम्मत कार्य', wage: '₹600', time: '5 घंटे', location: '3 किमी दूर' },
    { id: 4, icon: '📦', title: 'पैकिंग', wage: '₹350', time: '2 घंटे', location: '0.5 किमी दूर' },
    { id: 5, icon: '🧹', title: 'बगीचे की सफाई', wage: '₹450', time: '3 घंटे', location: '2.5 किमी दूर' },
    { id: 6, icon: '👷', title: 'निर्माण सहायता', wage: '₹700', time: '6 घंटे', location: '4 किमी दूर' },
  ]

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onGoHome}
            className="bg-white text-primary font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition"
          >
            ← {t(language, 'back')}
          </button>
          <h1 className="text-2xl font-bold text-white">{t(language, 'nearbyJobs')}</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <button
              key={job.id}
              onClick={() => onSelectJob(job)}
              className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition transform hover:scale-105 text-left"
            >
              <div className="text-5xl mb-3">{job.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{job.title}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p>💰 {job.wage}</p>
                <p>⏱️ {job.time}</p>
                <p>📍 {job.location}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
