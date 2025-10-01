export interface ImageFile {
  id: string
  file: File
  preview: string
  originalSize: number
  processedFile?: File
  processedSize?: number
  processedPreview?: string
  error?: string
  processingStatus?: 'pending' | 'processing' | 'completed' | 'failed'
}

export interface ProcessingOptions {
  type: 'compression' | 'format' | 'both'
  quality: number // 0.1 to 1.0 for compression
  format: 'jpeg' | 'png' | 'webp' | 'avif'
}

export interface ProcessingProgress {
  current: number
  total: number
  percentage: number
}

export interface ErrorInfo {
  id: string
  message: string
  type: 'upload' | 'processing' | 'download' | 'general'
  timestamp: number
}

export interface AppError {
  message: string
  stack?: string
  componentStack?: string
}