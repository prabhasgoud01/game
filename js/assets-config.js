// Asset Configuration - Add your images and videos here
// Place your files in the assets folder and reference them here

const ASSETS_CONFIG = {
    // Images to load (place in assets/images/)
    images: [
        // Example format:
        // { name: 'playerTexture', path: 'assets/images/player.png' },
        // { name: 'groundTexture', path: 'assets/images/ground.jpg' },
        // Add your images here:
    ],
    
    // Videos to load (place in assets/videos/)
    videos: [
        // Example format:
        // { name: 'backgroundVideo', path: 'assets/videos/background.mp4' },
        // Add your videos here:
    ],
    
    // Texture mappings (which images to use as textures)
    textures: {
        // Example:
        // player: 'playerTexture',
        // ground: 'groundTexture',
    },
    
    // Video textures (which videos to use as textures)
    videoTextures: {
        // Example:
        // background: 'backgroundVideo',
    }
};

// Export for use in other files
window.ASSETS_CONFIG = ASSETS_CONFIG;


