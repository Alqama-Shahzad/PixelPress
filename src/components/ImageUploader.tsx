import { useCallback, useState } from 'react'
import type { ImageFile } from '../types.ts'

interface ImageUploaderProps {
    onImagesUpload: (images: ImageFile[], errors?: string[]) => void
    onError?: (message: string, type: 'upload') => void
}

const ImageUploader = ({ onImagesUpload, onError }: ImageUploaderProps) => {
    const [isDragOver, setIsDragOver] = useState(false)

    const processFiles = useCallback((files: FileList) => {
        try {
            const allFiles = Array.from(files)
            const errors: string[] = []
            
            // Validate file types
            const imageFiles = allFiles.filter(file => {
                if (!file.type.startsWith('image/')) {
                    errors.push(`"${file.name}" is not a valid image file`)
                    return false
                }
                return true
            })

            // Check file size limits (50MB per file, min 1KB)
            const validSizeFiles = imageFiles.filter(file => {
                const maxSize = 50 * 1024 * 1024 // 50MB
                const minSize = 1024 // 1KB
                
                if (file.size > maxSize) {
                    const fileSize = (file.size / (1024 * 1024)).toFixed(1)
                    errors.push(`"${file.name}" is too large (${fileSize}MB). Maximum size is 50MB.`)
                    return false
                }
                
                if (file.size < minSize) {
                    errors.push(`"${file.name}" is too small. Minimum size is 1KB.`)
                    return false
                }
                
                return true
            })

            // Limit to 20 images
            const limitedFiles = validSizeFiles.slice(0, 20)
            if (validSizeFiles.length > 20) {
                errors.push(`Only the first 20 images were uploaded (${validSizeFiles.length} selected)`)
            }

            if (limitedFiles.length === 0) {
                if (errors.length === 0) {
                    errors.push('No valid image files found')
                }
                onImagesUpload([], errors)
                return
            }

            const processedImages: ImageFile[] = limitedFiles.map(file => {
                try {
                    return {
                        id: crypto.randomUUID(),
                        file,
                        preview: URL.createObjectURL(file),
                        originalSize: file.size,
                        processingStatus: 'pending'
                    }
                } catch (error) {
                    errors.push(`Failed to process "${file.name}"`)
                    return null
                }
            }).filter(Boolean) as ImageFile[]

            onImagesUpload(processedImages, errors.length > 0 ? errors : undefined)
        } catch (error) {
            onError?.('Failed to process uploaded files. Please try again.', 'upload')
        }
    }, [onImagesUpload, onError])

    const handleDrop = useCallback((e: React.DragEvent) => {
        try {
            e.preventDefault()
            setIsDragOver(false)

            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                processFiles(e.dataTransfer.files)
            } else {
                onError?.('No files were dropped. Please try again.', 'upload')
            }
        } catch (error) {
            onError?.('Failed to handle dropped files. Please try again.', 'upload')
        }
    }, [processFiles, onError])

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
    }, [])

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            if (e.target.files && e.target.files.length > 0) {
                processFiles(e.target.files)
            } else {
                onError?.('No files were selected. Please try again.', 'upload')
            }
            // Reset the input value to allow selecting the same files again
            e.target.value = ''
        } catch (error) {
            onError?.('Failed to handle selected files. Please try again.', 'upload')
        }
    }, [processFiles, onError])

    return (
        <div
            className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 group ${isDragOver
                ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 scale-[1.02] shadow-lg'
                : 'border-gray-300 hover:border-blue-400 hover:bg-gradient-to-br hover:from-gray-50 hover:to-blue-50'
                }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
        >
            <div className="space-y-6">
                <div className={`text-7xl transition-all duration-300 ${isDragOver ? 'scale-110 animate-pulse' : 'group-hover:scale-105'}`}>
                    {isDragOver ? '📤' : '📁'}
                </div>
                <div className="space-y-2">
                    <p className="text-xl font-semibold text-gray-800">
                        {isDragOver ? 'Drop your images here!' : 'Drag and drop your images here'}
                    </p>
                    <p className="text-gray-600">
                        or click to select files (up to 20 images, 1KB - 50MB each)
                    </p>
                </div>
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                />
                <label
                    htmlFor="file-upload"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg font-medium"
                >
                    <span>📷</span>
                    Select Images
                </label>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        JPG
                    </span>
                    <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        PNG
                    </span>
                    <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        WebP
                    </span>
                    <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        AVIF
                    </span>
                </div>
            </div>
            
            {/* Animated border effect */}
            <div className={`absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none ${isDragOver ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-20 animate-pulse"></div>
            </div>
        </div>
    )
}

export default ImageUploader