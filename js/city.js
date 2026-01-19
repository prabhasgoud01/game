// City Generation and Management
class City {
    constructor(scene) {
        this.scene = scene;
        this.buildings = [];
        this.roads = [];
    }
    
    generate() {
        // This is handled in game.js createCity()
        // But we can add more city features here if needed
    }
    
    addBuilding(x, y, z, width, height, depth, color) {
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshLambertMaterial({ color: color });
        const building = new THREE.Mesh(geometry, material);
        building.position.set(x, y + height / 2, z);
        building.castShadow = true;
        building.receiveShadow = true;
        this.scene.add(building);
        this.buildings.push(building);
        return building;
    }
}

window.City = City;


