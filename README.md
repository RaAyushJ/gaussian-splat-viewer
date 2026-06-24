<div align="center">

# ✨ Gaussian Splatting Viewer

**Fast, interactive 3D Gaussian Splat and Point Cloud viewer built with React + Three.js**

[Live Demo](#) • [GitHub](https://github.com) • [Report Bug](#)

</div>

## 🎨 Features

- **⚡ Real-time 3D Rendering** - WebGL-powered visualization
- **🖱️ Interactive Controls** - Drag to rotate, scroll to zoom
- **📁 Format Support** - `.ply` (PLY) and `.splat` file upload
- **🎯 Point Cloud Rendering** - Efficiently renders millions of points
- **📱 Responsive Design** - Works on desktop and mobile
- **🎨 Beautiful UI** - Modern dark theme with Tailwind CSS
- **🚀 Fast Loading** - Optimized for performance
- **💾 No Backend Required** - Runs entirely in the browser

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd gaussian-splat-viewer
npm install
```

### Local Development

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📖 Usage

1. **Upload a File**
   - Click "Choose File" and select a `.ply` or `.splat` file
   - Or download a sample model from HuggingFace

2. **Interact with the Model**
   - **Rotate**: Click and drag with mouse
   - **Zoom**: Scroll mouse wheel
   - **Pan**: (Optional with middle mouse button)

3. **View Information**
   - File name and size shown in upload panel
   - Real-time 3D rendering in the viewer

## 🗂️ Project Structure

```
gaussian-splat-viewer/
├── src/
│   ├── components/
│   │   └── Viewer3D.tsx        # 3D viewer with Three.js
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Styles
├── index.html                  # HTML template
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript config
├── package.json
├── .gitignore
└── README.md
```

## 🛠️ Technical Stack

- **Frontend Framework**: React 19
- **UI Library**: Tailwind CSS
- **3D Graphics**: Three.js
- **Build Tool**: Vite
- **Language**: TypeScript
- **Icons**: Lucide React

## 📊 Supported Formats

### PLY (Polygon File Format)
- ASCII and binary variants
- Point cloud data
- RGB color support
- XYZ position data

### SPLAT
- Gaussian Splatting format
- 3D Gaussian Splatting models
- Optimized for real-time rendering

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm run build
# Push to GitHub
# Connect GitHub to Vercel
# Auto-deploys on push
```

### Deploy to Netlify

```bash
npm run build
# Drag dist/ folder to Netlify
# Or connect GitHub for auto-deploys
```

### Deploy to GitHub Pages

```bash
npm run build
# Push dist/ to gh-pages branch
```

## 📦 Sample Models

Download sample Gaussian Splatting models:
- [HuggingFace 3DGS Dataset](https://huggingface.co/datasets/dylanebert/3dgs)
- [Polycam Datasets](https://polycam.com/datasets)
- [NeRF-Studio Models](https://github.com/nerfstudio-project/nerfstudio)

## 🎓 Learning Resources

- [Gaussian Splatting Paper](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
- [Three.js Documentation](https://threejs.org/docs/)
- [WebGL Fundamentals](https://webglfundamentals.org/)

## 🐛 Troubleshooting

### Model not displaying?
- Ensure file is a valid `.ply` or `.splat` format
- Check browser console for errors
- Try a sample model first

### Performance issues?
- Reduce model complexity
- Close other browser tabs
- Update GPU drivers

### File upload not working?
- Check file size (under 500MB recommended)
- Verify file format
- Try a different browser

## 🚀 Future Features

- [ ] Drag & drop file upload
- [ ] Model comparison
- [ ] Export screenshots
- [ ] Animation playback
- [ ] Advanced lighting controls
- [ ] Point cloud editing
- [ ] Measurement tools

## 📄 License

MIT License - feel free to use for personal and commercial projects

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

- Issues: [GitHub Issues](#)
- Discussions: [GitHub Discussions](#)
- Email: support@example.com

## 🙏 Credits

Built with ❤️ using:
- [React](https://react.dev)
- [Three.js](https://threejs.org)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)

---

**Made for the 3D Graphics & NeRF community** 🎨✨

Perfect for visualizing:
- 3D Gaussian Splatting models
- NeRF outputs
- Point cloud data
- 3D scans
- Photogrammetry results
