// Vehicle Class
class Vehicle {
    constructor(scene, x, y, z) {
        this.scene = scene;
        
        // Vehicle properties - Ultra fast speed (400 MPH)
        this.speed = 0;
        this.maxSpeed = 400; // 400 MPH maximum speed
        this.acceleration = 150; // Much faster acceleration
        this.deceleration = 100; // Faster deceleration
        this.turnSpeed = 3; // Better turning at high speeds
        this.friction = 0.95; // Less friction for higher speeds
        this.exitCooldown = false;
        
        // Create vehicle mesh (simplified car)
        this.createVehicleMesh();
        this.mesh.position.set(x, y, z);
        this.mesh.castShadow = true;
        scene.add(this.mesh);
        
        // Physics
        this.velocity = new THREE.Vector3();
    }
    
    createVehicleMesh() {
        const group = new THREE.Group();
        
        // Car body
        const bodyGeometry = new THREE.BoxGeometry(2, 1, 4);
        const bodyMaterial = new THREE.MeshLambertMaterial({ 
            color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5) 
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.5;
        group.add(body);
        
        // Car roof
        const roofGeometry = new THREE.BoxGeometry(1.5, 0.8, 2);
        const roofMaterial = new THREE.MeshLambertMaterial({ color: 0x222222 });
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.set(0, 1.2, -0.3);
        group.add(roof);
        
        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        const wheelMaterial = new THREE.MeshLambertMaterial({ color: 0x111111 });
        
        const wheelPositions = [
            { x: -0.8, y: 0.4, z: 1.2 },
            { x: 0.8, y: 0.4, z: 1.2 },
            { x: -0.8, y: 0.4, z: -1.2 },
            { x: 0.8, y: 0.4, z: -1.2 }
        ];
        
        this.wheels = [];
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.rotation.z = Math.PI / 2;
            group.add(wheel);
            this.wheels.push(wheel);
        });
        
        this.mesh = group;
    }
    
    update(deltaTime, keys, mouseDelta) {
        // Acceleration
        if (keys['KeyW'] || keys['ArrowUp']) {
            this.speed = Math.min(this.speed + this.acceleration * deltaTime, this.maxSpeed);
        } else if (keys['KeyS'] || keys['ArrowDown']) {
            this.speed = Math.max(this.speed - this.acceleration * deltaTime, -this.maxSpeed * 0.5);
        } else {
            // Apply friction
            this.speed *= Math.pow(this.friction, deltaTime * 10);
            if (Math.abs(this.speed) < 0.1) {
                this.speed = 0;
            }
        }
        
        // Steering
        let turnAmount = 0;
        if (keys['KeyA'] || keys['ArrowLeft']) {
            turnAmount = -this.turnSpeed * deltaTime;
        }
        if (keys['KeyD'] || keys['ArrowRight']) {
            turnAmount = this.turnSpeed * deltaTime;
        }
        
        // Turn speed - adjusted for ultra-high speeds (more responsive at high speeds)
        const speedRatio = Math.abs(this.speed) / this.maxSpeed;
        const turnMultiplier = Math.min(speedRatio * 1.5, 1.0); // Better turning at high speeds
        this.mesh.rotation.y += turnAmount * turnMultiplier;
        
        // Mouse steering (for desktop) - check if game exists and is not mobile
        if (window.game && !window.game.isMobile && Math.abs(this.speed) > 0.1) {
            this.mesh.rotation.y += mouseDelta.x * 0.001 * turnMultiplier;
        }
        
        // Move vehicle
        const direction = new THREE.Vector3(0, 0, -1);
        direction.applyQuaternion(this.mesh.quaternion);
        this.mesh.position.add(direction.multiplyScalar(this.speed * deltaTime));
        
        // Keep vehicle on ground
        this.mesh.position.y = 1;
        
        // Animate wheels
        this.animateWheels(deltaTime);
        
        // Exit vehicle (E key or mobile action button)
        const exitPressed = keys['KeyE'] || keys['btn-action'];
        if (exitPressed && !this.exitCooldown) {
            window.game.exitVehicle();
            this.exitCooldown = true;
            setTimeout(() => {
                this.exitCooldown = false;
            }, 500);
        }
    }
    
    animateWheels(deltaTime) {
        const wheelRotationSpeed = this.speed * 2;
        this.wheels.forEach(wheel => {
            wheel.rotation.x += wheelRotationSpeed * deltaTime;
        });
        
        // Steering wheel rotation
        if (this.wheels.length >= 2) {
            const steerAngle = Math.sin(this.mesh.rotation.y) * 0.3;
            this.wheels[0].rotation.z = Math.PI / 2 + steerAngle;
            this.wheels[1].rotation.z = Math.PI / 2 + steerAngle;
        }
    }
}

window.Vehicle = Vehicle;

