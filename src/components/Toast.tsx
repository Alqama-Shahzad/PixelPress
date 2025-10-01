import React, { useEffect, useState } from 'react'
import type { ErrorInfo } from '../types'

interface ToastProps {
  error: ErrorInfo
  onClose: (id: string) => void
}

const Toast: React.FC<ToastProps> = ({ error, onClose }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => onClose(error.id), 300)
    }, 5000)

    return () => clearTimeout(timer)
  }, [error.id, onClose])

  const getIcon = () => {
    switch (error.type) {
      case 'upload': return '📤'
      case 'processing': return '⚙️'
      case 'download': return '⬇️'
      default: return '⚠️'
    }
  }

  const getColorClasses = () => {
    return 'bg-red-500 border-red-600'
  }

  return (
    <div
      className={`max-w-sm w-full transform transition-all duration-300 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className={`${getColorClasses()} text-white rounded-xl shadow-lg border p-4`}>
        <div className="flex items-start gap-3">
          <span className="text-xl flex-shrink-0">{getIcon()}</span>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">
              {error.type.charAt(0).toUpperCase() + error.type.slice(1)} Error
            </p>
            <p className="text-sm opacity-90 mt-1 break-words">
              {error.message}
            </p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(() => onClose(error.id), 300)
            }}
            className="text-white hover:text-gray-200 transition-colors duration-200 flex-shrink-0"
          >
            <span className="text-lg">×</span>
          </button>
        </div>
      </div>
    </div>
  )
}

interface ToastContainerProps {
  errors: ErrorInfo[]
  onRemoveError: (id: string) => void
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ errors, onRemoveError }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
      {errors.map((error) => (
        <div key={error.id} className="pointer-events-auto">
          <Toast error={error} onClose={onRemoveError} />
        </div>
      ))}
    </div>
  )
}

export default Toast