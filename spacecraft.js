import { scene, updateLoadingProgress } from './scene.js';

let spacecraft;

function createSpacecraft() {
    const spacecraftGroup = new THREE.Group();

    // Main hull - sleek mechanical body
    const hullGeometry = new THREE.ConeGeometry(40, 120, 16);
    const hullMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a2a3a,
        metalness: 0.9,
        roughness: 0.3,
        emissive: 0x1a1a2a,
    });
    const hull = new THREE.Mesh(hullGeometry, hullMaterial);
    hull.rotation.z = Math.PI / 2;
    hull.castShadow = true;
    spacecraftGroup.add(hull);

    // Cockpit window
    const cockpitGeometry = new THREE.SphereGeometry(15, 16, 16);
    const cockpitMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        metalness: 0.95,
        roughness: 0.1,
        emissive: 0x0099ff,
        emissiveIntensity: 0.7,
    });
    const cockpit = new THREE.Mesh(cockpitGeometry, cockpitMaterial);
    cockpit.position.set(60, 0, 0);
    spacecraftGroup.add(cockpit);

    // Engine pods
    for (let i = -1; i <= 1; i += 2) {
        const engineGeometry = new THREE.CylinderGeometry(12, 12, 40, 8);
        const engineMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3a2a,
            metalness: 0.8,
            roughness: 0.4,
        });
        const engine = new THREE.Mesh(engineGeometry, engineMaterial);
        engine.position.set(-40, i * 35, 0);
        engine.rotation.z = Math.PI / 2;
        spacecraftGroup.add(engine);

        // Engine glow
        const glowGeometry = new THREE.SphereGeometry(15, 8, 8);
        const glowMaterial = new THREE.MeshStandardMaterial({
            color: 0xff6b35,
            emissive: 0xff4400,
            emissiveIntensity: 0.8,
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        glow.position.set(-60, i * 35, 0);
        spacecraftGroup.add(glow);
    }

    // Stabilizer fins
    for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;
        const finGeometry = new THREE.BoxGeometry(15, 80, 5);
        const finMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a2a,
            metalness: 0.7,
            roughness: 0.5,
        });
        const fin = new THREE.Mesh(finGeometry, finMaterial);
        fin.position.set(-50, 0, 0);
        fin.rotation.z = angle;
        spacecraftGroup.add(fin);
    }

    spacecraftGroup.position.set(300, 200, -400);
    spacecraftGroup.scale.set(1.5, 1.5, 1.5);
    spacecraft = spacecraftGroup;
    scene.add(spacecraft);
    updateLoadingProgress();
}

function animateSpacecraft() {
    if (spacecraft) {
        const time = Date.now() * 0.0002;
        
        // Gentle floating motion
        spacecraft.position.y = 200 + Math.sin(time) * 30;
        spacecraft.rotation.y += 0.0005;
        spacecraft.rotation.x = Math.sin(time * 0.5) * 0.1;
        
        // Make it appear to scan the terrain
        spacecraft.lookAt(0, 0, 0);
    }
}

export { createSpacecraft, animateSpacecraft };
