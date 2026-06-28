import { initScene, addLighting, renderer, camera, scene, gameState } from './scene.js';
import { initTerrain } from './terrain.js';
import { createMonolith, animateMonolith } from './monolith.js';
import { createSpacecraft, animateSpacecraft } from './spacecraft.js';
import { createAtmosphere, animateAtmosphere } from './atmosphere.js';
import { setupControls, updateControls } from './controls.js';

function init() {
    initScene();
    addLighting();
    initTerrain();
    createMonolith();
    createSpacecraft();
    createAtmosphere();
    setupControls();

    // Start animation loop
    animate();
}

function animate() {
    requestAnimationFrame(animate);

    // Update game elements
    if (!gameState.isLoading) {
        updateControls();
        animateMonolith();
        animateSpacecraft();
        animateAtmosphere();
    }

    renderer.render(scene, camera);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
