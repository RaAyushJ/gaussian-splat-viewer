import React, { useState, useRef } from 'react'
import { Upload, Download, Github, Sparkles, RotateCw } from 'lucide-react'
import Viewer3D from './components/Viewer3D'

export default function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileUrl, setFileUrl] = useState<string>('')
  const [fileName, setFileName] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Check file type
    const validTypes = ['.ply', '.splat']
    const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase()
    
    if (!validTypes.includes(fileExt)) {
      alert('Please upload a .ply or .splat file')
      return
    }

    // Create object URL for the file
    const url = URL.createObjectURL(file)
    setUploadedFile(file)
    setFileUrl(url)
    setFileName(file.name)
  }

  const handleReset = () => {
    setUploadedFile(null)
    setFileUrl('')
    setFileName('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleDownloadSample = () => {
    // Link to a public sample Gaussian splat file
    const sampleUrl = 'https://huggingface.co/datasets/dylanebert/3dgs/resolve/main/deerfactory/point_cloud.ply'
    window.open(sampleUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-purple-500/30 backdrop-blur-sm sticky top-0 z-40 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Gaussian Splatting Viewer
              </h1>
              <p className="text-sm text-gray-400">3D Model Explorer & Visualizer</p>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <Github className="w-5 h-5" />
            Source
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Upload Card */}
            <div className="bg-gray-900/60 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-purple-400" />
                Upload File
              </h2>

              <input
                type="file"
                ref={fileInputRef}
                accept=".ply,.splat"
                onChange={handleFileUpload}
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full mb-3 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Choose File
              </button>

              {fileName && (
                <div className="mb-3 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <p className="text-sm font-mono text-purple-300 truncate">{fileName}</p>
                  <p className="text-xs text-gray-400 mt-1">Ready to view</p>
                </div>
              )}

              <button
                onClick={handleDownloadSample}
                className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Sample Model
              </button>

              {fileName && (
                <button
                  onClick={handleReset}
                  className="w-full mt-3 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 text-red-400"
                >
                  <RotateCw className="w-4 h-4" />
                  Reset
                </button>
              )}
            </div>

            {/* Info Card */}
            <div className="bg-gray-900/60 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="font-bold mb-3 text-purple-300">Supported Formats</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  <code>.ply</code> - Point Cloud Format
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  <code>.splat</code> - Gaussian Splat
                </li>
              </ul>
            </div>

            {/* Features Card */}
            <div className="bg-gray-900/60 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="font-bold mb-3 text-purple-300">Features</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✨ Real-time 3D rendering</li>
                <li>🔄 Drag to rotate</li>
                <li>🔍 Zoom to explore</li>
                <li>⚡ Fast WebGL viewer</li>
                <li>📱 Mobile responsive</li>
              </ul>
            </div>
          </aside>

          {/* Viewer */}
          <div className="lg:col-span-3">
            <div className="bg-gray-900/60 border border-purple-500/30 rounded-xl overflow-hidden backdrop-blur-sm h-[600px] lg:h-[700px]">
              {fileUrl ? (
                <Viewer3D fileUrl={fileUrl} fileName={fileName} />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/20 to-pink-900/20">
                  <Sparkles className="w-16 h-16 text-purple-400/30 mb-4" />
                  <p className="text-xl font-semibold text-gray-400">Upload or select a model</p>
                  <p className="text-sm text-gray-500 mt-2">Drag and drop .ply or .splat files</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500/30 backdrop-blur-sm mt-12 py-6 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>Gaussian Splatting Viewer • Built with React + Three.js</p>
          <p className="mt-2">Perfect for viewing 3D Gaussian Splatting models from NeRF research</p>
        </div>
      </footer>
    </div>
  )
}
