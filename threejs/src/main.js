import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color("#a3a3a3");

const camera = new THREE.OrthographicCamera(
  -6, // left
  6, // right
  9, // top
  -9, // bottom
  0.1, // near
  100, // far
);

camera.position.set(0, 0, 10);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
});

renderer.setSize(360, 540);

document.querySelector("#game-container").replaceChildren(renderer.domElement);

const sunGeometry = new THREE.CircleGeometry(0.6, 48);

const sunMaterial = new THREE.MeshBasicMaterial({
  color: "#ffcc55",
});

const sun = new THREE.Mesh(sunGeometry, sunMaterial);

sun.position.set(0, 2, 0);

scene.add(sun);

renderer.render(scene, camera);
