import type { ProcessingOptions as ProcessingOptionsType } from '../types.ts'

interface ProcessingOptionsProps {
  options: ProcessingOptionsType
  onOptionsChange: (options: ProcessingOptionsType) => void
}

const ProcessingOptions = ({ options, onOptionsChange }: ProcessingOptionsProps) => {
  const handleTypeChange = (type: 'compression' | 'format' | 'both') => {
    onOptionsChange({ ...options, type })
  }

  const handleQualityChange = (quality: number) => {
    onOptionsChange({ ...options, quality })
  }

  const handleFormatChange = (format: 'jpeg' | 'png' | 'webp' | 'avif') => {
    onOptionsChange({ ...options, format })
  }

  const formatIcons = {
    jpeg: '📷',
    png: '🖼️',
    webp: '🌐',
    avif: '⚡'
  }

  const formatDescriptions = {
    jpeg: 'Best for photos, smaller files',
    png: 'Best for graphics with transparency',
    webp: 'Modern format, excellent compression',
    avif: 'Next-gen format, best compression'
  }

  return (
    <div className="space-y-8">
      {/* Processing Type */}
      <div className="animate-slide-up">
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          Processing Type
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleTypeChange('compression')}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
              options.type === 'compression'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md'
            }`}
          >
            <span className="text-xl">🗜️</span>
            <span className="font-medium">Compression Only</span>
          </button>
          <button
            onClick={() => handleTypeChange('format')}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
              options.type === 'format'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md'
            }`}
          >
            <span className="text-xl">🔄</span>
            <span className="font-medium">Format Change Only</span>
          </button>
          <button
            onClick={() => handleTypeChange('both')}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
              options.type === 'both'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-600 shadow-lg'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400 hover:shadow-md'
            }`}
          >
            <span className="text-xl">⚡</span>
            <span className="font-medium">Compress + Convert</span>
          </button>
        </div>
      </div>

      {/* Quality Slider (for compression and both) */}
      {(options.type === 'compression' || options.type === 'both') && (
        <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
          <label className="block text-lg font-semibold text-gray-800 mb-4">
            Compression Quality: 
            <span className="ml-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
              {Math.round(options.quality * 100)}%
            </span>
          </label>
          <div className="relative">
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={options.quality}
              onChange={(e) => handleQualityChange(parseFloat(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-red-200 via-yellow-200 to-green-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-3">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                Lower quality (smaller file)
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                Higher quality (larger file)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Processing Summary */}
      <div className="animate-slide-up bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200" style={{animationDelay: '0.15s'}}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">
            {options.type === 'compression' && '🗜️'}
            {options.type === 'format' && '🔄'}
            {options.type === 'both' && '⚡'}
          </span>
          <h3 className="font-semibold text-gray-800">
            {options.type === 'compression' && 'Compression Mode'}
            {options.type === 'format' && 'Format Conversion Mode'}
            {options.type === 'both' && 'Compression + Conversion Mode'}
          </h3>
        </div>
        <p className="text-sm text-gray-600">
          {options.type === 'compression' && `Compress images to ${Math.round(options.quality * 100)}% quality while keeping original format`}
          {options.type === 'format' && `Convert images to ${options.format.toUpperCase()} format with minimal quality loss`}
          {options.type === 'both' && `Compress to ${Math.round(options.quality * 100)}% quality AND convert to ${options.format.toUpperCase()} format`}
        </p>
      </div>

      {/* Format Selection */}
      <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          Output Format
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(['jpeg', 'png', 'webp', 'avif'] as const).map((format) => (
            <button
              key={format}
              onClick={() => handleFormatChange(format)}
              className={`group relative p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                options.format === format
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md'
              }`}
            >
              <div className="text-2xl mb-2">{formatIcons[format]}</div>
              <div className="font-bold text-sm">{format.toUpperCase()}</div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                {formatDescriptions[format]}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProcessingOptions