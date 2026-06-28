// Global scene setup
let scene, camera, renderer, canvas;
let gameState = {
    isLoading: true,
    assetsLoaded: 0,
    totalAssets: 5
};

function initScene() {
    canvas = document.getElementById('canvas');

    // Scene
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x2a1a1a, 0.0008);
    scene.background = new THREE.Color(0x1a0a0a);

    // Camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        50000
    );
    camera.position.set(100, 150, 150);
    camera.lookAt(0, 0, 0);

    // Renderer
    renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function addLighting() {
    // Main directional light (sun)
    const sunLight = new THREE.DirectionalLight(0xff4400, 2);
    sunLight.position.set(500, 800, 300);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 4096;
    sunLight.shadow.mapSize.height = 4096;
    sunLight.shadow.camera.far = 10000;
    sunLight.shadow.camera.left = -2000;
    sunLight.shadow.camera.right = 2000;
    sunLight.shadow.camera.top = 2000;
    sunLight.shadow.camera.bottom = -2000;
    scene.add(sunLight);

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x4a2a2a, 0.8);
    scene.add(ambientLight);

    // Hemispherical light for sky
    const hemiLight = new THREE.HemisphereLight(0x8b4513, 0x1a0a0a, 1.2);
    scene.add(hemiLight);

    // Volumetric effect light
    const volumeLight = new THREE.PointLight(0xff6b35, 1.5, 5000);
    volumeLight.position.set(0, 200, 0);
    scene.add(volumeLight);
}

function updateLoadingProgress() {
    gameState.assetsLoaded++;
    const progress = Math.floor((gameState.assetsLoaded / gameState.totalAssets) * 100);
    document.getElementById('loadingProgress').textContent = progress + '%';

    if (gameState.assetsLoaded >= gameState.totalAssets) {
        setTimeout(() => {
            gameState.isLoading = false;
            document.getElementById('loadingScreen').style.display = 'none';
            document.getElementById('status').textContent = 'System: Operational';
        }, 500);
    }
}

export { scene, camera, renderer, canvas, gameState, initScene, addLighting, updateLoadingProgress };
