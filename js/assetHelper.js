// Helper functions for using assets in the game

// Apply texture to a material
function applyTextureToMaterial(material, textureName) {
    if (window.assetLoader) {
        const texture = window.assetLoader.getTexture(textureName);
        if (texture) {
            material.map = texture;
            material.needsUpdate = true;
            return true;
        }
    }
    return false;
}

// Create material with texture
function createTexturedMaterial(textureName, options = {}) {
    const materialOptions = {
        ...options
    };
    
    if (window.assetLoader) {
        const texture = window.assetLoader.getTexture(textureName);
        if (texture) {
            materialOptions.map = texture;
        }
    }
    
    return new THREE.MeshLambertMaterial(materialOptions);
}

// Apply video texture to a material
function applyVideoTextureToMaterial(material, videoTextureName) {
    if (window.assetLoader) {
        const texture = window.assetLoader.getTexture(videoTextureName);
        if (texture) {
            material.map = texture;
            material.needsUpdate = true;
            
            // Play the video
            const videoName = window.ASSETS_CONFIG?.videoTextures?.[videoTextureName];
            if (videoName) {
                const video = window.assetLoader.getVideo(videoName);
                if (video) {
                    video.play();
                }
            }
            return true;
        }
    }
    return false;
}

// Replace mesh material with texture
function replaceMeshMaterial(mesh, textureName) {
    if (mesh && mesh.material) {
        const texture = window.assetLoader?.getTexture(textureName);
        if (texture) {
            if (Array.isArray(mesh.material)) {
                mesh.material.forEach(mat => {
                    mat.map = texture;
                    mat.needsUpdate = true;
                });
            } else {
                mesh.material.map = texture;
                mesh.material.needsUpdate = true;
            }
            return true;
        }
    }
    return false;
}

// Export functions
window.applyTextureToMaterial = applyTextureToMaterial;
window.createTexturedMaterial = createTexturedMaterial;
window.applyVideoTextureToMaterial = applyVideoTextureToMaterial;
window.replaceMeshMaterial = replaceMeshMaterial;


