# ✨ Particle Gesture System

> A mesmerizing interactive 3D particle system controlled by hand gestures using MediaPipe and Three.js

[![Deployed on Firebase](https://img.shields.io/badge/Deployed%20on-Firebase-FFA500?style=for-the-badge&logo=firebase)](https://particlee213sda.web.app)
[![Made with Three.js](https://img.shields.io/badge/Made%20with-Three.js-000?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-Hands-5C5C8A?style=for-the-badge)](https://mediapipe.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

## 🌟 Features

### 🎮 Hand Gesture Control
Control stunning 3D particle shapes with intuitive hand gestures:

- 🙌 **Open Hand** - Expand the cloud particle system
- ✊ **Closed Fist** - Shrink & compress particles
- 💜 **Korean Heart** (Thumb + Index) - Create a beautiful heart shape
- ✌️ **Victory Sign** - Display "I Love You" text message
- 🌸 **3 Fingers Up** - Transform into flower bouquet
- 🎂 **4 Fingers Up** - Create birthday cake celebration
- 🤙 **Shaka Sign** (Thumb + Pinky) - Summon teddy bear

### 🎨 16 Gorgeous Shapes
- ☁️ Cloud (ambient particles)
- 💜 Heart (romantic)
- ✍️ Text (customizable message)
- 🎂 Birthday Cake (festive)
- 🌸 Flower Bouquet (elegant)
- 🧸 Teddy Bear (adorable)
- ⭐ Sparkling Star (radiant)
- 💎 Diamond (faceted)
- 🦋 Butterfly (detailed wings)
- 🔥 Phoenix (mythical flames)
- 🌌 Galaxy (spiral arms)
- 🌲 Tree (layered foliage)
- 🐬 Dolphin (graceful curves)
- 👑 Crown (ornate jewels)
- 🧘 Mandala (intricate patterns)
- 🌀 Spiral (dynamic vortex)

### 📱 Fully Responsive
- Desktop experience optimized
- Tablet-friendly layout
- Mobile-optimized UI
- Touch-responsive on all devices
- Breakpoints: 1024px, 768px, 480px, 360px

### ✨ Advanced Visuals
- **5000 particle system** with smooth animations
- **Bloom effects** with glow rendering
- **Particle texture** with radial gradients
- **Smooth transitions** between shapes
- **3D rotation** with breathing animations
- **Real-time gesture detection**

### 🎯 Interactive Features
- 🎨 **Color Picker** - Customize particle colors
- 📊 **Pattern Selector** - Choose any shape
- 🖥️ **Fullscreen Toggle** - Immersive experience
- 📖 **Gesture Guide** - Interactive help modal
- 🎥 **Webcam Feed** - Live gesture tracking

## 🚀 Live Demo

**[Try it now!](https://particlee213sda.web.app)** 

Open on your desktop with a webcam and wave your hands to create magic! ✨

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Three.js** | 3D graphics rendering |
| **MediaPipe** | Hand gesture detection |
| **WebGL** | GPU-accelerated rendering |
| **Firebase Hosting** | Cloud deployment |
| **HTML5/CSS3** | UI & responsive design |
| **Vanilla JavaScript** | No dependencies needed |

## 💻 Installation & Setup

### Prerequisites
- Modern web browser with WebGL support
- Webcam for gesture detection
- Node.js & npm (for Firebase deployment)

### Local Development

```bash
# Clone the repository
git clone https://github.com/OmarDarwish483/Particle-Gesture-System.git
cd Particle-Gesture-System

# Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# Start local development server
npm install
npm start

# Or simply open index.html in your browser
open index.html
```

### Firebase Deployment

```bash
# Login to Firebase
firebase login

# Deploy to production
firebase deploy

# Or deploy only hosting
firebase deploy --only hosting
```

## 📁 Project Structure

```
Particle-Gesture-System/
├── index.html          # Main HTML file with gesture guide modal
├── script.js           # Three.js setup, particle system, MediaPipe integration
├── style.css           # Responsive styling & animations
├── .gitignore          # Git ignore rules
├── LICENSE             # MIT License
├── README.md           # This file
└── firebase.json       # Firebase configuration
```

## 🎮 How to Use

### Desktop
1. **Open the app** - Visit the live demo or run locally
2. **Allow webcam access** - Grant permission when prompted
3. **Perform gestures** - Use hand signs to control shapes:
   - 🙌 Open all 5 fingers to expand
   - ✊ Close fist to shrink
   - Make other gestures for different shapes
4. **Select from dropdown** - Choose any shape manually
5. **Customize colors** - Use color picker to change particle color
6. **View guide** - Click "📖 Gesture Guide" for reference

### Mobile
1. **Smaller containers** - All UI elements are optimized for screens
2. **Touch-friendly** - All buttons are easily tappable
3. **Responsive layout** - Everything scales perfectly
4. **Gesture detection** - Works with front-facing camera

## 🎨 Customization

### Change Particle Count
Edit `script.js` line 2:
```javascript
const PARTICLE_COUNT = 5000; // Increase for more detail (slower)
```

### Change Text Message
Edit `script.js` line 4:
```javascript
const TEXT_MESSAGE = "I Love You"; // Your custom message
```

### Modify Colors
Use the color picker in the UI, or edit `script.js` line 20:
```javascript
let particleColor = new THREE.Color(0x00ffff); // Cyan
```

### Add New Shapes
1. Create `calculateNewShape()` function
2. Add to shape list in `init()`
3. Add option in dropdown
4. Add case in `animate()` for rendering

## 🎯 Gesture Guide

| Gesture | Detection | Shape |
|---------|-----------|-------|
| 🙌 All 5 fingers | Expand | Cloud (2x size) |
| ✊ No fingers | Retract | Cloud (0.2x size) |
| 💜 Thumb + Index | Touch detection | Heart ❤️ |
| ✌️ Index + Middle | Both extended | Text Message ✍️ |
| 🌸 3 Fingers (I,M,R) | All extended | Flower 🌸 |
| 🎂 4 Fingers (no thumb) | All extended | Cake 🎂 |
| 🤙 Thumb + Pinky | Shaka sign | Bear 🧸 |

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Excellent performance |
| Safari | ✅ Full | iOS 14.5+ with webcam |
| Edge | ✅ Full | Chromium-based |

## 🚀 Performance Tips

- **Reduce particles** for smoother animation on older devices
- **Disable bloom effects** if experiencing lag
- **Lower webcam resolution** in MediaPipe settings
- **Use hardware acceleration** in browser settings

## 📊 Project Stats

- **5000 Particles** per system
- **16 Unique Shapes** with custom geometries
- **7 Hand Gestures** detected in real-time
- **4 Responsive Breakpoints** for all devices
- **2 Post-Processing Passes** (bloom + render)

## 🎬 Features Showcase

### Interactive Elements
- ✨ Smooth particle transitions between shapes
- 🎨 Real-time color customization
- 📖 Built-in gesture guide with icons
- 🎥 Live webcam gesture tracking
- 🖥️ Fullscreen immersive mode

### Visual Effects
- 🌟 Bloom glow effects on particles
- 💫 Smooth breathing animations
- 🎪 Particle noise movement
- 🌈 Custom particle textures
- 🎯 Precise geometric shapes

### Responsive Design
- 📱 Mobile containers scaled perfectly
- 💻 Desktop full experience
- 🖨️ Print-friendly (gestures visible)
- ♿ Accessible color contrasts
- ⚡ Fast performance optimized

## 🐛 Troubleshooting

### Webcam not working
- Check browser permissions
- Allow camera access when prompted
- Try refreshing the page
- Ensure webcam is not in use elsewhere

### Particles lag/stutter
- Reduce PARTICLE_COUNT in script.js
- Disable bloom effects
- Close other browser tabs
- Update graphics drivers

### Gestures not detecting
- Ensure good lighting
- Keep hand within frame
- Move slowly for detection
- Refer to gesture guide

### Mobile layout broken
- Hard refresh (Ctrl+Shift+R)
- Check viewport meta tag
- Test on different devices
- Report issue on GitHub

## 📝 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

MIT © 2025 Omar Darwish

## 👨‍💻 Author

**Omar Darwish**
- 🔗 [LinkedIn](https://www.linkedin.com/in/omardrwish)
- 🐙 [GitHub](https://github.com/OmarDarwish483)
- 🌐 [Portfolio](https://darwishportfolio-9a0e3.web.app)
- 📧 [Email](mailto:darwishomar158@gmail.com)
- 📞 [Phone](tel:+201555040280)

## 🎉 Credits

Built with ❤️ using:
- **Three.js** - 3D graphics library
- **MediaPipe** - ML gesture detection
- **Firebase** - Cloud hosting
- **WebGL** - GPU rendering

## 🌟 Show Your Support

If you love this project, please give it a ⭐ on GitHub!

---

Made with ✨ by Omar Darwish | December 25, 2025
