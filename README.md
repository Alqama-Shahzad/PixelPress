<div align="center">

# 🖼️ PixelPress

### Professional Image Compression & Conversion Tool

*Compress and convert your images with ease using modern web technology*

[![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.13-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[🚀 Live Demo](#) • [📖 Documentation](#features) • [🛠️ Installation](#installation) • [🤝 Contributing](#contributing)

</div>

---

## ✨ Features

### 🎯 **Core Functionality**
- **📤 Batch Upload**: Upload up to 20 images simultaneously via drag-and-drop or file selection
- **🖼️ Live Preview**: Interactive gallery with thumbnails and original file size information
- **⚡ Real-time Processing**: Instant before/after comparison with compression statistics
- **🔄 Format Conversion**: Convert between JPG, PNG, WebP, and AVIF formats
- **🗜️ Smart Compression**: Adjustable quality from 10% to 100% with format-specific optimization

### 🎨 **User Experience**
- **📱 Responsive Design**: Seamless experience across desktop, tablet, and mobile devices
- **🎭 Modern UI**: Clean, minimal interface with glassmorphism effects and smooth animations
- **🎯 Intuitive Navigation**: Simple navbar with Home and About pages
- **📊 Progress Tracking**: Visual progress bars and processing statistics
- **🎪 Interactive Elements**: Hover effects, smooth transitions, and micro-interactions

### 📦 **Download Options**
- **📄 Individual Downloads**: Download each processed image separately
- **🗜️ Bulk ZIP Download**: Package all processed images in a single ZIP file
- **📈 Progress Monitoring**: Real-time progress tracking for large batches
- **📊 Processing Stats**: Detailed statistics including time, compression ratio, and space saved

### 🔒 **Privacy & Security**
- **🔐 Client-Side Processing**: All processing happens in your browser - no server uploads
- **🚫 No Data Collection**: Zero tracking, analytics, or data storage
- **⚡ Offline Capable**: Works without internet connection once loaded
- **🛡️ Secure**: Your images never leave your device

## 🛠️ **Technology Stack**

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.1 | Modern UI framework with concurrent features |
| **TypeScript** | 5.8.3 | Type-safe development and enhanced IDE support |
| **Vite** | 7.1.7 | Lightning-fast build tool and development server |
| **TailwindCSS** | 4.1.13 | Utility-first CSS framework for rapid styling |
| **Web Workers** | Native | Background processing for non-blocking compression |
| **browser-image-compression** | 2.0.2 | Client-side image processing and compression |
| **JSZip** | 3.10.1 | ZIP file creation for bulk downloads |
| **file-saver** | 2.0.5 | Cross-browser file download functionality |

## 📊 **Performance Metrics**

- **🚀 Processing Speed**: Real-time compression with parallel processing
- **💾 Memory Efficient**: Optimized memory management with automatic cleanup
- **📱 Mobile Optimized**: Responsive design with touch-friendly interactions
- **⚡ Fast Loading**: Optimized bundle size and lazy loading
- **🔄 Concurrent Processing**: Up to 3 images processed simultaneously

## 🚀 **Installation**

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** package manager

### Quick Start

```bash
# Clone the repository
git clone https://github.com/alqama-shahzad/pixelpress.git
cd pixelpress

# Install dependencies
npm install

# Start development server
npm run dev

# Open your browser and navigate to http://localhost:5173
```

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint for code quality checks
npm run type-check   # Run TypeScript type checking
```

## 📖 **Usage Guide**

### **Step 1: Upload Images**
- **Drag & Drop**: Simply drag images from your file explorer into the upload area
- **File Selection**: Click "Select Images" to choose files from your device
- **Batch Upload**: Upload up to 20 images simultaneously (1KB - 50MB each)

### **Step 2: Configure Processing**
Choose from three processing modes:
- **🗜️ Compression Only**: Reduce file size while maintaining original format
- **🔄 Format Change Only**: Convert to different format with minimal quality loss
- **⚡ Compress + Convert**: Combine compression and format conversion

### **Step 3: Adjust Settings**
- **Quality Slider**: Fine-tune compression level (10% - 100%)
- **Format Selection**: Choose output format (JPEG, PNG, WebP, AVIF)
- **Live Preview**: See settings summary before processing

### **Step 4: Process & Download**
- **Batch Processing**: Process all images with one click
- **Individual Processing**: Process specific images as needed
- **Download Options**: Get individual files or bulk ZIP download

## 🎯 **Supported Formats**

### **Input Formats**
| Format | Extension | Max Size | Notes |
|--------|-----------|----------|-------|
| JPEG | `.jpg`, `.jpeg` | 50MB | Most common photo format |
| PNG | `.png` | 50MB | Supports transparency |
| WebP | `.webp` | 50MB | Modern web format |
| AVIF | `.avif` | 50MB | Next-generation format |

### **Output Formats**
| Format | Best For | Compression | Quality |
|--------|----------|-------------|---------|
| **JPEG** | Photos, complex images | Excellent | Good |
| **PNG** | Graphics, transparency | Good | Excellent |
| **WebP** | Web images, versatile | Excellent | Excellent |
| **AVIF** | Next-gen web, best compression | Outstanding | Excellent |

## 🌐 **Browser Compatibility**

### **Fully Supported**
- ✅ **Chrome** 90+
- ✅ **Firefox** 88+
- ✅ **Safari** 14+
- ✅ **Edge** 90+

### **Required Features**
- ES2020+ JavaScript features
- Web Workers API
- File API and FileReader
- Canvas API and OffscreenCanvas
- Object URL support

## ⚡ **Performance & Optimization**

### **Processing Performance**
- **Parallel Processing**: Multiple images processed simultaneously
- **Web Workers**: Non-blocking UI during compression
- **Memory Management**: Automatic cleanup of temporary objects
- **Batch Optimization**: Intelligent concurrency control based on image size

### **Bundle Optimization**
- **Tree Shaking**: Unused code elimination
- **Code Splitting**: Lazy loading of components
- **Asset Optimization**: Compressed images and fonts
- **Modern Build**: ES modules for better performance

### **Memory Usage**
- **Efficient Algorithms**: Format-specific optimization
- **Garbage Collection**: Proactive memory cleanup
- **Resource Management**: Automatic Object URL revocation
- **Streaming Processing**: Large files processed in chunks

## 🔧 **Configuration**

### **Environment Variables**
Create a `.env` file in the root directory:

```env
# Development
VITE_APP_NAME=PixelPress
VITE_APP_VERSION=1.0.0

# Production (optional)
VITE_ANALYTICS_ID=your-analytics-id
VITE_SENTRY_DSN=your-sentry-dsn
```

### **Build Configuration**
Customize `vite.config.ts` for specific needs:

```typescript
export default defineConfig({
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          compression: ['browser-image-compression'],
          utils: ['jszip', 'file-saver']
        }
      }
    }
  }
})
```

## 🤝 **Contributing**

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### **Development Workflow**
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm run test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### **Code Style**
- Follow TypeScript best practices
- Use ESLint and Prettier for formatting
- Write meaningful commit messages
- Add tests for new features

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **React Team** for the amazing framework
- **Vite Team** for the lightning-fast build tool
- **TailwindCSS** for the utility-first CSS framework
- **browser-image-compression** for client-side image processing
- **Open Source Community** for inspiration and support

## 📞 **Support**

- 📧 **Email**: support@pixelpress.dev
- 🐛 **Issues**: [GitHub Issues](https://github.com/alqama-shahzad/pixelpress/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/alqama-shahzad/pixelpress/discussions)
- 📖 **Documentation**: [Wiki](https://github.com/alqama-shahzad/pixelpress/wiki)

---

<div align="center">

**Made with ❤️ by [Alqama_Dev](https://github.com/alqama-shahzad)**

*If you found this project helpful, please consider giving it a ⭐ on GitHub!*

</div>#   P i x e l P r e s s  
 