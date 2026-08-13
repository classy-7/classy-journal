import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { LuxuryCar, CarColorOption } from "../../types/car";
import { createProceduralCar, Car3DSubsystems } from "./proceduralCar";

interface Car3DCanvasProps {
  car: LuxuryCar;
  activeStepIndex: number;
  scrollProgress: number; // 0.0 (fully exploded) to 1.0 (fully assembled)
  selectedColor: CarColorOption;
  isWireframe: boolean;
  isHeadlightsOn: boolean;
  isDoorsOpen: boolean;
  isAutoRotate: boolean;
}

export const Car3DCanvas: React.FC<Car3DCanvasProps> = ({
  car,
  activeStepIndex,
  scrollProgress,
  selectedColor,
  isWireframe,
  isHeadlightsOn,
  isDoorsOpen,
  isAutoRotate
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const subsystemsRef = useRef<Car3DSubsystems | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // Mouse Orbit Drag State
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const userRotationRef = useRef({ x: 0.2, y: 0.6 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Setup Scene & Camera
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0a0a0c);
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.035);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    cameraRef.current = camera;
    camera.position.set(6, 4, 7);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0xfffbeb, 4.5);
    mainSpotLight.position.set(8, 12, 8);
    mainSpotLight.angle = Math.PI / 4;
    mainSpotLight.penumbra = 0.8;
    mainSpotLight.castShadow = true;
    mainSpotLight.shadow.mapSize.width = 2048;
    mainSpotLight.shadow.mapSize.height = 2048;
    scene.add(mainSpotLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    rimLight.position.set(-8, 6, -8);
    scene.add(rimLight);

    const warmUnderGlow = new THREE.PointLight(0xf59e0b, 1.8, 10);
    warmUnderGlow.position.set(0, 0.2, 0);
    scene.add(warmUnderGlow);

    // Showroom Floor Reflection & Shadow Grid
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f0f13,
      metalness: 0.9,
      roughness: 0.25,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.05;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Grid Overlay
    const gridHelper = new THREE.GridHelper(24, 24, 0xd97706, 0x27272a);
    gridHelper.position.y = 0;
    scene.add(gridHelper);

    // Floating Atmospheric Dust Particles
    const particlesCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      particlePos[i] = (Math.random() - 0.5) * 16;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xa7f3d0,
      size: 0.05,
      transparent: true,
      opacity: 0.4
    });
    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particlesMesh);

    // 4. Create Procedural Car
    const subsystems = createProceduralCar(car);
    subsystemsRef.current = subsystems;
    scene.add(subsystems.rootGroup);

    // 5. Mouse Drag Control Listeners
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      userRotationRef.current.y += deltaX * 0.008;
      userRotationRef.current.x = Math.max(-0.5, Math.min(1.2, userRotationRef.current.x + deltaY * 0.008));

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    const domElem = renderer.domElement;
    domElem.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("resize", handleResize);

    // 6. Render Loop
    let animationFrameId: number;

    const currentCamPos = new THREE.Vector3(6, 4, 7);
    const currentCamTarget = new THREE.Vector3(0, 0, 0);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate particles subtly
      particlesMesh.rotation.y += 0.001;

      // Auto rotation if enabled and not dragging
      if (isAutoRotate && !isDraggingRef.current) {
        userRotationRef.current.y += 0.003;
      }

      // Smooth camera motion towards current step target
      const currentStep = car.components[activeStepIndex] || car.components[0];
      const targetCamPosArr = currentStep.cameraPosition;
      const targetCamLookArr = currentStep.cameraTarget;

      const targetCamPos = new THREE.Vector3(...targetCamPosArr);
      const targetCamLook = new THREE.Vector3(...targetCamLookArr);

      currentCamPos.lerp(targetCamPos, 0.05);
      currentCamTarget.lerp(targetCamLook, 0.05);

      // Apply user rotation offsets around target
      const radius = currentCamPos.distanceTo(currentCamTarget);
      const rotX = userRotationRef.current.x;
      const rotY = userRotationRef.current.y;

      camera.position.x = currentCamTarget.x + radius * Math.cos(rotX) * Math.sin(rotY);
      camera.position.y = currentCamTarget.y + radius * Math.sin(rotX);
      camera.position.z = currentCamTarget.z + radius * Math.cos(rotX) * Math.cos(rotY);
      camera.lookAt(currentCamTarget);

      // Interpolate Exploded Parts to Assembled Positions based on scrollProgress
      // scrollProgress goes from 0.0 (Fully exploded) to 1.0 (Fully assembled)
      const explosionFactor = Math.max(0, 1 - scrollProgress);

      const expOffsets = currentStep.explodedPartOffset;

      if (subsystems) {
        subsystems.chassisGroup.position.lerp(
          new THREE.Vector3(...expOffsets.chassis).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.powertrainGroup.position.lerp(
          new THREE.Vector3(...expOffsets.powertrain).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.suspensionGroup.position.lerp(
          new THREE.Vector3(...expOffsets.suspension).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.wheelsGroup.position.lerp(
          new THREE.Vector3(...expOffsets.wheels).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.interiorGroup.position.lerp(
          new THREE.Vector3(...expOffsets.interior).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.bodyworkGroup.position.lerp(
          new THREE.Vector3(...expOffsets.bodywork).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.doorsGroup.position.lerp(
          new THREE.Vector3(...expOffsets.doors).multiplyScalar(explosionFactor),
          0.08
        );
        subsystems.lightsGroup.position.lerp(
          new THREE.Vector3(...expOffsets.lights).multiplyScalar(explosionFactor),
          0.08
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElem.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [car]);

  // Handle Dynamic Option Changes without re-creating WebGL Context
  useEffect(() => {
    if (subsystemsRef.current) {
      subsystemsRef.current.updatePaintColor(selectedColor);
    }
  }, [selectedColor]);

  useEffect(() => {
    if (subsystemsRef.current) {
      subsystemsRef.current.setWireframe(isWireframe);
    }
  }, [isWireframe]);

  useEffect(() => {
    if (subsystemsRef.current) {
      subsystemsRef.current.setHeadlightsOn(isHeadlightsOn);
    }
  }, [isHeadlightsOn]);

  useEffect(() => {
    if (subsystemsRef.current) {
      subsystemsRef.current.setDoorsOpen(isDoorsOpen);
    }
  }, [isDoorsOpen]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
    >
      {/* 3D Interaction Hint Badge */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none bg-stone-900/80 backdrop-blur-md border border-stone-800 rounded-full px-3 py-1.5 text-[11px] text-amber-400 font-mono flex items-center gap-2 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>3D Interactive Viewport • Drag to Orbit</span>
      </div>
    </div>
  );
};
