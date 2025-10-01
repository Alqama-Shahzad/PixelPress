interface AboutProps {
  onNavigateHome?: () => void
}

const About = ({ onNavigateHome }: AboutProps) => {
  const features = [
    {
      icon: '📤',
      title: 'Drag & Drop Upload',
      description: 'Upload up to 20 images at once with intuitive drag-and-drop interface or file selection.',
      details: ['Supports JPG, PNG, WebP, AVIF formats', 'File size validation (1KB - 50MB)', 'Batch upload with error handling']
    },
    {
      icon: '🗜️',
      title: 'Smart Compression',
      description: 'Advanced compression algorithms that maintain visual quality while reducing file size.',
      details: ['Adjustable quality from 10% to 100%', 'Format-specific optimization', 'Parallel processing for speed']
    },
    {
      icon: '🔄',
      title: 'Format Conversion',
      description: 'Convert between modern image formats with optimal settings for each format.',
      details: ['JPEG for photos', 'PNG for graphics with transparency', 'WebP for modern web', 'AVIF for next-gen compression']
    },
    {
      icon: '⚡',
      title: 'Real-time Processing',
      description: 'See before and after results instantly with live preview and compression statistics.',
      details: ['Live file size comparison', 'Processing progress tracking', 'Individual image processing']
    },
    {
      icon: '📦',
      title: 'Flexible Downloads',
      description: 'Download processed images individually or as a convenient ZIP archive.',
      details: ['Single image downloads', 'Bulk ZIP download', 'Progress tracking for large batches']
    },
    {
      icon: '🔒',
      title: 'Privacy First',
      description: 'All processing happens in your browser - no files are uploaded to any server.',
      details: ['Client-side processing only', 'No data collection', 'Complete privacy protection']
    }
  ]

  const techStack = [
    { name: 'React 19', description: 'Latest React with modern hooks and concurrent features', icon: '⚛️' },
    { name: 'TypeScript', description: 'Type-safe development with enhanced IDE support', icon: '📘' },
    { name: 'TailwindCSS', description: 'Utility-first CSS framework for rapid UI development', icon: '🎨' },
    { name: 'Vite', description: 'Lightning-fast build tool and development server', icon: '⚡' },
    { name: 'Web Workers', description: 'Background processing for non-blocking image compression', icon: '🔧' },
    { name: 'Modern APIs', description: 'File API, Canvas API, and Object URLs for image handling', icon: '🌐' }
  ]

  const stats = [
    { label: 'Supported Formats', value: '4+', icon: '📁' },
    { label: 'Max File Size', value: '50MB', icon: '📏' },
    { label: 'Batch Upload', value: '20', icon: '📤' },
    { label: 'Processing Speed', value: 'Real-time', icon: '⚡' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl mb-6 shadow-xl">
            <span className="text-3xl">🖼️</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-gray-600 bg-clip-text text-transparent mb-4 animate-gradient">
            About PixelPress
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A powerful, privacy-focused image compression and conversion tool built with modern web technologies.
            Process your images entirely in your browser with no server uploads required.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-slide-up">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Powerful Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need for professional image compression and conversion
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mb-16">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple, fast, and secure image processing in just a few steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Upload', description: 'Drag & drop or select up to 20 images', icon: '📤' },
              { step: '2', title: 'Configure', description: 'Choose compression quality and output format', icon: '⚙️' },
              { step: '3', title: 'Process', description: 'Images are processed in your browser using Web Workers', icon: '⚡' },
              { step: '4', title: 'Download', description: 'Get individual files or download all as ZIP', icon: '📦' }
            ].map((item, index) => (
              <div
                key={item.step}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-lg">
                    {item.step}
                  </div>
                  <div className="absolute -top-2 -right-2 text-2xl">{item.icon}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="mb-16">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Built With Modern Tech</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Leveraging the latest web technologies for optimal performance and user experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={tech.name}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{tech.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{tech.name}</h3>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy & Security Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12 border border-green-200 animate-slide-up">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-2xl mb-4">
                <span className="text-2xl text-white">🔒</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Privacy & Security First</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Your images never leave your device. All processing happens locally in your browser.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🔐',
                  title: 'No Server Uploads',
                  description: 'Images are processed entirely in your browser using client-side JavaScript and Web Workers.'
                },
                {
                  icon: '🚫',
                  title: 'No Data Collection',
                  description: 'We don\'t collect, store, or analyze any of your images or personal information.'
                },
                {
                  icon: '⚡',
                  title: 'Offline Capable',
                  description: 'Once loaded, the app works offline. No internet connection required for processing.'
                }
              ].map((item, index) => (
                <div key={item.title} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 border border-blue-200 animate-slide-up">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-2xl mb-4">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Optimized Performance</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Built for speed and efficiency with advanced optimization techniques
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: '🔄',
                  title: 'Parallel Processing',
                  description: 'Multiple images are processed simultaneously using Web Workers for maximum speed.',
                  features: ['Non-blocking UI', 'Concurrent compression', 'Memory optimization']
                },
                {
                  icon: '🎯',
                  title: 'Smart Algorithms',
                  description: 'Format-specific optimization ensures the best quality-to-size ratio for each image type.',
                  features: ['AVIF next-gen compression', 'WebP modern efficiency', 'JPEG photo optimization']
                }
              ].map((item, index) => (
                <div key={item.title} className="bg-white/60 rounded-2xl p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <ul className="space-y-2">
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center animate-slide-up">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Compress Your Images?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Start processing your images with our powerful, privacy-focused tool
            </p>
            <button
              onClick={() => {
                onNavigateHome?.()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl font-semibold hover:bg-blue-50 transition-all duration-200 hover:scale-105 shadow-lg btn-hover-lift"
            >
              <span className="text-xl">🚀</span>
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About