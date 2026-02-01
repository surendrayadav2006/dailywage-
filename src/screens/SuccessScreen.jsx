import { t } from '../translations'

export default function SuccessScreen({ language, onGoHome }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="text-7xl mb-6 animate-bounce">✅</div>
        <h1 className="text-3xl font-bold text-success mb-2">
          {t(language, 'success')}
        </h1>
        <p className="text-gray-600 mb-8">
          {t(language, 'jobPosted')}
        </p>

        <div className="bg-green-50 p-4 rounded-lg mb-8 text-left">
          <p className="text-gray-700">
            ✓ कार्मिकों को आपकी नौकरी दिख जाएगी
          </p>
          <p className="text-gray-700">
            ✓ वे सीधे आपको कॉल करेंगे
          </p>
          <p className="text-gray-700">
            ✓ आप तुरंत काम शुरू कर सकते हैं
          </p>
        </div>

        <button
          onClick={onGoHome}
          className="w-full bg-primary hover:bg-secondary text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg"
        >
          🏠 {t(language, 'home')}
        </button>
      </div>
    </div>
  )
}
