import { scene, updateLoadingProgress } from './scene.js';

let terrainGroup = new THREE.Group();

function createTerrainTile(x, z, size = 500) {
    const geometry = new THREE.PlaneGeometry(size, size, 128, 128);

    // Create cracked texture using noise
    const positionAttribute = geometry.getAttribute('position');
    const vertex = new THREE.Vector3();

    for (let i = 0; i < positionAttribute.count; i++) {
        vertex.fromBufferAttribute(positionAttribute, i);
        
        // Perlin-like noise simulation with sine/cosine
        const noise = Math.sin(vertex.x * 0.01) * Math.cos(vertex.y * 0.01) + 
                     Math.sin(vertex.x * 0.005 + vertex.y * 0.005) * 0.5;
        vertex.z = noise * 80 + Math.random() * 30;
        
        positionAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    positionAttribute.needsUpdate = true;
    geometry.computeVertexNormals();

    // Material with cracked appearance
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base color: dark burnt orange
    ctx.fillStyle = '#4a2a1a';
    ctx.fillRect(0, 0, 512, 512);

    // Add cracks
    ctx.strokeStyle = '#ff6b35';
    ctx.lineWidth = 2;
    for (let i = 0; i < 100; i++) {
        const x1 = Math.random() * 512;
        const y1 = Math.random() * 512;
        const x2 = x1 + (Math.random() - 0.5) * 200;
        const y2 = y1 + (Math.random() - 0.5) * 200;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    // Add molten veins
    ctx.strokeStyle = 'rgba(255, 200, 100, 0.6)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 50; i++) {
        const x1 = Math.random() * 512;
        const y1 = Math.random() * 512;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        for (let j = 0; j < 5; j++) {
            const x = x1 + Math.random() * 100;
            const y = y1 + Math.random() * 100;
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearMipMapLinearFilter;

    const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.8,
        metalness: 0.1,
        color: 0x6b3a1a,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 0, z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    mesh.rotation.x = -Math.PI / 2;

    return mesh;
}

function createTerrainTiles() {
    terrainGroup.clear();
    const tileSize = 500;
    const gridSize = 5; // 5x5 grid of tiles
    const center = Math.floor(gridSize / 2);

    for (let x = -center; x <= center; x++) {
        for (let z = -center; z <= center; z++) {
            const tile = createTerrainTile(x * tileSize, z * tileSize, tileSize);
            terrainGroup.add(tile);
        }
    }
}

function addMoltenVeins() {
    const veinsGeometry = new THREE.BufferGeometry();
    const veinPositions = [];
    const veinColors = [];

    for (let i = 0; i < 50; i++) {
        const startX = (Math.random() - 0.5) * 2500;
        const startZ = (Math.random() - 0.5) * 2500;
        const startY = Math.random() * 100;

        for (let j = 0; j < 20; j++) {
            const t = j / 20;
            const x = startX + (Math.random() - 0.5) * 500;
            const z = startZ + (Math.random() - 0.5) * 500;
            const y = startY + Math.sin(t * Math.PI) * 50;

            veinPositions.push(x, y, z);

            // Color gradient from deep red to bright orange
            const hue = 0.05 + Math.random() * 0.1;
            const color = new THREE.Color().setHSL(hue, 1, 0.5);
            veinColors.push(color.r, color.g, color.b);
        }
    }

    veinsGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(veinPositions), 3));
    veinsGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(veinColors), 3));

    const veinMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        linewidth: 3,
        fog: false,
    });

    const veins = new THREE.LineSegments(veinsGeometry, veinMaterial);
    terrainGroup.add(veins);
}

function initTerrain() {
    createTerrainTiles();
    addMoltenVeins();
    scene.add(terrainGroup);
    updateLoadingProgress();
}

export { initTerrain, terrainGroup };
