import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const size = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const aspectRatio = size.width / size.height;
const target = document.querySelector(".webgl");
//scene
const scene = new THREE.Scene();

//Texture
const textureLoader = new THREE.TextureLoader();
const doorColorTexture = textureLoader.load("/textures/doors/color.jpg");
const doorAlphaTexture = textureLoader.load("/textures/doors/alpha.jpg");

const matcap = textureLoader.load('/textures/matcaps/1.png')
matcap.colorSpace = THREE.SRGBColorSpace

doorColorTexture.colorSpace = THREE.SRGBColorSpace;
doorAlphaTexture.colorSpace = THREE.SRGBColorSpace;

//object
// const material = new THREE.MeshBasicMaterial({ });
// material.map = doorColorTexture
// material.transparent = true
// material.alphaMap = doorAlphaTexture
// material.side = THREE.DoubleSide 
// material.color = new THREE.Color("blue");
// material.wireframe = true;

// const material = new THREE.MeshNormalMaterial()
// // material.wireframe = true;
// material.flatShading =true;
// // const material = new THREE.MeshMatcapMaterial()
// // material.matcap = matcap
const material = new THREE.MeshMatcapMaterial()
material.matcap = matcap

const sphereGeometry = new THREE.SphereGeometry(0.5, 16, 16);
const sphere = new THREE.Mesh(sphereGeometry, material);
sphere.position.x = -2;
const planeGeometruy = new THREE.PlaneGeometry(1, 1, 4, 4);
const plane = new THREE.Mesh(planeGeometruy, material);

const TorusGeometry = new THREE.TorusGeometry(0.3, 0.2, 16, 32);
const torus = new THREE.Mesh(TorusGeometry, material);
torus.position.x = 2;

scene.add(sphere, plane, torus);

//camera
const camera = new THREE.PerspectiveCamera(75, aspectRatio);
camera.position.z = 4;
scene.add(camera);

//renderer
const renderer = new THREE.WebGLRenderer({ canvas: target });

renderer.setSize(size.width, size.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.render(scene, camera);

//controls
const controls = new OrbitControls(camera, target);
controls.enableDamping = true;

//resize
window.addEventListener("resize", () => {
  size.width = window.innerWidth;
  size.height = window.innerHeight;

  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();

  renderer.setSize(size.width, size.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

//animation
const clock = new THREE.Clock();
const tick = () => {
  const elapsedTime = clock.getElapsedTime();
  plane.rotation.x = elapsedTime * 0.3;
  sphere.rotation.x = elapsedTime * 0.3;
  torus.rotation.x = elapsedTime * 0.3;

  plane.rotation.y = elapsedTime * 0.3;
  sphere.rotation.y = elapsedTime * 0.3;
  torus.rotation.y = elapsedTime * 0.3;

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
};
tick();
