// UI Management
class UIManager {
    constructor() {
        this.minimapCanvas = document.getElementById('minimap-canvas');
        this.minimapCtx = this.minimapCanvas.getContext('2d');
        this.minimapCanvas.width = 200;
        this.minimapCanvas.height = 200;
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Start game button (hide controls overlay)
        const startBtn = document.getElementById('btn-start-game');
        if (startBtn) {
            startBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('Start game button clicked');
                
                const overlay = document.getElementById('controls-overlay');
                if (overlay) {
                    overlay.classList.add('hidden');
                    overlay.style.display = 'none';
                    console.log('Controls overlay hidden');
                }
                
                // Click canvas to enable pointer lock (for desktop)
                setTimeout(() => {
                    const canvas = document.getElementById('game-canvas');
                    if (canvas) {
                        if (window.game && !window.game.isMobile) {
                            canvas.click();
                            console.log('Canvas clicked for pointer lock');
                        }
                        // Focus canvas for keyboard input
                        canvas.focus();
                    }
                }, 100);
            });
            
            // Also support touch events for mobile
            startBtn.addEventListener('touchend', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const overlay = document.getElementById('controls-overlay');
                if (overlay) {
                    overlay.style.display = 'none';
                }
            });
        }
        
        // Pause menu buttons
        document.getElementById('btn-resume').addEventListener('click', () => {
            window.game.togglePause();
        });
        
        document.getElementById('btn-restart').addEventListener('click', () => {
            location.reload();
        });
        
        document.getElementById('btn-help').addEventListener('click', () => {
            document.getElementById('help-screen').classList.remove('hidden');
        });
        
        document.getElementById('btn-close-help').addEventListener('click', () => {
            document.getElementById('help-screen').classList.add('hidden');
        });
    }
    
    updateMinimap(playerPosition, vehicles) {
        const ctx = this.minimapCtx;
        const width = this.minimapCanvas.width;
        const height = this.minimapCanvas.height;
        
        // Clear
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, width, height);
        
        // Draw grid (roads)
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
            const pos = (i / 10) * width;
            ctx.beginPath();
            ctx.moveTo(pos, 0);
            ctx.lineTo(pos, height);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, pos);
            ctx.lineTo(width, pos);
            ctx.stroke();
        }
        
        // Scale factor (map shows 200x200 world units)
        const scale = width / 400;
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Draw vehicles
        ctx.fillStyle = '#ff6b6b';
        vehicles.forEach(vehicle => {
            const x = centerX + vehicle.mesh.position.x * scale;
            const y = centerY + vehicle.mesh.position.z * scale;
            if (x >= 0 && x < width && y >= 0 && y < height) {
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });
        
        // Draw player
        ctx.fillStyle = '#00ff00';
        const playerX = centerX + playerPosition.x * scale;
        const playerY = centerY + playerPosition.z * scale;
        if (playerX >= 0 && playerX < width && playerY >= 0 && playerY < height) {
            ctx.beginPath();
            ctx.arc(playerX, playerY, 4, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw direction indicator
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(playerX, playerY);
            ctx.lineTo(
                playerX + Math.sin(window.game.player.mesh.rotation.y) * 8,
                playerY + Math.cos(window.game.player.mesh.rotation.y) * 8
            );
            ctx.stroke();
        }
        
        // Draw center crosshair
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(centerX - 5, centerY);
        ctx.lineTo(centerX + 5, centerY);
        ctx.moveTo(centerX, centerY - 5);
        ctx.lineTo(centerX, centerY + 5);
        ctx.stroke();
    }
    
    updateMission(text) {
        document.getElementById('mission-text').textContent = text;
    }
}

window.UIManager = UIManager;

