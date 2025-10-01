
import type { ImageFile } from '../types.ts'

interface ImageGalleryProps {
  images: ImageFile[]
  onRemoveImage: (id: string) => void
  onProcessSingle?: (imageId: string) => void
  processingOptions?: {
    type: 'compression' | 'format' | 'both'
    quality: number
    format: 'jpeg' | 'png' | 'webp' | 'avif'
  }
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const ImageGallery = ({ images, onRemoveImage, onProcessSingle, processingOptions }: ImageGalleryProps) => {

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {images.map((image, index) => (
        <div 
          key={image.id} 
          className="relative group animate-slide-up hover:scale-105 transition-all duration-300"
          style={{animationDelay: `${index * 0.1}s`}}
        >
          <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
            <img
              src={image.preview}
              alt={image.file.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          
          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200">
            {/* Process single button */}
            {onProcessSingle && image.processingStatus !== 'processing' && image.processingStatus !== 'completed' && (
              <button
                onClick={() => onProcessSingle(image.id)}
                className="w-8 h-8 bg-green-500/90 backdrop-blur-sm text-white rounded-full hover:bg-green-600 hover:scale-110 flex items-center justify-center text-sm shadow-lg transition-all duration-200"
                title={`Process with ${processingOptions?.type === 'both' ? 'compression + format change' : processingOptions?.type}`}
              >
                ⚡
              </button>
            )}
            {/* Remove button */}
            <button
              onClick={() => onRemoveImage(image.id)}
              className="w-8 h-8 bg-red-500/90 backdrop-blur-sm text-white rounded-full hover:bg-red-600 hover:scale-110 flex items-center justify-center text-sm shadow-lg transition-all duration-200"
            >
              ×
            </button>
          </div>
          
          {/* Processing status indicator */}
          {image.processingStatus === 'processing' && (
            <div className="absolute top-3 left-3 w-6 h-6 bg-blue-500/90 backdrop-blur-sm rounded-full flex items-center justify-center">
              <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          {image.processingStatus === 'completed' && image.processedSize && (
            <div className="absolute top-3 left-3 w-6 h-6 bg-green-500/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          )}
          {image.processingStatus === 'failed' && (
            <div className="absolute top-3 left-3 w-6 h-6 bg-red-500/90 backdrop-blur-sm rounded-full flex items-center justify-center" title={image.error}>
              <span className="text-white text-xs">⚠</span>
            </div>
          )}
          
          {/* Image info */}
          <div className="mt-3 space-y-2 p-2">
            <p className="text-sm font-medium text-gray-800 truncate" title={image.file.name}>
              {image.file.name}
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-600">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  {formatFileSize(image.originalSize)}
                </span>
                {image.processedSize && (
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    {formatFileSize(image.processedSize)}
                  </span>
                )}
              </div>
              {image.processingStatus === 'failed' && image.error && (
                <div className="flex items-center justify-center">
                  <span className="text-xs px-2 py-1 rounded-full font-medium bg-red-100 text-red-700" title={image.error}>
                    ⚠ Failed
                  </span>
                </div>
              )}
              {image.processedSize && image.processingStatus === 'completed' && (
                <div className="flex items-center justify-center">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    image.processedSize < image.originalSize 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {image.processedSize < image.originalSize ? '↓' : '↑'} 
                    {Math.round(((image.originalSize - image.processedSize) / image.originalSize) * 100)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ImageGallery