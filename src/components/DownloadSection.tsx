import { useState, useCallback, useEffect } from 'react'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import imageCompression from 'browser-image-compression'
import type { ImageFile, ProcessingOptions } from '../types.ts'

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

interface DownloadSectionProps {
    images: ImageFile[]
    processingOptions: ProcessingOptions
    isProcessing: boolean
    processingProgress: number
    onProcessingStart: () => void
    onProcessingEnd: () => void
    onProgressUpdate: (progress: number) => void
    onImagesUpdate: (images: ImageFile[]) => void
    onError?: (message: string, type: 'processing' | 'download') => void
    processingSingle?: string | null
    onSingleProcessingEnd?: () => void
}

const DownloadSection = ({
    images,
    processingOptions,
    isProcessing,
    processingProgress,
    onProcessingStart,
    onProcessingEnd,
    onProgressUpdate,
    onImagesUpdate,
    onError,
    processingSingle,
    onSingleProcessingEnd
}: DownloadSectionProps) => {
    const [processedImages, setProcessedImages] = useState<ImageFile[]>([])
    const [processingStats, setProcessingStats] = useState({
        startTime: 0,
        processedCount: 0,
        averageTime: 0
    })

    // Performance monitoring
    const updateProcessingStats = useCallback((completed: number, startTime: number) => {
        const elapsed = Date.now() - startTime
        const averageTime = completed > 0 ? elapsed / completed : 0
        
        setProcessingStats({
            startTime,
            processedCount: completed,
            averageTime
        })
    }, [])

    // Clean up Object URLs when component unmounts - removed to prevent premature cleanup

    // Image size validation helper
    const validateImageSize = (file: File): { isValid: boolean; error?: string } => {
        const maxSize = 50 * 1024 * 1024 // 50MB
        const minSize = 1024 // 1KB
        
        if (file.size > maxSize) {
            return { isValid: false, error: `File too large (${formatFileSize(file.size)}). Maximum size is 50MB.` }
        }
        
        if (file.size < minSize) {
            return { isValid: false, error: `File too small (${formatFileSize(file.size)}). Minimum size is 1KB.` }
        }
        
        return { isValid: true }
    }

    const processImage = async (imageFile: ImageFile): Promise<ImageFile> => {
        try {
            // Validate file
            if (!imageFile.file || imageFile.file.size === 0) {
                throw new Error('Invalid file')
            }

            // Validate image size
            const sizeValidation = validateImageSize(imageFile.file)
            if (!sizeValidation.isValid) {
                throw new Error(sizeValidation.error)
            }

            // Determine what processing to do based on type
            let processedFile: File = imageFile.file

            if (processingOptions.type === 'format') {
                // Format change only - minimal compression to change format
                const formatOptions = {
                    useWebWorker: true,
                    fileType: `image/${processingOptions.format}` as any,
                    maxSizeMB: imageFile.file.size / (1024 * 1024) + 1, // Allow slightly larger to preserve quality
                    maxWidthOrHeight: 8192, // High resolution
                    initialQuality: 0.95, // High quality for format change
                }
                processedFile = await imageCompression(imageFile.file, formatOptions)
            } else if (processingOptions.type === 'compression') {
                // Compression only - keep original format but compress
                const compressionOptions = {
                    useWebWorker: true,
                    fileType: imageFile.file.type as any,
                    maxSizeMB: Math.max(0.5, imageFile.file.size / (1024 * 1024) * processingOptions.quality),
                    maxWidthOrHeight: 4096,
                    initialQuality: processingOptions.quality,
                }
                processedFile = await imageCompression(imageFile.file, compressionOptions)
            } else if (processingOptions.type === 'both') {
                // Both compression and format change
                const getCompressionOptions = () => {
                    const baseOptions = {
                        useWebWorker: true,
                        fileType: `image/${processingOptions.format}` as any,
                    }

                    switch (processingOptions.format) {
                        case 'avif':
                            return {
                                ...baseOptions,
                                maxSizeMB: Math.max(0.5, imageFile.file.size / (1024 * 1024) * 0.3),
                                maxWidthOrHeight: 2048,
                                initialQuality: Math.min(0.8, processingOptions.quality),
                                alwaysKeepResolution: false,
                            }
                        case 'webp':
                            return {
                                ...baseOptions,
                                maxSizeMB: Math.max(1, imageFile.file.size / (1024 * 1024) * 0.5),
                                maxWidthOrHeight: 3072,
                                initialQuality: processingOptions.quality,
                            }
                        case 'jpeg':
                            return {
                                ...baseOptions,
                                maxSizeMB: Math.max(1, imageFile.file.size / (1024 * 1024) * 0.7),
                                maxWidthOrHeight: 4096,
                                initialQuality: processingOptions.quality,
                            }
                        case 'png':
                            return {
                                ...baseOptions,
                                maxSizeMB: Math.max(2, imageFile.file.size / (1024 * 1024) * 0.8),
                                maxWidthOrHeight: 4096,
                                initialQuality: processingOptions.quality,
                            }
                        default:
                            return {
                                ...baseOptions,
                                maxSizeMB: 10,
                                maxWidthOrHeight: 4096,
                                initialQuality: processingOptions.quality,
                            }
                    }
                }
                const options = getCompressionOptions()
                processedFile = await imageCompression(imageFile.file, options)
            }

            const compressedFile = processedFile

            if (!compressedFile || compressedFile.size === 0) {
                throw new Error('Compression failed - empty result')
            }

            return {
                ...imageFile,
                processedFile: compressedFile,
                processedSize: compressedFile.size,
                processedPreview: URL.createObjectURL(compressedFile),
                processingStatus: 'completed',
                error: undefined
            }
        } catch (error) {
            console.error(`Error processing image "${imageFile.file.name}":`, error)
            const errorMessage = error instanceof Error ? error.message : 'Unknown error'

            return {
                ...imageFile,
                processingStatus: 'failed',
                error: `Failed to process: ${errorMessage}`
            }
        }
    }

    // Parallel processing with concurrency control and performance monitoring
    const processImagesInParallel = async (imagesToProcess: ImageFile[], maxConcurrency: number = 3) => {
        const results: ImageFile[] = []
        let completed = 0
        const startTime = Date.now()
        
        // Determine optimal concurrency based on image sizes and available memory
        const totalSize = imagesToProcess.reduce((sum, img) => sum + img.file.size, 0)
        const avgSize = totalSize / imagesToProcess.length
        const optimalConcurrency = avgSize > 5 * 1024 * 1024 ? 2 : maxConcurrency // Reduce concurrency for large images
        
        // Process images in batches to control memory usage
        for (let i = 0; i < imagesToProcess.length; i += optimalConcurrency) {
            const batch = imagesToProcess.slice(i, i + optimalConcurrency)
            
            // Update status to processing for current batch
            const updatedImages = images.map(img => {
                const batchImage = batch.find(b => b.id === img.id)
                return batchImage ? { ...img, processingStatus: 'processing' as const } : img
            })
            onImagesUpdate(updatedImages)
            
            // Process batch in parallel with individual timing
            const batchPromises = batch.map(async (imageFile) => {
                const imageStartTime = Date.now()
                try {
                    const result = await processImage(imageFile)
                    const processingTime = Date.now() - imageStartTime
                    console.log(`Processed ${imageFile.file.name} in ${processingTime}ms`)
                    return result
                } catch (error) {
                    return {
                        ...imageFile,
                        processingStatus: 'failed' as const,
                        error: 'Processing failed unexpectedly'
                    }
                }
            })
            
            const batchResults = await Promise.all(batchPromises)
            results.push(...batchResults)
            
            completed += batch.length
            const progress = (completed / imagesToProcess.length) * 100
            onProgressUpdate(progress)
            updateProcessingStats(completed, startTime)
            
            // Update images with batch results
            const finalImages = images.map(img => {
                const processedImage = batchResults.find(result => result.id === img.id)
                return processedImage || img
            })
            onImagesUpdate(finalImages)
            
            // Small delay between batches to prevent UI blocking
            if (i + optimalConcurrency < imagesToProcess.length) {
                await new Promise(resolve => setTimeout(resolve, 10))
            }
        }
        
        return results
    }

    const handleProcessImages = useCallback(async () => {
        try {
            onProcessingStart()
            onProgressUpdate(0)

            // Clean up previous processed images' Object URLs
            processedImages.forEach(image => {
                if (image.processedPreview) {
                    URL.revokeObjectURL(image.processedPreview)
                }
            })

            // Pre-validate all images
            const validationErrors: string[] = []
            const validImages = images.filter(image => {
                const validation = validateImageSize(image.file)
                if (!validation.isValid) {
                    validationErrors.push(`${image.file.name}: ${validation.error}`)
                    return false
                }
                return true
            })

            if (validationErrors.length > 0) {
                onError?.(
                    `Some images were skipped due to size issues: ${validationErrors.join(', ')}`,
                    'processing'
                )
            }

            if (validImages.length === 0) {
                onError?.('No valid images to process', 'processing')
                return
            }

            // Process images in parallel with concurrency control
            const processed = await processImagesInParallel(validImages, 3)
            
            setProcessedImages(processed)

            // Show summary of results
            const failedCount = processed.filter(img => img.processingStatus === 'failed').length
            const successCount = processed.length - failedCount
            
            if (failedCount > 0) {
                onError?.(
                    `Processing completed: ${successCount} successful, ${failedCount} failed. Check individual images for details.`,
                    'processing'
                )
            }
        } catch (error) {
            console.error('Processing failed:', error)
            onError?.('Processing failed unexpectedly. Please try again.', 'processing')
        } finally {
            onProcessingEnd()
        }
    }, [images, processingOptions, processedImages, onProcessingStart, onProcessingEnd, onProgressUpdate, onImagesUpdate, onError])

    const downloadImage = useCallback((image: ImageFile) => {
        try {
            if (!image.processedFile) {
                onError?.(`Cannot download "${image.file.name}" - no processed file available`, 'download')
                return
            }

            const objectUrl = URL.createObjectURL(image.processedFile)
            const link = document.createElement('a')
            link.href = objectUrl
            link.download = `compressed_${image.file.name.split('.')[0]}.${processingOptions.format}`

            // Add to DOM temporarily for Firefox compatibility
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

            // Clean up the temporary Object URL after a short delay
            setTimeout(() => {
                URL.revokeObjectURL(objectUrl)
            }, 100)
        } catch (error) {
            console.error('Download failed:', error)
            onError?.(`Failed to download "${image.file.name}". Please try again.`, 'download')
        }
    }, [processingOptions.format, onError])

    const [isCreatingZip, setIsCreatingZip] = useState(false)
    const [zipProgress, setZipProgress] = useState(0)

    const downloadAllAsZip = useCallback(async () => {
        try {
            setIsCreatingZip(true)
            setZipProgress(0)
            
            const validImages = processedImages.filter(img => img.processedFile)

            if (validImages.length === 0) {
                onError?.('No processed images available for download', 'download')
                return
            }

            const zip = new JSZip()
            let addedCount = 0

            // Add files to ZIP with progress tracking
            for (let i = 0; i < validImages.length; i++) {
                const image = validImages[i]
                try {
                    if (image.processedFile) {
                        const fileName = `compressed_${image.file.name.split('.')[0]}.${processingOptions.format}`
                        zip.file(fileName, image.processedFile)
                        addedCount++
                    }
                } catch (error) {
                    console.error(`Failed to add ${image.file.name} to ZIP:`, error)
                }
                
                // Update progress
                const progress = ((i + 1) / validImages.length) * 50 // First 50% for adding files
                setZipProgress(progress)
            }

            if (addedCount === 0) {
                onError?.('Failed to create ZIP file - no valid images', 'download')
                return
            }

            // Generate ZIP with progress tracking
            const content = await zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: { level: 6 }
            }, (metadata) => {
                // Second 50% for compression
                const compressionProgress = 50 + (metadata.percent * 0.5)
                setZipProgress(compressionProgress)
            })

            setZipProgress(100)
            
            const totalSize = processedImages.reduce((sum, img) => sum + (img.processedSize || 0), 0)
            const fileName = `compressed_images_${new Date().toISOString().split('T')[0]}_${formatFileSize(totalSize)}.zip`
            saveAs(content, fileName)

            if (addedCount < validImages.length) {
                onError?.(`ZIP created with ${addedCount} of ${validImages.length} images. Some files could not be included.`, 'download')
            }
        } catch (error) {
            console.error('ZIP creation failed:', error)
            onError?.('Failed to create ZIP file. Please try downloading images individually.', 'download')
        } finally {
            setIsCreatingZip(false)
            setZipProgress(0)
        }
    }, [processedImages, processingOptions.format, onError])

    // Handle single image processing
    useEffect(() => {
        if (processingSingle) {
            const processSingleImage = async () => {
                try {
                    const imageToProcess = images.find(img => img.id === processingSingle)
                    if (!imageToProcess) return

                    const processedImage = await processImage(imageToProcess)

                    // Update the specific image with processed result
                    const finalImages = images.map(img =>
                        img.id === processingSingle ? processedImage : img
                    )
                    onImagesUpdate(finalImages)

                    // Update processed images state
                    setProcessedImages(prev => {
                        const filtered = prev.filter(img => img.id !== processingSingle)
                        return [...filtered, processedImage]
                    })

                    if (processedImage.processingStatus === 'failed') {
                        onError?.(`Failed to process "${processedImage.file.name}": ${processedImage.error}`, 'processing')
                    }
                } catch (error) {
                    console.error('Single image processing failed:', error)
                    onError?.('Failed to process image. Please try again.', 'processing')

                    // Reset image status on error
                    const resetImages = images.map(img =>
                        img.id === processingSingle
                            ? { ...img, processingStatus: 'pending' as const, error: 'Processing failed' }
                            : img
                    )
                    onImagesUpdate(resetImages)
                } finally {
                    onSingleProcessingEnd?.()
                }
            }

            processSingleImage()
        }
    }, [processingSingle, images, onImagesUpdate, onError, onSingleProcessingEnd])

    // Clean up Object URLs when component unmounts - removed to prevent premature cleanup

    const hasProcessedImages = processedImages.length > 0 && processedImages.some(img => img.processedFile)

    return (
        <div className="space-y-8">
            {/* Process Button */}
            <div className="text-center animate-slide-up">
                <button
                    onClick={handleProcessImages}
                    disabled={isProcessing || images.length === 0}
                    className={`relative px-12 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${isProcessing || images.length === 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 hover:scale-105 shadow-lg hover:shadow-xl'
                        }`}
                >
                    {isProcessing ? (
                        <span className="flex items-center gap-3">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Processing...
                        </span>
                    ) : (
                        <span className="flex items-center gap-3">
                            <span className="text-xl">⚡</span>
                            {processingOptions.type === 'compression' && `Compress ${images.length} Images`}
                            {processingOptions.type === 'format' && `Convert ${images.length} Images to ${processingOptions.format.toUpperCase()}`}
                            {processingOptions.type === 'both' && `Compress & Convert ${images.length} Images`}
                        </span>
                    )}
                </button>
            </div>

            {/* Progress Bar */}
            {isProcessing && (
                <div className="space-y-4 animate-slide-up">
                    <div className="flex justify-between items-center text-gray-700">
                        <div className="flex items-center gap-3">
                            <span className="font-medium">Processing images...</span>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                                <span>Parallel processing active</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500">
                                {Math.round((processingProgress / 100) * images.length)}/{images.length}
                            </span>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
                                {Math.round(processingProgress)}%
                            </span>
                        </div>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${processingProgress}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                        </div>
                    </div>
                    
                    {/* Processing stats */}
                    <div className="flex justify-center gap-6 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            <span>Completed: {images.filter(img => img.processingStatus === 'completed').length}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-blue-500 rounded-full animate-spin"></span>
                            <span>Processing: {images.filter(img => img.processingStatus === 'processing').length}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                            <span>Pending: {images.filter(img => img.processingStatus === 'pending').length}</span>
                        </div>
                        {images.filter(img => img.processingStatus === 'failed').length > 0 && (
                            <div className="flex items-center gap-1">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span>Failed: {images.filter(img => img.processingStatus === 'failed').length}</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Performance Summary */}
            {!isProcessing && processedImages.length > 0 && processingStats.processedCount > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 animate-slide-up">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">⚡</span>
                        <h3 className="font-semibold text-gray-800">Processing Complete</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                            <div className="font-bold text-green-600">{processingStats.processedCount}</div>
                            <div className="text-gray-600">Images Processed</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-blue-600">
                                {(processingStats.averageTime / 1000).toFixed(1)}s
                            </div>
                            <div className="text-gray-600">Avg Time/Image</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-purple-600">
                                {Math.round(processedImages.reduce((sum, img) => sum + (img.originalSize - (img.processedSize || 0)), 0) / (1024 * 1024))}MB
                            </div>
                            <div className="text-gray-600">Space Saved</div>
                        </div>
                        <div className="text-center">
                            <div className="font-bold text-indigo-600">
                                {Math.round(processedImages.reduce((sum, img) => sum + ((img.originalSize - (img.processedSize || 0)) / img.originalSize * 100), 0) / processedImages.length)}%
                            </div>
                            <div className="text-gray-600">Avg Reduction</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Download Options */}
            {hasProcessedImages && (
                <div className="border-t border-gray-200 pt-8 animate-slide-up">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <span className="text-green-600">✅</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800">Download Options</h3>
                    </div>

                    <div className="space-y-6">
                        {/* Download All as ZIP */}
                        <div className="text-center space-y-3">
                            <button
                                onClick={downloadAllAsZip}
                                disabled={isCreatingZip}
                                className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all duration-200 ${
                                    isCreatingZip
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:scale-105 shadow-lg hover:shadow-xl'
                                }`}
                            >
                                {isCreatingZip ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                                        Creating ZIP...
                                    </>
                                ) : (
                                    <>
                                        <span className="text-xl">📦</span>
                                        Download All as ZIP
                                    </>
                                )}
                            </button>
                            
                            {/* ZIP Creation Progress */}
                            {isCreatingZip && (
                                <div className="max-w-xs mx-auto">
                                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                                        <span>Creating ZIP file...</span>
                                        <span>{Math.round(zipProgress)}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${zipProgress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Individual Downloads */}
                        <div>
                            <h4 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
                                <span className="text-sm">📋</span>
                                Download Individual Images:
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {processedImages.map((image, index) => (
                                    image.processedFile && (
                                        <button
                                            key={image.id}
                                            onClick={() => downloadImage(image)}
                                            className="group flex items-center space-x-4 p-4 border-2 border-blue-200 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 hover:border-blue-400 hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg text-left animate-slide-up"
                                            style={{ animationDelay: `${index * 0.1}s` }}
                                        >
                                            <div className="relative">
                                                <img
                                                    src={image.processedPreview || image.preview}
                                                    alt={image.file.name}
                                                    className="w-16 h-16 object-cover rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-200"
                                                />
                                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-xs">✓</span>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0 space-y-1">
                                                <p className="text-sm font-semibold text-gray-900 truncate">
                                                    {image.file.name}
                                                </p>
                                                <div className="text-xs text-gray-600">
                                                    {image.processedSize && (
                                                        <div className="space-y-1">
                                                            <div className="flex items-center gap-2">
                                                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                                                                    {formatFileSize(image.originalSize)}
                                                                </span>
                                                                <span className="text-gray-400">→</span>
                                                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                                                                    {formatFileSize(image.processedSize)}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                                <span className="text-green-600 font-medium">
                                                                    {Math.round(((image.originalSize - image.processedSize) / image.originalSize) * 100)}% smaller
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-blue-600 text-xl group-hover:scale-110 transition-transform duration-200">
                                                ⬇️
                                            </div>
                                        </button>
                                    )
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default DownloadSection