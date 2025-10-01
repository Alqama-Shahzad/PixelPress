import { useState } from 'react'

interface NavbarProps {
  currentPage: 'home' | 'about'
  onPageChange: (page: 'home' | 'about') => void
}

const Navbar = ({ currentPage, onPageChange }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-lg">🖼️</span>
            </div>
            <h1 className="!text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              PixelPress
            </h1>
          </div>

          {/* Desktop Navigation - Moved to Right */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onPageChange('home')}
              className={`relative font-medium transition-all duration-200 !bg-transparent !border-none !p-0 !rounded-none !outline-none focus:!outline-none ${
                currentPage === 'home'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Home
              {currentPage === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-blue-600 rounded-full nav-indicator"></div>
              )}
            </button>
            
            <button
              onClick={() => onPageChange('about')}
              className={`relative font-medium transition-all duration-200 !bg-transparent !border-none !p-0 !rounded-none !outline-none focus:!outline-none ${
                currentPage === 'about'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              About
              {currentPage === 'about' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-blue-600 rounded-full nav-indicator"></div>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden !p-2 text-gray-600 hover:text-blue-600 transition-all duration-200 !bg-transparent !border-none !rounded-none !outline-none focus:!outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200/50 animate-slide-down">
            <div className="space-y-4">
              <button
                onClick={() => {
                  onPageChange('home')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full text-left !px-4 !py-2 font-medium transition-all duration-200 !bg-transparent !border-none !rounded-none !outline-none focus:!outline-none ${
                  currentPage === 'home'
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Home
              </button>
              
              <button
                onClick={() => {
                  onPageChange('about')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full text-left !px-4 !py-2 font-medium transition-all duration-200 !bg-transparent !border-none !rounded-none !outline-none focus:!outline-none ${
                  currentPage === 'about'
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                About
              </button>

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar