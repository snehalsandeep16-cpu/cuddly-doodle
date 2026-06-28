import { camera } from './scene.js';

const controls = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
    speed: 100,
};

const velocity = new THREE.Vector3();
const acceleration = 0.1;
const damping = 0.92;

function setupControls() {
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('click', onMouseClick);
}

function onKeyDown(event) {
    const key = event.key.toLowerCase();
    if (key === 'w') controls.forward = true;
    if (key === 's') controls.backward = true;
    if (key === 'a') controls.left = true;
    if (key === 'd') controls.right = true;
    if (key === ' ') controls.up = true;
    if (key === 'shift') controls.down = true;
}

function onKeyUp(event) {
    const key = event.key.toLowerCase();
    if (key === 'w') controls.forward = false;
    if (key === 's') controls.backward = false;
    if (key === 'a') controls.left = false;
    if (key === 'd') controls.right = false;
    if (key === ' ') controls.up = false;
    if (key === 'shift') controls.down = false;
}

let mouseX = 0;
let mouseY = 0;
let euler = new THREE.Euler(0, 0, 0, 'YXZ');
let direction = new THREE.Vector3();

function onMouseMove(event) {
    const movementX = event.movementX || event.mozMovementX || 0;
    const movementY = event.movementY || event.mozMovementY || 0;

    euler.setFromQuaternion(camera.quaternion);
    euler.rotateY(-movementX * 0.002);
    euler.rotateX(-movementY * 0.002);
    euler.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.x));
    camera.quaternion.setFromEuler(euler);
}

function onMouseClick() {
    document.body.requestPointerLock = document.body.requestPointerLock || document.body.mozRequestPointerLock;
    document.body.requestPointerLock();
}

function updateControls() {
    direction.z = Number(controls.forward) - Number(controls.backward);
    direction.x = Number(controls.right) - Number(controls.left);
    direction.y = Number(controls.up) - Number(controls.down);
    direction.normalize();

    velocity.addScaledVector(direction, acceleration * controls.speed);
    velocity.multiplyScalar(damping);

    camera.position.addScaledVector(velocity, 0.016); // 60fps delta time

    // Update HUD coordinates
    document.getElementById('coords').textContent = 
        `Position: ${camera.position.x.toFixed(0)}, ${camera.position.y.toFixed(0)}, ${camera.position.z.toFixed(0)}`;
}

export { setupControls, updateControls, controls };
