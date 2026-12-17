import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import modelUrl from '../../assets/togym-dumbbell.glb?url';

function createFallbackDumbbell() {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: '#85818d', metalness: 0.82, roughness: 0.24 });
  const purple = new THREE.MeshStandardMaterial({ color: '#a91af0', metalness: 0.58, roughness: 0.22, emissive: '#4c0870', emissiveIntensity: 0.7 });
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.45, 24), metal);
  bar.rotation.z = Math.PI / 2;
  group.add(bar);
  [-0.72, 0.72].forEach(x => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.22, 32), metal);
    plate.rotation.x = Math.PI / 2;
    plate.position.x = x;
    group.add(plate);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 24), purple);
    cap.rotation.x = Math.PI / 2;
    cap.position.x = x;
    group.add(cap);
  });
  return group;
}

export default function DumbbellScene({ scrollProgress }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    let frame = 0;
    let modelGroup;
    let modelLoaded = false;
    let disposed = false;
    let inView = false;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.1, 5.5);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x24122f, 2.1));
    const keyLight = new THREE.DirectionalLight(0xfff4ff, 3.4);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const purpleLight = new THREE.PointLight(0x9c16f2, 24, 9, 2);
    purpleLight.position.set(2, -0.3, 2);
    scene.add(purpleLight);

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.appendChild(renderer.domElement);
    } catch {
      host.classList.add('three-unavailable');
      return undefined;
    }

    modelGroup = new THREE.Group();
    scene.add(modelGroup);
    const groundRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.28, 0.012, 8, 110),
      new THREE.MeshBasicMaterial({ color: 0xc734ff, transparent: true, opacity: 0.68 }),
    );
    groundRing.rotation.x = Math.PI / 2.5;
    groundRing.position.y = -0.82;
    groundRing.scale.set(1.35, 0.62, 1);
    scene.add(groundRing);

    const loader = new GLTFLoader();
    loader.load(modelUrl, gltf => {
      if (disposed) return;
      // Normalize the supplied model around the origin so one camera frame fits desktop and mobile.
      const model = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());
      const scale = 2.45 / Math.max(size.x, size.y, size.z, 0.01);
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
      model.traverse(child => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      modelGroup.add(model);
      modelLoaded = true;
    }, undefined, () => {
      if (!disposed && !modelLoaded) modelGroup.add(createFallbackDumbbell());
    });

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    const render = () => {
      if (disposed || !inView || document.hidden) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();
      const progress = scrollProgress?.current ?? 0;
      if (modelGroup) {
        modelGroup.rotation.y = reducedMotion ? 0.22 : elapsed * 0.18 + progress * Math.PI * 1.35;
        modelGroup.rotation.x = reducedMotion ? 0.12 : 0.12 + Math.sin(progress * Math.PI * 2) * 0.08;
        modelGroup.position.y = reducedMotion ? 0 : Math.sin(elapsed * 0.7) * 0.055;
      }
      groundRing.rotation.z = reducedMotion ? 0 : progress * 0.42;
      renderer.render(scene, camera);
    };
    // Stop the WebGL render loop while the hero is out of view or the tab is backgrounded.
    const visibilityObserver = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !frame && !document.hidden) frame = requestAnimationFrame(render);
      else if (!inView && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold: 0 }) : null;
    if (visibilityObserver) visibilityObserver.observe(host);
    else {
      inView = true;
      render();
    }
    const onVisibilityChange = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!document.hidden && inView && !frame) frame = requestAnimationFrame(render);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [scrollProgress]);

  return <div className="three-model" ref={hostRef} aria-label="Three dimensional rotating dumbbell model" role="img" />;
}
