import { scene, updateLoadingProgress } from './scene.js';

let monolith;

function createMonolith() {
    const monolithGroup = new THREE.Group();

    // Main tower structure
    const towerGeometry = new THREE.BoxGeometry(300, 3000, 200);
    const towerMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a0a0a,
        roughness: 0.9,
        metalness: 0.1,
        emissive: 0x2a1a1a,
    });

    const tower = new THREE.Mesh(towerGeometry, towerMaterial);
    tower.position.y = 1500;
    tower.castShadow = true;
    tower.receiveShadow = true;
    monolithGroup.add(tower);

    // Add fractures and scorches
    const fractureGeometry = new THREE.BoxGeometry(280, 2900, 180);
    const fractureMaterial = new THREE.MeshStandardMaterial({
        color: 0x330000,
        roughness: 0.95,
        metalness: 0.05,
        wireframe: false,
    });

    const fractures = new THREE.Mesh(fractureGeometry, fractureMaterial);
    fractures.position.y = 1500;
    fractures.position.x = 5;
    fractures.position.z = 3;
    fractures.castShadow = true;
    monolithGroup.add(fractures);

    // Create cracks pattern
    for (let i = 0; i < 30; i++) {
        const crackGeometry = new THREE.BoxGeometry(
            20 + Math.random() * 40,
            300 + Math.random() * 500,
            5 + Math.random() * 10
        );
        const crackMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000,
            roughness: 1,
            metalness: 0,
        });
        const crack = new THREE.Mesh(crackGeometry, crackMaterial);
        crack.position.y = 1000 + Math.random() * 1000;
        crack.position.x = (Math.random() - 0.5) * 250;
        crack.position.z = (Math.random() - 0.5) * 150;
        crack.rotation.z = Math.random() * Math.PI;
        monolithGroup.add(crack);
    }

    // Glowing edges (emissive lines)
    for (let i = 0; i < 4; i++) {
        const edgeGeometry = new THREE.BoxGeometry(5, 3000, 2);
        const edgeMaterial = new THREE.MeshStandardMaterial({
            color: 0xff4400,
            emissive: 0xff6b35,
            emissiveIntensity: 0.5,
            metalness: 0.8,
        });
        const edge = new THREE.Mesh(edgeGeometry, edgeMaterial);
        edge.position.y = 1500;
        edge.position.x = 140 * (i % 2 === 0 ? 1 : -1);
        edge.position.z = 95 * (i < 2 ? 1 : -1);
        monolithGroup.add(edge);
    }

    monolithGroup.position.set(-1200, 0, 500);
    monolith = monolithGroup;
    scene.add(monolith);
    updateLoadingProgress();
}

function animateMonolith() {
    if (monolith) {
        // Slight sway and glow pulse
        const time = Date.now() * 0.0001;
        monolith.rotation.z = Math.sin(time * 0.5) * 0.002;
        monolith.rotation.x = Math.cos(time * 0.3) * 0.001;
    }
}

export { createMonolith, animateMonolith };
