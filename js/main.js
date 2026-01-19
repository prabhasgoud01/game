// Main Entry Point
let game;
let uiManager;
let assetLoader;

window.addEventListener('DOMContentLoaded', () => {
    // Initialize asset loader
    assetLoader = new AssetLoader();
    window.assetLoader = assetLoader;
    
    // Set up loading progress
    const loadingProgress = document.querySelector('.loading-progress');
    const loadingText = document.querySelector('#loading-screen p');
    
    assetLoader.setProgressCallback((progress, loaded, total) => {
        if (loadingProgress) {
            loadingProgress.style.width = progress + '%';
        }
        if (loadingText && total > 0) {
            loadingText.textContent = `Loading assets... ${loaded}/${total}`;
        }
    });
    
    // Load assets
    const loadAssets = async () => {
        try {
            // Load images
            if (ASSETS_CONFIG.images && ASSETS_CONFIG.images.length > 0) {
                await assetLoader.loadImages(ASSETS_CONFIG.images);
            }
            
            // Load videos
            if (ASSETS_CONFIG.videos && ASSETS_CONFIG.videos.length > 0) {
                await assetLoader.loadVideos(ASSETS_CONFIG.videos);
            }
            
            // Create textures from images
            if (ASSETS_CONFIG.textures) {
                Object.keys(ASSETS_CONFIG.textures).forEach(textureName => {
                    const imageName = ASSETS_CONFIG.textures[textureName];
                    assetLoader.createTexture(textureName, imageName);
                });
            }
            
            // Create video textures
            if (ASSETS_CONFIG.videoTextures) {
                Object.keys(ASSETS_CONFIG.videoTextures).forEach(textureName => {
                    const videoName = ASSETS_CONFIG.videoTextures[textureName];
                    assetLoader.createVideoTexture(textureName, videoName);
                });
            }
            
            // Initialize game after assets are loaded
            initializeGame();
        } catch (error) {
            console.error('Error loading assets:', error);
            // Initialize game anyway
            initializeGame();
        }
    };
    
        // Initialize game function
        const initializeGame = () => {
            // Hide loading screen
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                if (loadingScreen) {
                    loadingScreen.style.display = 'none';
                }
            }, 500);
            
            // Initialize game
            game = new Game();
            window.game = game;
            
            // Initialize UI manager (after game is ready)
            setTimeout(() => {
                uiManager = new UIManager();
                window.uiManager = uiManager;
            }, 100);
        
        // Update minimap in game loop
        const originalUpdate = game.update.bind(game);
        game.update = function(deltaTime) {
            originalUpdate(deltaTime);
            
            // Update minimap
            if (game.player) {
                const playerPos = game.currentVehicle 
                    ? game.currentVehicle.mesh.position 
                    : game.player.mesh.position;
                uiManager.updateMinimap(playerPos, game.vehicles);
            }
        };
    };
    
    // Start loading assets
    if (ASSETS_CONFIG.images.length === 0 && ASSETS_CONFIG.videos.length === 0) {
        // No assets to load, initialize immediately
        initializeGame();
    } else {
        loadAssets();
    }
});

// Handle visibility change (pause when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && game && !game.isPaused) {
        game.togglePause();
    }
});

