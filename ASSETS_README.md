# Assets Guide - How to Add Your Images and Videos

## Folder Structure

Place your assets in these folders:

```
assets/
├── images/          # Put your image files here (.png, .jpg, .gif, etc.)
├── videos/          # Put your video files here (.mp4, .webm, etc.)
├── textures/        # Optional: pre-processed textures
└── models/          # Optional: 3D model files
```

## How to Add Assets

### Step 1: Place Your Files

1. **Images**: Copy your image files to `assets/images/`
   - Example: `assets/images/player.png`
   - Example: `assets/images/car.jpg`
   - Example: `assets/images/ground.png`

2. **Videos**: Copy your video files to `assets/videos/`
   - Example: `assets/videos/background.mp4`
   - Example: `assets/videos/cutscene.webm`

### Step 2: Configure in `js/assets-config.js`

Open `js/assets-config.js` and add your assets:

```javascript
const ASSETS_CONFIG = {
    images: [
        { name: 'playerTexture', path: 'assets/images/player.png' },
        { name: 'carTexture', path: 'assets/images/car.jpg' },
        { name: 'groundTexture', path: 'assets/images/ground.png' },
        // Add more images here...
    ],
    
    videos: [
        { name: 'backgroundVideo', path: 'assets/videos/background.mp4' },
        // Add more videos here...
    ],
    
    textures: {
        // Map texture names to image names
        player: 'playerTexture',
        car: 'carTexture',
        ground: 'groundTexture',
    },
    
    videoTextures: {
        // Map texture names to video names
        background: 'backgroundVideo',
    }
};
```

### Step 3: Use Assets in Code

#### Using Images as Textures

In your game code (e.g., `js/player.js`, `js/vehicle.js`):

```javascript
// Get a texture
const playerTexture = window.assetLoader.getTexture('player');

// Use it in a material
const material = new THREE.MeshLambertMaterial({ 
    map: playerTexture 
});
```

#### Using Videos as Textures

```javascript
// Get a video texture
const videoTexture = window.assetLoader.getTexture('background');

// Use it in a material
const material = new THREE.MeshBasicMaterial({ 
    map: videoTexture 
});

// Play the video
const video = window.assetLoader.getVideo('backgroundVideo');
video.play();
```

#### Using Images Directly

```javascript
// Get an image
const img = window.assetLoader.getImage('playerTexture');

// Use it for UI, canvas, etc.
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
ctx.drawImage(img, 0, 0);
```

## Supported Formats

### Images
- PNG (recommended for transparency)
- JPG/JPEG
- GIF
- WebP
- BMP

### Videos
- MP4 (recommended)
- WebM
- OGG

## Tips

1. **Optimize your assets**: Compress images and videos for web use
2. **Use appropriate sizes**: 
   - Textures: 512x512, 1024x1024, or 2048x2048
   - UI images: Match the display size
3. **Naming**: Use descriptive names without spaces
4. **Paths**: Always use relative paths starting with `assets/`

## Example: Adding a Player Texture

1. Save your player image as `assets/images/player.png`
2. Add to config:
   ```javascript
   images: [
       { name: 'playerTexture', path: 'assets/images/player.png' }
   ],
   textures: {
       player: 'playerTexture'
   }
   ```
3. Use in player.js:
   ```javascript
   const texture = window.assetLoader.getTexture('player');
   const material = new THREE.MeshLambertMaterial({ map: texture });
   ```

## Troubleshooting

- **Image not loading**: Check the file path is correct
- **Video not playing**: Ensure video format is supported (MP4 recommended)
- **Texture not showing**: Make sure you created the texture in the config
- **CORS errors**: Make sure you're running from a web server, not file://

## Need Help?

Check the browser console (F12) for error messages about missing files or loading issues.


