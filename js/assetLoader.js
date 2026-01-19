// Asset Loader for Images and Videos
class AssetLoader {
    constructor() {
        this.images = {};
        this.videos = {};
        this.textures = {};
        this.loadedCount = 0;
        this.totalCount = 0;
        this.onProgress = null;
        this.onComplete = null;
    }
    
    // Load an image
    loadImage(name, path) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.images[name] = img;
                this.loadedCount++;
                this.updateProgress();
                resolve(img);
            };
            img.onerror = () => {
                console.error(`Failed to load image: ${path}`);
                reject(new Error(`Failed to load image: ${path}`));
            };
            img.src = path;
        });
    }
    
    // Load multiple images
    loadImages(imageList) {
        this.totalCount += imageList.length;
        const promises = imageList.map(item => {
            const name = typeof item === 'string' ? item : item.name;
            const path = typeof item === 'string' ? item : item.path;
            return this.loadImage(name, path);
        });
        return Promise.all(promises);
    }
    
    // Load a video
    loadVideo(name, path) {
        return new Promise((resolve, reject) => {
            const video = document.createElement('video');
            video.preload = 'auto';
            video.muted = true;
            video.loop = true;
            
            video.onloadeddata = () => {
                this.videos[name] = video;
                this.loadedCount++;
                this.updateProgress();
                resolve(video);
            };
            
            video.onerror = () => {
                console.error(`Failed to load video: ${path}`);
                reject(new Error(`Failed to load video: ${path}`));
            };
            
            video.src = path;
            video.load();
        });
    }
    
    // Load multiple videos
    loadVideos(videoList) {
        this.totalCount += videoList.length;
        const promises = videoList.map(item => {
            const name = typeof item === 'string' ? item : item.name;
            const path = typeof item === 'string' ? item : item.path;
            return this.loadVideo(name, path);
        });
        return Promise.all(promises);
    }
    
    // Create Three.js texture from image
    createTexture(name, imageName) {
        if (!this.images[imageName]) {
            console.error(`Image not found: ${imageName}`);
            return null;
        }
        
        const texture = new THREE.Texture(this.images[imageName]);
        texture.needsUpdate = true;
        texture.flipY = false; // For web textures
        this.textures[name] = texture;
        return texture;
    }
    
    // Create Three.js video texture
    createVideoTexture(name, videoName) {
        if (!this.videos[videoName]) {
            console.error(`Video not found: ${videoName}`);
            return null;
        }
        
        const video = this.videos[videoName];
        const texture = new THREE.VideoTexture(video);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        this.textures[name] = texture;
        return texture;
    }
    
    // Get loaded image
    getImage(name) {
        return this.images[name] || null;
    }
    
    // Get loaded video
    getVideo(name) {
        return this.videos[name] || null;
    }
    
    // Get texture
    getTexture(name) {
        return this.textures[name] || null;
    }
    
    // Update progress
    updateProgress() {
        if (this.onProgress) {
            const progress = this.totalCount > 0 ? (this.loadedCount / this.totalCount) * 100 : 0;
            this.onProgress(progress, this.loadedCount, this.totalCount);
        }
        
        if (this.loadedCount >= this.totalCount && this.onComplete) {
            this.onComplete();
        }
    }
    
    // Set progress callback
    setProgressCallback(callback) {
        this.onProgress = callback;
    }
    
    // Set complete callback
    setCompleteCallback(callback) {
        this.onComplete = callback;
    }
}

window.AssetLoader = AssetLoader;


