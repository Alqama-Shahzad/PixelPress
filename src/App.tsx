import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import ErrorBoundary from './components/ErrorBoundary'
import { ToastContainer } from './components/Toast'
import type { ErrorInfo } from './types.ts'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home')
  const [errors, setErrors] = useState<ErrorInfo[]>([])

  const addError = useCallback((message: string, type: ErrorInfo['type'] = 'general') => {
    const error: ErrorInfo = {
      id: crypto.randomUUID(),
      message,
      type,
      timestamp: Date.now()
    }
    setErrors(prev => [...prev, error])
  }, [])

  const removeError = useCallback((id: string) => {
    setErrors(prev => prev.filter(error => error.id !== id))
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {/* Navigation */}
        <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />

        {/* Main Content */}
        <main>
          {currentPage === 'home' && (
            <Home errors={errors} onAddError={addError} />
          )}
          {currentPage === 'about' && (
            <About onNavigateHome={() => setCurrentPage('home')} />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white py-12 mt-16">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl mb-4">
                <span className="text-xl">🖼️</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                PixelPress
              </h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                Professional image compression and conversion tool built with modern web technology
              </p>

              <div className="flex justify-center items-center space-x-2 text-sm text-gray-500">
                <span>Made with</span>
                <span className="text-red-400 animate-pulse">❤️</span>
                <span>by</span>
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200 hover:underline"
                >
                  Alqama_Dev
                </a>
                <span>using</span>
                <span className="text-blue-400 font-semibold">React</span>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-800">
                <div className="flex justify-center space-x-6 text-xs text-gray-500">
                  <span>© 2025 PixelPress</span>
                  <span>•</span>
                  <span>Fast & Secure</span>
                  <span>•</span>
                  <span>Client-Side Processing</span>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Toast Notifications */}
        <ToastContainer errors={errors} onRemoveError={removeError} />
      </div>
    </ErrorBoundary>
  )
}

export default App
