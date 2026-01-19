// Player Class
class Player {
    constructor(scene, camera, isMobile = false) {
        this.scene = scene;
        this.camera = camera;
        this.isMobile = isMobile;
        
        // Create realistic human player model using better geometry
        this.mesh = new THREE.Group();
        
        // Body colors - Tommy Vercetti style (teal/aqua shirt, blue jeans, white sneakers)
        const skinColor = 0xffdbac;
        const shirtColor = 0x4dd0e1; // Teal/aqua color
        const pantsColor = 0x1e88e5; // Blue jeans
        const shoeColor = 0xffffff; // White sneakers
        
        // Head - More realistic rounded shape
        const headGeometry = new THREE.SphereGeometry(0.25, 32, 32);
        const headMaterial = new THREE.MeshLambertMaterial({ color: skinColor });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.scale.set(1, 1.2, 0.9); // More oval/realistic head shape
        head.position.y = 1.5;
        head.castShadow = true;
        this.mesh.add(head);
        
        // Neck
        const neckGeometry = new THREE.CylinderGeometry(0.12, 0.15, 0.2, 16);
        const neckMaterial = new THREE.MeshLambertMaterial({ color: skinColor });
        const neck = new THREE.Mesh(neckGeometry, neckMaterial);
        neck.position.y = 1.3;
        neck.castShadow = true;
        this.mesh.add(neck);
        
        // Body/Torso - More human-like proportions
        const bodyGeometry = new THREE.BoxGeometry(0.55, 0.7, 0.35);
        const bodyMaterial = new THREE.MeshLambertMaterial({ color: shirtColor });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.95;
        body.castShadow = true;
        this.mesh.add(body);
        
        // Shoulders
        const shoulderGeometry = new THREE.BoxGeometry(0.7, 0.25, 0.4);
        const shoulderMaterial = new THREE.MeshLambertMaterial({ color: shirtColor });
        const shoulders = new THREE.Mesh(shoulderGeometry, shoulderMaterial);
        shoulders.position.y = 1.15;
        shoulders.castShadow = true;
        this.mesh.add(shoulders);
        
        // Left Upper Arm
        const upperArmGeometry = new THREE.CylinderGeometry(0.1, 0.12, 0.4, 16);
        const armMaterial = new THREE.MeshLambertMaterial({ color: skinColor });
        const leftUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
        leftUpperArm.position.set(-0.4, 0.95, 0);
        leftUpperArm.rotation.z = 0.2;
        leftUpperArm.castShadow = true;
        this.mesh.add(leftUpperArm);
        
        // Left Forearm
        const forearmGeometry = new THREE.CylinderGeometry(0.08, 0.1, 0.35, 16);
        const leftForearm = new THREE.Mesh(forearmGeometry, armMaterial);
        leftForearm.position.set(-0.65, 0.7, 0);
        leftForearm.rotation.z = 0.3;
        leftForearm.castShadow = true;
        this.mesh.add(leftForearm);
        
        // Right Upper Arm
        const rightUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
        rightUpperArm.position.set(0.4, 0.95, 0);
        rightUpperArm.rotation.z = -0.2;
        rightUpperArm.castShadow = true;
        this.mesh.add(rightUpperArm);
        
        // Right Forearm
        const rightForearm = new THREE.Mesh(forearmGeometry, armMaterial);
        rightForearm.position.set(0.65, 0.7, 0);
        rightForearm.rotation.z = -0.3;
        rightForearm.castShadow = true;
        this.mesh.add(rightForearm);
        
        // Hands
        const handGeometry = new THREE.SphereGeometry(0.1, 16, 16);
        const handMaterial = new THREE.MeshLambertMaterial({ color: skinColor });
        const leftHand = new THREE.Mesh(handGeometry, handMaterial);
        leftHand.position.set(-0.75, 0.5, 0);
        leftHand.castShadow = true;
        this.mesh.add(leftHand);
        
        const rightHand = new THREE.Mesh(handGeometry, handMaterial);
        rightHand.position.set(0.75, 0.5, 0);
        rightHand.castShadow = true;
        this.mesh.add(rightHand);
        
        // Left Thigh
        const thighGeometry = new THREE.CylinderGeometry(0.12, 0.15, 0.5, 16);
        const legMaterial = new THREE.MeshLambertMaterial({ color: pantsColor });
        const leftThigh = new THREE.Mesh(thighGeometry, legMaterial);
        leftThigh.position.set(-0.18, 0.35, 0);
        leftThigh.castShadow = true;
        this.mesh.add(leftThigh);
        
        // Right Thigh
        const rightThigh = new THREE.Mesh(thighGeometry, legMaterial);
        rightThigh.position.set(0.18, 0.35, 0);
        rightThigh.castShadow = true;
        this.mesh.add(rightThigh);
        
        // Left Calf
        const calfGeometry = new THREE.CylinderGeometry(0.1, 0.12, 0.4, 16);
        const leftCalf = new THREE.Mesh(calfGeometry, legMaterial);
        leftCalf.position.set(-0.18, -0.05, 0);
        leftCalf.castShadow = true;
        this.mesh.add(leftCalf);
        
        // Right Calf
        const rightCalf = new THREE.Mesh(calfGeometry, legMaterial);
        rightCalf.position.set(0.18, -0.05, 0);
        rightCalf.castShadow = true;
        this.mesh.add(rightCalf);
        
        // Left Foot - More realistic shoe shape
        const footGeometry = new THREE.BoxGeometry(0.2, 0.12, 0.3);
        const footMaterial = new THREE.MeshLambertMaterial({ color: shoeColor });
        const leftFoot = new THREE.Mesh(footGeometry, footMaterial);
        leftFoot.position.set(-0.18, -0.28, 0.08);
        leftFoot.castShadow = true;
        this.mesh.add(leftFoot);
        
        // Right Foot
        const rightFoot = new THREE.Mesh(footGeometry, footMaterial);
        rightFoot.position.set(0.18, -0.28, 0.08);
        rightFoot.castShadow = true;
        this.mesh.add(rightFoot);
        
        // Position the entire player model
        this.mesh.position.set(0, 0.5, 0);
        this.mesh.castShadow = true;
        scene.add(this.mesh);
        
        // No animations - static human model
        
        // Player properties - improved for better control
        this.speed = 7; // Faster movement
        this.rotationSpeed = 3; // Faster rotation
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
        
        // Camera offset
        this.cameraOffset = new THREE.Vector3(0, 2, 5);
        this.cameraRotation = { x: 0, y: 0 };
        
        // Jump properties
        this.isGrounded = true;
        this.jumpForce = 10; // Increased jump force for better feel
        this.gravity = -25; // Slightly stronger gravity
        this.verticalVelocity = 0;
    }
    
