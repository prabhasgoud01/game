# Vice City - Offline Game

A GTA Vice City style 3D open-world game that works offline on both web browsers and mobile devices.

## Features

- 🎮 **3D Open World** - Explore a procedurally generated city with buildings and roads
- 🚗 **Vehicles** - Drive cars around the city
- 🎯 **Third-Person Controls** - Smooth player movement and camera controls
- 📱 **Mobile Support** - Touch controls optimized for mobile devices
- 💾 **Offline Play** - Works completely offline using Service Workers
- 🗺️ **Minimap** - Real-time minimap showing your position and vehicles
- 💰 **HUD** - Health bar, money display, and speedometer

## How to Play

### Desktop Controls
- **WASD** or **Arrow Keys** - Move player
- **Mouse** - Look around / Control camera
- **Space** - Jump / Enter vehicle
- **E** - Action / Exit vehicle
- **ESC** - Pause menu

### Mobile Controls
- **Touch Pad** - Move player (directional pad on screen)
- **A Button** - Action / Enter/Exit vehicle
- **J Button** - Jump

### Gameplay
1. **Explore the City** - Walk around and explore the procedurally generated city
2. **Enter Vehicles** - Walk near a vehicle and press **E** (or **A** on mobile) to enter
3. **Drive** - Use WASD/Arrow keys to drive. Mouse movement steers the vehicle
4. **Exit Vehicle** - Press **E** (or **A** on mobile) while in a vehicle to exit

## Installation & Setup

### Option 1: Simple Web Server (Recommended)

1. **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

2. **Using Node.js:**
   ```bash
   npx http-server -p 8000
   ```

3. Open your browser and go to: `http://localhost:8000`

### Option 2: Direct File Opening
- Simply open `index.html` in a modern web browser
- Note: Some features may be limited without a web server

### Option 3: Deploy to Web Hosting
- Upload all files to any web hosting service
- The game will work offline after first load thanks to Service Workers

## Mobile Installation

### Android/iOS (PWA Support)
1. Open the game in your mobile browser
2. Look for "Add to Home Screen" option
3. The game will install as a Progressive Web App (PWA)
4. Play offline anytime!

## Technical Details

### Technologies Used
- **Three.js** - 3D graphics rendering
- **HTML5/CSS3** - Structure and styling
- **JavaScript (ES6+)** - Game logic
- **Service Workers** - Offline functionality
- **Progressive Web App (PWA)** - Mobile app-like experience

### Browser Requirements
- Modern browser with WebGL support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers: Chrome Mobile, Safari Mobile, Firefox Mobile

### File Structure
```
GTA/
├── index.html          # Main HTML file
├── manifest.json       # PWA manifest
├── sw.js              # Service Worker for offline support
├── css/
│   └── style.css      # Game styles
├── js/
│   ├── game.js        # Main game class
│   ├── player.js      # Player controls and movement
│   ├── vehicle.js     # Vehicle system
│   ├── city.js        # City generation
│   ├── ui.js          # UI and minimap
│   └── main.js        # Entry point
└── assets/            # Game assets (if any)
```

## Game Features Explained

### City Generation
- Procedurally generated buildings with random sizes and colors
- Road network with yellow lane markings
- Large open world (500x500 units)

### Vehicle System
- Multiple vehicles spawned randomly
- Realistic driving physics
- Speedometer display
- Enter/exit vehicles seamlessly

### Player System
- Third-person camera
- Jump mechanics
- Smooth movement and rotation
- Ground collision detection

### UI Elements
- **Health Bar** - Top left corner
- **Money Display** - Shows current money
- **Mission Display** - Current objective
- **Minimap** - Bottom right, shows player and vehicles
- **Speedometer** - Appears when driving

## Troubleshooting

### Game won't load
- Make sure you're using a modern browser with WebGL support
- Check browser console for errors (F12)
- Try using a local web server instead of opening file directly

### Controls not working
- Click on the game canvas to enable pointer lock (desktop)
- On mobile, make sure touch controls are visible
- Check if browser is in fullscreen mode

### Offline mode not working
- Make sure Service Worker is registered (check browser console)
- First visit must be online to cache resources
- Clear browser cache and reload if issues persist

### Performance issues
- Lower browser zoom level
- Close other browser tabs
- Use a more powerful device/browser

## Future Enhancements

Potential features that could be added:
- More vehicle types
- NPCs and pedestrians
- Mission system with objectives
- Weapon system
- Police and wanted system
- More detailed city with landmarks
- Sound effects and music
- Save/load game state

## License

This is a fan-made game inspired by GTA Vice City. Created for educational purposes.

## Credits

- Built with Three.js
- Inspired by GTA Vice City (Rockstar Games)

---

**Enjoy playing Vice City!** 🎮🚗


