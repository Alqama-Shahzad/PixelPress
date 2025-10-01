import { useState, useCallback, useEffect, useRef } from 'react'
import ImageUploader from '../components/ImageUploader'
import ImageGallery from '../components/ImageGallery'
import ProcessingOptions from '../components/ProcessingOptions'
import DownloadSection from '../components/DownloadSection'
import ErrorBoundary from '../components/ErrorBoundary'
import type { ImageFile, ProcessingOptions as ProcessingOptionsType, ErrorInfo } from '../types.ts'

interface HomeProps {
  errors: ErrorInfo[]
  onAddError: (message: string, type: ErrorInfo['type']) => void
}

const Home = ({ errors, onAddError }: HomeProps) => {
  const [images, setImages] = useState<ImageFile[]>([])
  const [processingOptions, setProcessingOptions] = useState<ProcessingOptionsType>({
    type: 'both',
    quality: 0.8,
    format: 'jpeg'
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [processingSingle, setProcessingSingle] = useState<string | null>(null)
  const imagesRef = useRef<ImageFile[]>([])

  // Keep ref in sync with state
  useEffect(() => {
    imagesRef.current = images
  }, [images])

  const handleImagesUpload = useCallback((newImages: ImageFile[], uploadErrors?: string[]) => {
    try {
      setImages(prev => [...prev, ...newImages])
      
      // Show upload errors if any
      uploadErrors?.forEach(errorMessage => {
        onAddError(errorMessage, 'upload')
      })
    } catch (error) {
      onAddError('Failed to upload images. Please try again.', 'upload')
    }
  }, [onAddError])

  const handleRemoveImage = useCallback((id: string) => {
    try {
      setImages(prev => {
        const imageToRemove = prev.find(img => img.id === id)
        if (imageToRemove) {
          // Clean up Object URLs to prevent memory leaks
          URL.revokeObjectURL(imageToRemove.preview)
          if (imageToRemove.processedPreview) {
            URL.revokeObjectURL(imageToRemove.processedPreview)
          }
        }
        return prev.filter(img => img.id !== id)
      })
    } catch (error) {
      onAddError('Failed to remove image. Please try again.', 'general')
    }
  }, [onAddError])

  const handleClearAll = useCallback(() => {
    try {
      // Clean up all Object URLs before clearing
      images.forEach(image => {
        URL.revokeObjectURL(image.preview)
        if (image.processedPreview) {
          URL.revokeObjectURL(image.processedPreview)
        }
      })
      setImages([])
      setProcessingProgress(0)
    } catch (error) {
      onAddError('Failed to clear images. Please refresh the page.', 'general')
    }
  }, [images, onAddError])

  const handleProcessSingle = useCallback(async (imageId: string) => {
    try {
      setProcessingSingle(imageId)
      
      // Update image status to processing
      setImages(prev => prev.map(img => 
        img.id === imageId 
          ? { ...img, processingStatus: 'processing' as const }
          : img
      ))

      // Simulate processing (this will be handled by DownloadSection)
      // The actual processing logic is in DownloadSection component
      
    } catch (error) {
      onAddError('Failed to process image. Please try again.', 'processing')
      setProcessingSingle(null)
    }
  }, [onAddError])

  const handleSingleProcessingEnd = useCallback(() => {
    setProcessingSingle(null)
  }, [])

  // Cleanup all Object URLs when component unmounts
  useEffect(() => {
    return () => {
      imagesRef.current.forEach(image => {
        URL.revokeObjectURL(image.preview)
        if (image.processedPreview) {
          URL.revokeObjectURL(image.processedPreview)
        }
      })
    }
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
          <span className="text-2xl">🖼️</span>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
          PixelPress
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          Compress and convert your images with ease using modern web technology
        </p>
      </header>

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Upload Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600">📤</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">Upload Images</h2>
          </div>
          <ErrorBoundary fallback={
            <div className="text-center p-8 bg-red-50 rounded-xl border border-red-200">
              <span className="text-2xl mb-2 block">⚠️</span>
              <p className="text-red-700">Upload component failed to load. Please refresh the page.</p>
            </div>
          }>
            <ImageUploader onImagesUpload={handleImagesUpload} onError={onAddError} />
          </ErrorBoundary>
        </div>

        {images.length > 0 && (
          <>
            {/* Image Gallery */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: '0.1s'}}>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600">🖼️</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-800">
                    Images ({images.length}/20)
                  </h2>
                </div>
                <button
                  onClick={handleClearAll}
                  className="px-4 py-2 text-red-600 hover:text-white hover:bg-red-500 rounded-xl transition-all duration-200 hover:scale-105 border border-red-200 hover:border-red-500"
                >
                  Clear All
                </button>
              </div>
              <ErrorBoundary fallback={
                <div className="text-center p-8 bg-red-50 rounded-xl border border-red-200">
                  <span className="text-2xl mb-2 block">⚠️</span>
                  <p className="text-red-700">Gallery failed to load. Please refresh the page.</p>
                </div>
              }>
                <ImageGallery
                  images={images}
                  onRemoveImage={handleRemoveImage}
                  onProcessSingle={handleProcessSingle}
                  processingOptions={processingOptions}
                />
              </ErrorBoundary>
            </div>

            {/* Processing Options */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600">⚙️</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">Processing Options</h2>
              </div>
              <ErrorBoundary fallback={
                <div className="text-center p-8 bg-red-50 rounded-xl border border-red-200">
                  <span className="text-2xl mb-2 block">⚠️</span>
                  <p className="text-red-700">Processing options failed to load. Please refresh the page.</p>
                </div>
              }>
                <ProcessingOptions
                  options={processingOptions}
                  onOptionsChange={setProcessingOptions}
                />
              </ErrorBoundary>
            </div>

            {/* Download Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300 animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <span className="text-indigo-600">⬇️</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">Download</h2>
              </div>
              <ErrorBoundary fallback={
                <div className="text-center p-8 bg-red-50 rounded-xl border border-red-200">
                  <span className="text-2xl mb-2 block">⚠️</span>
                  <p className="text-red-700">Download section failed to load. Please refresh the page.</p>
                </div>
              }>
                <DownloadSection
                  images={images}
                  processingOptions={processingOptions}
                  isProcessing={isProcessing}
                  processingProgress={processingProgress}
                  onProcessingStart={() => setIsProcessing(true)}
                  onProcessingEnd={() => setIsProcessing(false)}
                  onProgressUpdate={setProcessingProgress}
                  onImagesUpdate={setImages}
                  onError={onAddError}
                  processingSingle={processingSingle}
                  onSingleProcessingEnd={handleSingleProcessingEnd}
                />
              </ErrorBoundary>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Home