// Main Game Class
class Game {
    constructor() {
        // Set window.game early to avoid race conditions
        window.game = this;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();
        this.isPaused = false;
        this.isMobile = window.innerWidth <= 768;
        
        // Game state
        this.money = 5000;
        this.health = 100;
        this.maxHealth = 100;
        
        // Input state - improved for better responsiveness
        this.keys = {};
        this.mouse = { x: 0, y: 0 };
        this.mouseDelta = { x: 0, y: 0 };
        this.keyStates = {}; // Track key states for better input handling
        
        // Game objects
        this.player = null;
        this.vehicles = [];
        this.buildings = [];
        this.roads = [];
        this.palmTrees = [];
        
        // Infinite terrain system - optimized for performance
        this.loadedChunks = new Set();
        this.chunkSize = 200; // Size of each terrain chunk
        this.renderDistance = 2; // Reduced render distance (was 3) for better performance
        
        // Current vehicle (null if on foot)
        this.currentVehicle = null;
        this.vehicleEntryCooldown = false;
        
        // Initialize
        this.init();
    }
    
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb); // Sky blue
        this.scene.fog = new THREE.Fog(0x87ceeb, 100, 500);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 5, 10);
        
        // Create renderer
        const canvas = document.getElementById('game-canvas');
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 500;
        directionalLight.shadow.camera.left = -100;
        directionalLight.shadow.camera.right = 100;
        directionalLight.shadow.camera.top = 100;
        directionalLight.shadow.camera.bottom = -100;
        this.scene.add(directionalLight);
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Create city
        this.createCity();
        
        // Create player
        this.createPlayer();
        
        // Spawn vehicles
        this.spawnVehicles();
        
        // Start game loop after initialization
        requestAnimationFrame(() => this.animate());
    }
    
    setupEventListeners() {
        // Keyboard - improved input handling
        document.addEventListener('keydown', (e) => {
            if (!this.keys[e.code]) { // Only set if not already pressed
                this.keys[e.code] = true;
            }
            if (e.code === 'Escape') {
                this.togglePause();
            }
            e.preventDefault(); // Prevent default browser behavior
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
            e.preventDefault();
        });
        
        // Mouse
        document.addEventListener('mousemove', (e) => {
            if (!this.isPaused && !this.isMobile) {
                this.mouseDelta.x = e.movementX || 0;
                this.mouseDelta.y = e.movementY || 0;
            }
        });
        
        // Pointer lock for desktop
        const canvas = document.getElementById('game-canvas');
        canvas.addEventListener('click', () => {
            if (!this.isMobile && !this.isPaused) {
                canvas.requestPointerLock();
            }
        });
        
        // Mobile touch controls
        this.setupMobileControls();
        
        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.isMobile = window.innerWidth <= 768;
        });
    }
    
    setupMobileControls() {
        const buttons = ['btn-up', 'btn-down', 'btn-left', 'btn-right', 'btn-action', 'btn-jump'];
        buttons.forEach(btnId => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.handleMobileInput(btnId, true);
                });
                btn.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    this.handleMobileInput(btnId, false);
                });
            }
        });
    }
    
    handleMobileInput(btnId, pressed) {
        const keyMap = {
            'btn-up': 'KeyW',
            'btn-down': 'KeyS',
            'btn-left': 'KeyA',
            'btn-right': 'KeyD',
            'btn-action': 'KeyE',
            'btn-jump': 'Space'
        };
        
        if (keyMap[btnId]) {
            this.keys[keyMap[btnId]] = pressed;
        }
    }
    
    createCity() {
        // Create infinite ground system - generate initial chunks
        this.generateGroundChunks();
        
        // Generate initial city around origin
        this.generateChunk(0, 0);
        
        // Create Miami-style buildings with neon colors
        const buildingColors = [
            0xff6b9d, // Pink neon
            0x4dd0e1, // Teal/aqua
            0xffd700, // Gold/yellow
            0xff1493, // Deep pink
            0x00bfff, // Sky blue
            0xffa500, // Orange
            0x9370db, // Purple
            0xffffff, // White
            0xf0e68c, // Khaki
            0xff69b4  // Hot pink
        ];
        
        // Create more varied buildings
        for (let i = 0; i < 80; i++) {
            const width = 4 + Math.random() * 12;
            const height = 8 + Math.random() * 40;
            const depth = 4 + Math.random() * 12;
            
            const buildingGeometry = new THREE.BoxGeometry(width, height, depth);
            const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
            const buildingMaterial = new THREE.MeshLambertMaterial({ 
                color: color,
                emissive: color,
                emissiveIntensity: 0.2 // Subtle glow
            });
            const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
            
            // Place buildings along roads (not randomly)
            const roadX = Math.floor((Math.random() - 0.5) * 8) * 50;
            const roadZ = Math.floor((Math.random() - 0.5) * 8) * 50;
            const offsetX = (Math.random() - 0.5) * 15;
            const offsetZ = (Math.random() - 0.5) * 15;
            
            building.position.x = roadX + offsetX;
            building.position.z = roadZ + offsetZ;
            building.position.y = height / 2;
            building.castShadow = true;
            building.receiveShadow = true;
            
            // Add windows (illuminated)
            this.addWindows(building, width, height, depth, color);
            
            this.scene.add(building);
            this.buildings.push(building);
        }
        
        // Initial chunk generation is handled in generateChunk()
    }
    
    // Generate ground chunks for infinite terrain
    generateGroundChunks() {
        const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
        const chunkSize = this.chunkSize;
        
        // Create a large ground plane (much larger than before)
        const largeGroundGeometry = new THREE.PlaneGeometry(chunkSize * 20, chunkSize * 20);
        const largeGround = new THREE.Mesh(largeGroundGeometry, groundMaterial);
        largeGround.rotation.x = -Math.PI / 2;
        largeGround.position.y = 0;
        largeGround.receiveShadow = true;
        this.scene.add(largeGround);
    }
    
    // Generate a chunk of city at given chunk coordinates
    generateChunk(chunkX, chunkZ) {
        const chunkKey = `${chunkX},${chunkZ}`;
        if (this.loadedChunks.has(chunkKey)) {
            return; // Already loaded
        }
        this.loadedChunks.add(chunkKey);
        
        const chunkSize = this.chunkSize;
        const baseX = chunkX * chunkSize;
        const baseZ = chunkZ * chunkSize;
        
        // Generate buildings for this chunk
        this.generateBuildingsForChunk(baseX, baseZ, chunkSize);
        
        // Generate palm trees for this chunk
        this.generatePalmTreesForChunk(baseX, baseZ, chunkSize);
        
        // Generate roads for this chunk
        this.createRoadsForChunk(chunkX, chunkZ);
    }
    
    // Create roads for a specific chunk
    createRoadsForChunk(chunkX, chunkZ) {
        const roadMaterial = new THREE.MeshLambertMaterial({ color: 0x2a2a2a });
        const lineMaterial = new THREE.MeshLambertMaterial({ color: 0xffff00 });
        const crosswalkMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const chunkSize = this.chunkSize;
        
        // Generate roads in a grid pattern that extends infinitely
        const roadSpacing = 50;
        const startX = chunkX * chunkSize - chunkSize / 2;
        const startZ = chunkZ * chunkSize - chunkSize / 2;
        
        // Horizontal roads in this chunk
        for (let z = startZ; z < startZ + chunkSize; z += roadSpacing) {
            const roadGeometry = new THREE.PlaneGeometry(20, chunkSize + 20);
            const road = new THREE.Mesh(roadGeometry, roadMaterial);
            road.rotation.x = -Math.PI / 2;
            road.position.set(chunkX * chunkSize, 0.1, z);
            road.receiveShadow = true;
            this.scene.add(road);
            this.roads.push(road);
            
            // Road lines - reduced for performance (every 40 units instead of 20)
            for (let x = startX - 10; x < startX + chunkSize + 10; x += 40) {
                const lineGeometry = new THREE.PlaneGeometry(0.8, 8);
                const line = new THREE.Mesh(lineGeometry, lineMaterial);
                line.rotation.x = -Math.PI / 2;
                line.position.set(x, 0.11, z);
                this.scene.add(line);
            }
        }
        
        // Vertical roads in this chunk
        for (let x = startX; x < startX + chunkSize; x += roadSpacing) {
            const roadGeometry = new THREE.PlaneGeometry(chunkSize + 20, 20);
            const road = new THREE.Mesh(roadGeometry, roadMaterial);
            road.rotation.x = -Math.PI / 2;
            road.position.set(x, 0.1, chunkZ * chunkSize);
            road.receiveShadow = true;
            this.scene.add(road);
            this.roads.push(road);
            
            // Road lines - reduced for performance (every 40 units instead of 20)
            for (let z = startZ - 10; z < startZ + chunkSize + 10; z += 40) {
                const lineGeometry = new THREE.PlaneGeometry(8, 0.8);
                const line = new THREE.Mesh(lineGeometry, lineMaterial);
                line.rotation.x = -Math.PI / 2;
                line.position.set(x, 0.11, z);
                this.scene.add(line);
            }
        }
        
        // Crosswalks at intersections
        for (let x = startX; x < startX + chunkSize; x += roadSpacing) {
            for (let z = startZ; z < startZ + chunkSize; z += roadSpacing) {
                const crosswalkGeometry = new THREE.PlaneGeometry(18, 3);
                const crosswalk = new THREE.Mesh(crosswalkGeometry, crosswalkMaterial);
                crosswalk.rotation.x = -Math.PI / 2;
                crosswalk.position.set(x, 0.12, z);
                this.scene.add(crosswalk);
            }
        }
    }
    
    // Generate buildings for a specific chunk
    generateBuildingsForChunk(baseX, baseZ, chunkSize) {
        const buildingColors = [
            0xff6b9d, 0x4dd0e1, 0xffd700, 0xff1493, 0x00bfff,
            0xffa500, 0x9370db, 0xffffff, 0xf0e68c, 0xff69b4
        ];
        
        // Generate buildings in this chunk - reduced for performance
        const buildingCount = 8 + Math.floor(Math.random() * 5); // Reduced from 15-25 to 8-13
        for (let i = 0; i < buildingCount; i++) {
            const width = 4 + Math.random() * 12;
            const height = 8 + Math.random() * 40;
            const depth = 4 + Math.random() * 12;
            
            const buildingGeometry = new THREE.BoxGeometry(width, height, depth);
            const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
            const buildingMaterial = new THREE.MeshLambertMaterial({ 
                color: color,
                emissive: color,
                emissiveIntensity: 0.2
            });
            const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
            
            // Position within chunk
            const x = baseX + (Math.random() - 0.5) * chunkSize;
            const z = baseZ + (Math.random() - 0.5) * chunkSize;
            
            building.position.x = x;
            building.position.z = z;
            building.position.y = height / 2;
            building.castShadow = false; // Disable shadows for performance
            building.receiveShadow = false;
            
            // Skip windows for performance (too many small meshes)
            // this.addWindows(building, width, height, depth, color);
            
            this.scene.add(building);
            this.buildings.push(building);
        }
    }
    
    // Generate palm trees for a specific chunk - optimized
    generatePalmTreesForChunk(baseX, baseZ, chunkSize) {
        const treeCount = 10 + Math.floor(Math.random() * 8); // Reduced from 20-35 to 10-18
        
        for (let i = 0; i < treeCount; i++) {
            const treeGroup = new THREE.Group();
            
            // Trunk
            const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 3, 8);
            const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.y = 1.5;
            trunk.castShadow = true;
            treeGroup.add(trunk);
            
            // Palm fronds
            const frondCount = 8;
            for (let j = 0; j < frondCount; j++) {
                const angle = (j / frondCount) * Math.PI * 2;
                const frondGeometry = new THREE.ConeGeometry(0.1, 2, 3);
                const frondMaterial = new THREE.MeshLambertMaterial({ color: 0x228b22 });
                const frond = new THREE.Mesh(frondGeometry, frondMaterial);
                
                frond.position.set(
                    Math.cos(angle) * 0.5,
                    3.5,
                    Math.sin(angle) * 0.5
                );
                frond.rotation.z = angle;
                frond.castShadow = true;
                treeGroup.add(frond);
            }
            
            // Position within chunk
            const x = baseX + (Math.random() - 0.5) * chunkSize;
            const z = baseZ + (Math.random() - 0.5) * chunkSize;
            
            treeGroup.position.set(x, 0, z);
            treeGroup.castShadow = false; // Disable shadows for performance
            
            this.scene.add(treeGroup);
            this.palmTrees.push(treeGroup);
        }
    }
    
    addWindows(building, width, height, depth, buildingColor) {
        const windowGroup = new THREE.Group();
        const windowCountX = Math.floor(width / 2);
        const windowCountY = Math.floor(height / 3);
        
        for (let i = 0; i < windowCountX; i++) {
            for (let j = 0; j < windowCountY; j++) {
                if (Math.random() > 0.3) { // 70% chance of window
                    const windowGeometry = new THREE.PlaneGeometry(0.8, 1.2);
                    const windowColor = Math.random() > 0.5 ? 0xffff99 : 0xffcc99; // Yellow or orange glow
                    const windowMaterial = new THREE.MeshLambertMaterial({ 
                        color: windowColor,
                        emissive: windowColor,
                        emissiveIntensity: 0.8,
                        side: THREE.DoubleSide
                    });
                    const window = new THREE.Mesh(windowGeometry, windowMaterial);
                    
                    window.position.set(
                        -width/2 + (i + 0.5) * (width / windowCountX),
                        -height/2 + (j + 0.5) * (height / windowCountY),
                        depth/2 + 0.01
                    );
                    windowGroup.add(window);
                }
            }
        }
        
        building.add(windowGroup);
    }
    
    createPalmTrees() {
        for (let i = 0; i < 100; i++) {
            const treeGroup = new THREE.Group();
            
            // Trunk
            const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 3, 8);
            const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.y = 1.5;
            trunk.castShadow = true;
            treeGroup.add(trunk);
            
            // Palm fronds
            const frondCount = 8;
            for (let j = 0; j < frondCount; j++) {
                const angle = (j / frondCount) * Math.PI * 2;
                const frondGeometry = new THREE.ConeGeometry(0.1, 2, 3);
                const frondMaterial = new THREE.MeshLambertMaterial({ color: 0x228b22 });
                const frond = new THREE.Mesh(frondGeometry, frondMaterial);
                
                frond.position.set(
                    Math.cos(angle) * 0.5,
                    3.5,
                    Math.sin(angle) * 0.5
                );
                frond.rotation.z = angle;
                frond.castShadow = true;
                treeGroup.add(frond);
            }
            
            // Position trees along sidewalks
            const roadX = Math.floor((Math.random() - 0.5) * 8) * 50;
            const roadZ = Math.floor((Math.random() - 0.5) * 8) * 50;
            const side = Math.random() > 0.5 ? 1 : -1;
            const offset = (Math.random() * 10 + 5) * side;
            
            treeGroup.position.set(roadX + offset, 0, roadZ + (Math.random() - 0.5) * 20);
            treeGroup.castShadow = true;
            
            this.scene.add(treeGroup);
        }
    }
    
    // Traffic lights are now generated per chunk (can be added to createRoadsForChunk if needed)
    
    // Traffic lights can be added per chunk if needed
    
    createPlayer() {
        this.player = new Player(this.scene, this.camera, this.isMobile);
    }
    
    spawnVehicles() {
        // Spawn vehicles at random locations
        for (let i = 0; i < 10; i++) {
            const x = (Math.random() - 0.5) * 300;
            const z = (Math.random() - 0.5) * 300;
            const vehicle = new Vehicle(this.scene, x, 1, z);
            this.vehicles.push(vehicle);
        }
    }
    
    update(deltaTime) {
        if (this.isPaused) return;
        
        // Update player or vehicle
        if (this.currentVehicle) {
            this.currentVehicle.update(deltaTime, this.keys, this.mouseDelta);
            this.camera.position.copy(this.currentVehicle.mesh.position);
            this.camera.position.y += 2;
            this.camera.rotation.y = this.currentVehicle.mesh.rotation.y;
        } else {
            this.player.update(deltaTime, this.keys, this.mouseDelta);
            
            // Check for vehicle entry
            this.checkVehicleEntry();
        }
        
        // Update infinite terrain - generate chunks as player moves
        this.updateInfiniteTerrain();
        
        // Reset mouse delta after use
        this.mouseDelta.x = 0;
        this.mouseDelta.y = 0;
        
        // Update UI
        this.updateUI();
    }
    
    // Update infinite terrain system - generate chunks around player
    updateInfiniteTerrain() {
        const playerPos = this.currentVehicle 
            ? this.currentVehicle.mesh.position 
            : this.player.mesh.position;
        
        // Calculate current chunk
        const currentChunkX = Math.floor(playerPos.x / this.chunkSize);
        const currentChunkZ = Math.floor(playerPos.z / this.chunkSize);
        
        // Generate chunks around player
        for (let x = -this.renderDistance; x <= this.renderDistance; x++) {
            for (let z = -this.renderDistance; z <= this.renderDistance; z++) {
                const chunkX = currentChunkX + x;
                const chunkZ = currentChunkZ + z;
                this.generateChunk(chunkX, chunkZ);
            }
        }
    }
    
    checkVehicleEntry() {
        // Check for vehicle entry (E key or mobile action button)
        const actionPressed = this.keys['KeyE'] || this.keys['btn-action'];
        
        if (actionPressed && !this.vehicleEntryCooldown) {
            // Find nearest vehicle
            let nearestVehicle = null;
            let minDistance = Infinity;
            
            this.vehicles.forEach(vehicle => {
                const distance = this.player.mesh.position.distanceTo(vehicle.mesh.position);
                if (distance < 5 && distance < minDistance) {
                    minDistance = distance;
                    nearestVehicle = vehicle;
                }
            });
            
            if (nearestVehicle) {
                this.enterVehicle(nearestVehicle);
                // Cooldown to prevent rapid entry/exit
                this.vehicleEntryCooldown = true;
                setTimeout(() => {
                    this.vehicleEntryCooldown = false;
                }, 500);
            }
        }
    }
    
    enterVehicle(vehicle) {
        this.currentVehicle = vehicle;
        this.player.mesh.visible = false;
        document.getElementById('speedometer').classList.remove('hidden');
    }
    
    exitVehicle() {
        if (this.currentVehicle && !this.vehicleEntryCooldown) {
            // Position player near vehicle
            const offset = new THREE.Vector3(3, 0, 0);
            offset.applyQuaternion(this.currentVehicle.mesh.quaternion);
            this.player.mesh.position.copy(this.currentVehicle.mesh.position).add(offset);
            this.player.mesh.visible = true;
            
            this.currentVehicle = null;
            document.getElementById('speedometer').classList.add('hidden');
            
            // Cooldown to prevent rapid entry/exit
            this.vehicleEntryCooldown = true;
            setTimeout(() => {
                this.vehicleEntryCooldown = false;
            }, 500);
        }
    }
    
    updateUI() {
        // Update health bar
        const healthPercent = (this.health / this.maxHealth) * 100;
        document.getElementById('health-fill').style.width = healthPercent + '%';
        
        // Update money
        document.getElementById('money-amount').textContent = this.money.toLocaleString();
        
        // Update speedometer - show actual MPH (400 max)
        if (this.currentVehicle) {
            const speed = Math.abs(this.currentVehicle.speed); // Already in MPH scale
            document.getElementById('speed-value').textContent = Math.floor(speed);
        }
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        const pauseMenu = document.getElementById('pause-menu');
        if (this.isPaused) {
            pauseMenu.classList.remove('hidden');
            document.exitPointerLock();
        } else {
            pauseMenu.classList.add('hidden');
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const deltaTime = this.clock.getDelta();
        this.update(deltaTime);
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Export for use in other files
window.Game = Game;

