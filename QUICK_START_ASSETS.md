# Quick Start: Adding Your Images and Videos

## 🚀 Simple 3-Step Process

### Step 1: Copy Your Files
Put your files in these folders:
- **Images** → `assets/images/`
- **Videos** → `assets/videos/`

### Step 2: Edit `js/assets-config.js`

Open `js/assets-config.js` and add your files like this:

```javascript
const ASSETS_CONFIG = {
    images: [
        { name: 'myImage', path: 'assets/images/myimage.png' },
        { name: 'playerSkin', path: 'assets/images/player.jpg' },
        // Add more...
    ],
    
    videos: [
        { name: 'myVideo', path: 'assets/videos/myvideo.mp4' },
        // Add more...
    ],
    
    textures: {
        player: 'playerSkin',  // Use playerSkin image as 'player' texture
        // Add more...
    },
    
    videoTextures: {
        background: 'myVideo',  // Use myVideo as 'background' texture
        // Add more...
    }
};
```

### Step 3: Use in Code

**For Player Texture:**
```javascript
// In js/player.js, replace material creation with:
const texture = window.assetLoader.getTexture('player');
const material = new THREE.MeshLambertMaterial({ map: texture });
```

**For Video Background:**
```javascript
// In js/game.js, create a plane with video:
const videoTexture = window.assetLoader.getTexture('background');
const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshBasicMaterial({ map: videoTexture })
);
```

## 📁 Example File Structure

```
GTA/
├── assets/
│   ├── images/
│   │   ├── player.png      ← Your player image
│   │   ├── car.jpg         ← Your car texture
│   │   └── ground.png      ← Your ground texture
│   └── videos/
│       └── intro.mp4       ← Your intro video
├── js/
│   └── assets-config.js    ← Edit this file
└── ...
```

## ✅ That's It!

1. Copy files to `assets/` folders
2. Add entries to `assets-config.js`
3. Use `window.assetLoader.getTexture('name')` in your code

The game will automatically load all assets before starting!

## 💡 Tips

- **Image formats**: PNG (transparency), JPG (smaller size)
- **Video formats**: MP4 (best compatibility)
- **File names**: Use lowercase, no spaces (e.g., `player_texture.png`)
- **Refresh**: Press `Ctrl+F5` to clear cache after adding assets

## 🆘 Need Help?

Check `ASSETS_README.md` for detailed instructions and examples.


