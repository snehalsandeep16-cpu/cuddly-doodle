import { scene, camera, updateLoadingProgress } from './scene.js';

let skyMesh, particles;

function createAtmosphere() {
    // Blood-red sky dome
    const skyGeometry = new THREE.SphereGeometry(20000, 32, 32);
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 512;
    const ctx = skyCanvas.getContext('2d');

    // Gradient from deep red to blood red
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#4a0000');
    gradient.addColorStop(0.3, '#660000');
    gradient.addColorStop(0.7, '#cc0000');
    gradient.addColorStop(1, '#330000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    // Add atmospheric disturbance
    for (let i = 0; i < 100; i++) {
        ctx.fillStyle = `rgba(255, 100, 50, ${Math.random() * 0.1})`;
        ctx.fillRect(
            Math.random() * 512,
            Math.random() * 512,
            Math.random() * 50 + 10,
            Math.random() * 50 + 10
        );
    }

    const skyTexture = new THREE.CanvasTexture(skyCanvas);
    const skyMaterial = new THREE.MeshBasicMaterial({
        map: skyTexture,
        side: THREE.BackSide,
    });
    skyMesh = new THREE.Mesh(skyGeometry, skyMaterial);
    scene.add(skyMesh);

    createVolumericDust();
    updateLoadingProgress();
}

function createVolumericDust() {
    // Particle system for dust and volumetric fog effect
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 5000;
        positions[i * 3 + 1] = Math.random() * 2000;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5000;

        sizes[i] = Math.random() * 30 + 5;

        // Orange to red color
        colors[i * 3] = 0.8 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.2;
        colors[i * 3 + 2] = Math.random() * 0.1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 1,
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

function animateAtmosphere() {
    if (skyMesh) {
        skyMesh.position.copy(camera.position);
    }

    if (particles) {
        const positions = particles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += Math.sin(Date.now() * 0.0001 + i) * 0.05;
            if (positions[i + 1] > 2000) {
                positions[i + 1] = 0;
            }
        }
        particles.geometry.attributes.position.needsUpdate = true;
    }
}

export { createAtmosphere, animateAtmosphere };