    update(deltaTime, keys, mouseDelta) {
        // Handle rotation from mouse - improved sensitivity
        if (!this.isMobile) {
            this.cameraRotation.y -= mouseDelta.x * 0.003; // Increased sensitivity
            this.cameraRotation.x -= mouseDelta.y * 0.003;
            this.cameraRotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, this.cameraRotation.x));
        }
        
        // Movement direction
        this.direction.set(0, 0, 0);
        
        if (keys['KeyW'] || keys['ArrowUp']) {
            this.direction.z -= 1;
        }
        if (keys['KeyS'] || keys['ArrowDown']) {
            this.direction.z += 1;
        }
        if (keys['KeyA'] || keys['ArrowLeft']) {
            this.direction.x -= 1;
        }
        if (keys['KeyD'] || keys['ArrowRight']) {
            this.direction.x += 1;
        }
        
        // Normalize direction
        if (this.direction.length() > 0) {
            this.direction.normalize();
            
            // Apply camera rotation to movement
            const cameraYaw = this.cameraRotation.y;
            const rotatedDirection = new THREE.Vector3(
                this.direction.x * Math.cos(cameraYaw) - this.direction.z * Math.sin(cameraYaw),
                0,
                this.direction.x * Math.sin(cameraYaw) + this.direction.z * Math.cos(cameraYaw)
            );
            
            // Move player - improved responsiveness
            const moveSpeed = this.speed * deltaTime;
            this.mesh.position.add(rotatedDirection.multiplyScalar(moveSpeed));
            
            // Rotate player to face movement direction smoothly
            if (rotatedDirection.length() > 0) {
                const targetRotation = Math.atan2(rotatedDirection.x, rotatedDirection.z);
                // Smooth rotation
                let currentRotation = this.mesh.rotation.y;
                let rotationDiff = targetRotation - currentRotation;
                
                // Normalize rotation difference
                while (rotationDiff > Math.PI) rotationDiff -= 2 * Math.PI;
                while (rotationDiff < -Math.PI) rotationDiff += 2 * Math.PI;
                
                this.mesh.rotation.y += rotationDiff * 0.15; // Smooth rotation speed
            }
        }
        
        // Jump - improved responsiveness (no cooldown)
        const jumpPressed = keys['Space'] || keys['btn-jump'];
        if (jumpPressed && this.isGrounded) {
            this.verticalVelocity = this.jumpForce;
            this.isGrounded = false;
        }
        
        // Apply gravity
        this.verticalVelocity += this.gravity * deltaTime;
        this.mesh.position.y += this.verticalVelocity * deltaTime;
        
        // Ground collision (adjusted for human model)
        if (this.mesh.position.y < 0.5) {
            this.mesh.position.y = 0.5;
            this.verticalVelocity = 0;
            this.isGrounded = true;
        }
        
        // Update camera position
        this.updateCamera();
    }
    
    // No animations - removed as requested
    
    updateCamera() {
        // Third-person camera
        const cameraPosition = new THREE.Vector3();
        cameraPosition.copy(this.mesh.position);
        cameraPosition.y += this.cameraOffset.y;
        
        // Calculate camera offset based on rotation
        const offset = new THREE.Vector3(
            Math.sin(this.cameraRotation.y) * this.cameraOffset.z,
            Math.sin(this.cameraRotation.x) * 2,
            Math.cos(this.cameraRotation.y) * this.cameraOffset.z
        );
        
        cameraPosition.add(offset);
        this.camera.position.copy(cameraPosition);
        
        // Look at player (adjusted for human model - head is at ~1.4 units)
        const lookAt = new THREE.Vector3(
            this.mesh.position.x,
            this.mesh.position.y + 1.2,
            this.mesh.position.z
        );
        this.camera.lookAt(lookAt);
    }
}

window.Player = Player;

