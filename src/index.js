import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import GUI from "lil-gui";

const size = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const aspectRatio = size.width / size.height;
const target = document.querySelector(".webgl");
//scene
const scene = new THREE.Scene();

const gui = new GUI();

//Texture

// const matcap = textureLoader.load("/textures/matcaps/1.png");
// matcap.colorSpace = THREE.SRGBColorSpace;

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
// const material = new THREE.MeshMatcapMaterial();
// material.matcap = matcap;

// const gradient = textureLoader.load("/textures/gradients/5.jpg");
// gradient.magFilter = THREE.NearestFilter;
// gradient.minFilter = THREE.NearestFilter;
// gradient.generateMipmaps = false

// const ambientLight = new THREE.AmbientLight(0xffffff,0.5);
// scene.add(ambientLight);
// const pointLight = new THREE.PointLight(0xffffff,70);
// pointLight.position.set(2,3,4)
// scene.add(pointLight);

// const material = new THREE.MeshToonMaterial();
// material.gradientMap= gradient
const hdrLoader = new HDRLoader();
hdrLoader.load("textures/environmentMap/2k.hdr", (environmentMap) => {
  environmentMap.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = environmentMap;
  scene.environment = environmentMap;
});

const textureLoader = new THREE.TextureLoader();

const doorColorTexture = textureLoader.load("/textures/door/color.jpg");
doorColorTexture.colorSpace = THREE.SRGBColorSpace;

const doorColorAmbientTexture = textureLoader.load(
  "/textures/door/ambientOcclusion.jpg"
);

const doorAlphaTexture = textureLoader.load("/textures/door/alpha.jpg");
doorAlphaTexture.colorSpace = THREE.SRGBColorSpace;

const doorNormalTexture = textureLoader.load('/textures/door/normal.jpg')



const material = new THREE.MeshStandardMaterial();

material.roughness = 0;
material.metalness = 1;
material.map = doorColorTexture;
material.aoMap = doorColorAmbientTexture;
material.alphaMap = doorAlphaTexture
material.transparent = true
material.side = THREE.DoubleSide
material.normalMap= doorNormalTexture

gui.add(material, "roughness").min(0).max(1);
gui.add(material, "metalness").min(0).max(1);

const sphereGeometry = new THREE.SphereGeometry(0.5, 64, 64);
const sphere = new THREE.Mesh(sphereGeometry, material);
sphere.position.x = -2;
const planeGeometruy = new THREE.PlaneGeometry(1, 1, 100, 100);
const plane = new THREE.Mesh(planeGeometruy, material);

const TorusGeometry = new THREE.TorusGeometry(0.3, 0.2, 64, 128);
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
