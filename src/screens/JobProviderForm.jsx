import { useState } from 'react'
import { t } from '../translations'

export default function JobProviderForm({ language, onGoHome, onSuccess }) {
  const [formData, setFormData] = useState({
    jobTitle: '',
    description: '',
    wage: '',
    hours: '',
    location: '',
    phoneNumber: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.jobTitle && formData.wage && formData.phoneNumber) {
      onSuccess()
    } else {
      alert('कृपया सभी आवश्यक फ़ील्ड भरें')
    }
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

        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {t(language, 'postJob')}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'jobTitle')} *
              </label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="उदा: घर की सफाई"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'description')}
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="काम का विवरण..."
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'wage')} *
              </label>
              <input
                type="text"
                name="wage"
                value={formData.wage}
                onChange={handleChange}
                placeholder="उदा: ₹500"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'hours')}
              </label>
              <input
                type="text"
                name="hours"
                value={formData.hours}
                onChange={handleChange}
                placeholder="उदा: 4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'location')}
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="उदा: सेक्टर 5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                {t(language, 'phoneNumber')} *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="उदा: 9876543210"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-success hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 text-lg mt-6"
            >
              ✓ {t(language, 'submit')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
