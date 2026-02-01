import { useState } from 'react'
import LanguageScreen from './screens/LanguageScreen'
import HomeScreen from './screens/HomeScreen'
import WorkerJobsScreen from './screens/WorkerJobsScreen'
import JobDetailsScreen from './screens/JobDetailsScreen'
import JobProviderForm from './screens/JobProviderForm'
import SuccessScreen from './screens/SuccessScreen'

export default function App() {
  const [language, setLanguage] = useState(null)
  const [currentScreen, setCurrentScreen] = useState('home')
  const [selectedJob, setSelectedJob] = useState(null)

  const handleLanguageSelect = (lang) => {
    setLanguage(lang)
    setCurrentScreen('home')
  }

  const handleGoHome = () => {
    setCurrentScreen('home')
    setSelectedJob(null)
  }

  if (!language) {
    return <LanguageScreen onSelectLanguage={handleLanguageSelect} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-secondary">
      {currentScreen === 'home' && (
        <HomeScreen
          language={language}
          onSelectRole={(role) => {
            if (role === 'worker') setCurrentScreen('workerJobs')
            else setCurrentScreen('providerForm')
          }}
          onChangeLanguage={() => setLanguage(null)}
        />
      )}

      {currentScreen === 'workerJobs' && (
        <WorkerJobsScreen
          language={language}
          onSelectJob={(job) => {
            setSelectedJob(job)
            setCurrentScreen('jobDetails')
          }}
          onGoHome={handleGoHome}
        />
      )}

      {currentScreen === 'jobDetails' && selectedJob && (
        <JobDetailsScreen
          job={selectedJob}
          language={language}
          onGoHome={handleGoHome}
        />
      )}

      {currentScreen === 'providerForm' && (
        <JobProviderForm
          language={language}
          onGoHome={handleGoHome}
          onSuccess={() => setCurrentScreen('success')}
        />
      )}

      {currentScreen === 'success' && (
        <SuccessScreen
          language={language}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  )
}
