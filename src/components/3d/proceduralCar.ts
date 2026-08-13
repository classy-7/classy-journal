import * as THREE from "three";
import { LuxuryCar, CarColorOption } from "../../types/car";

export interface Car3DSubsystems {
  rootGroup: THREE.Group;
  chassisGroup: THREE.Group;
  powertrainGroup: THREE.Group;
  suspensionGroup: THREE.Group;
  wheelsGroup: THREE.Group;
  interiorGroup: THREE.Group;
  bodyworkGroup: THREE.Group;
  doorsGroup: THREE.Group;
  lightsGroup: THREE.Group;
  bodyMaterial: THREE.MeshStandardMaterial;
  glassMaterial: THREE.MeshPhysicalMaterial;
  headlightMaterial: THREE.MeshBasicMaterial;
  taillightMaterial: THREE.MeshBasicMaterial;
  brakeCaliperMaterial: THREE.MeshStandardMaterial;
  wheelMaterials: THREE.MeshStandardMaterial[];
  updatePaintColor: (color: CarColorOption) => void;
  setWireframe: (enabled: boolean) => void;
  setHeadlightsOn: (on: boolean) => void;
  setDoorsOpen: (open: boolean) => void;
}

export function createProceduralCar(car: LuxuryCar): Car3DSubsystems {
  const rootGroup = new THREE.Group();

  const chassisGroup = new THREE.Group();
  const powertrainGroup = new THREE.Group();
  const suspensionGroup = new THREE.Group();
  const wheelsGroup = new THREE.Group();
  const interiorGroup = new THREE.Group();
  const bodyworkGroup = new THREE.Group();
  const doorsGroup = new THREE.Group();
  const lightsGroup = new THREE.Group();

  rootGroup.add(chassisGroup);
  rootGroup.add(powertrainGroup);
  rootGroup.add(suspensionGroup);
  rootGroup.add(wheelsGroup);
  rootGroup.add(interiorGroup);
  rootGroup.add(bodyworkGroup);
  rootGroup.add(doorsGroup);
  rootGroup.add(lightsGroup);

  // Materials setup
  const primaryColor = car.availableColors[0];
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryColor.hex),
    metalness: primaryColor.finish === 'matte' ? 0.3 : 0.85,
    roughness: primaryColor.finish === 'matte' ? 0.7 : 0.15,
    envMapIntensity: 1.2,
  });

  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: 0x111115,
    metalness: 0.5,
    roughness: 0.35,
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.95,
    roughness: 0.05,
  });

  const engineGoldMaterial = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.8,
    roughness: 0.2,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x111827,
    transparent: true,
    opacity: 0.5,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.8,
    ior: 1.5,
  });

  const headlightMaterial = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
  });

  const taillightMaterial = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
  });

  const brakeCaliperMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryColor.accentHex),
    metalness: 0.8,
    roughness: 0.2,
  });

  const rubberMaterial = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.9,
    metalness: 0.1,
  });

  const wheelRimMaterial = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.1,
  });

  const wheelMaterials = [wheelRimMaterial];

  // -------------------------------------------------------------
  // 1. CHASSIS / MONOCOQUE
  // -------------------------------------------------------------
  const tubGeo = new THREE.BoxGeometry(1.6, 0.35, 3.8);
  const tubMesh = new THREE.Mesh(tubGeo, carbonMaterial);
  tubMesh.position.set(0, 0.2, 0);
  tubMesh.castShadow = true;
  tubMesh.receiveShadow = true;
  chassisGroup.add(tubMesh);

  // Side sills
  const sillGeo = new THREE.BoxGeometry(0.3, 0.4, 2.6);
  const leftSill = new THREE.Mesh(sillGeo, carbonMaterial);
  leftSill.position.set(-0.85, 0.3, 0);
  const rightSill = leftSill.clone();
  rightSill.position.set(0.85, 0.3, 0);
  chassisGroup.add(leftSill, rightSill);

  // Roll cage pillars
  const pillarGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.1);
  const p1 = new THREE.Mesh(pillarGeo, carbonMaterial);
  p1.position.set(-0.6, 0.9, -0.2);
  p1.rotation.z = -0.2;
  const p2 = p1.clone();
  p2.position.set(0.6, 0.9, -0.2);
  p2.rotation.z = 0.2;
  chassisGroup.add(p1, p2);

  // Bottom Skid Plate
  const skidGeo = new THREE.BoxGeometry(1.8, 0.05, 4.2);
  const skidMesh = new THREE.Mesh(skidGeo, carbonMaterial);
  skidMesh.position.set(0, 0.02, 0);
  chassisGroup.add(skidMesh);

  // -------------------------------------------------------------
  // 2. POWERTRAIN (V12 or Battery)
  // -------------------------------------------------------------
  if (car.category === "Pure Electric") {
    // Battery floor pack
    const batteryGeo = new THREE.BoxGeometry(1.4, 0.18, 2.8);
    const batteryMesh = new THREE.Mesh(batteryGeo, new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.8, roughness: 0.2 }));
    batteryMesh.position.set(0, 0.12, 0);
    powertrainGroup.add(batteryMesh);

    // Quad E-Motors (2 Front, 2 Rear)
    const motorGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.5, 16);
    motorGeo.rotateZ(Math.PI / 2);
    const frontMotors = new THREE.Mesh(motorGeo, chromeMaterial);
    frontMotors.position.set(0, 0.25, -1.3);
    const rearMotors = new THREE.Mesh(motorGeo, chromeMaterial);
    rearMotors.position.set(0, 0.25, 1.3);
    powertrainGroup.add(frontMotors, rearMotors);

    // Glowing electric cables
    const cableGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.4, 0.25, -1.3),
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(0.4, 0.25, 1.3)
      ]),
      20, 0.03, 8, false
    );
    const cableMesh = new THREE.Mesh(cableGeo, headlightMaterial);
    powertrainGroup.add(cableMesh);
  } else {
    // V12 Engine Block
    const blockGeo = new THREE.BoxGeometry(0.7, 0.45, 1.1);
    const blockMesh = new THREE.Mesh(blockGeo, chromeMaterial);
    blockMesh.position.set(0, 0.5, 0.6); // Mid-rear engine
    powertrainGroup.add(blockMesh);

    // V-shaped Cylinder Heads (Gold)
    const headGeo = new THREE.BoxGeometry(0.35, 0.2, 1.0);
    const headLeft = new THREE.Mesh(headGeo, engineGoldMaterial);
    headLeft.position.set(-0.25, 0.72, 0.6);
    headLeft.rotation.z = -0.3;
    const headRight = headLeft.clone();
    headRight.position.set(0.25, 0.72, 0.6);
    headRight.rotation.z = 0.3;
    powertrainGroup.add(headLeft, headRight);

    // Exhaust Manifolds & Quad Pipes
    const exhaustGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.8, 12);
    for (let i = 0; i < 4; i++) {
      const pipe = new THREE.Mesh(exhaustGeo, chromeMaterial);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set((i - 1.5) * 0.12, 0.55, 1.7);
      powertrainGroup.add(pipe);
    }
  }

  // -------------------------------------------------------------
  // 3. SUSPENSION & BRAKES
  // -------------------------------------------------------------
  const wheelPositions = [
    { x: -0.95, y: 0.35, z: -1.3 }, // Front Left
    { x: 0.95, y: 0.35, z: -1.3 },  // Front Right
    { x: -0.98, y: 0.35, z: 1.3 },  // Rear Left
    { x: 0.98, y: 0.35, z: 1.3 }    // Rear Right
  ];

  const discGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.04, 32);
  discGeo.rotateZ(Math.PI / 2);

  const caliperGeo = new THREE.BoxGeometry(0.12, 0.2, 0.18);

  wheelPositions.forEach((pos) => {
    // Brake Disc
    const disc = new THREE.Mesh(discGeo, chromeMaterial);
    disc.position.set(pos.x * 0.85, pos.y, pos.z);
    suspensionGroup.add(disc);

    // Caliper
    const caliper = new THREE.Mesh(caliperGeo, brakeCaliperMaterial);
    caliper.position.set(pos.x * 0.85, pos.y + 0.15, pos.z);
    suspensionGroup.add(caliper);

    // Wishbone Struts
    const strutGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.6);
    strutGeo.rotateZ(Math.PI / 2);
    const strutUpper = new THREE.Mesh(strutGeo, carbonMaterial);
    strutUpper.position.set(pos.x * 0.45, pos.y + 0.1, pos.z);
    const strutLower = new THREE.Mesh(strutGeo, carbonMaterial);
    strutLower.position.set(pos.x * 0.45, pos.y - 0.1, pos.z);
    suspensionGroup.add(strutUpper, strutLower);
  });

  // -------------------------------------------------------------
  // 4. WHEELS & TIRES
  // -------------------------------------------------------------
  const tireGeo = new THREE.TorusGeometry(0.42, 0.18, 20, 36);

  wheelPositions.forEach((pos) => {
    const wheelSubGroup = new THREE.Group();
    wheelSubGroup.position.set(pos.x, pos.y, pos.z);

    // Tire
    const tire = new THREE.Mesh(tireGeo, rubberMaterial);
    tire.rotation.y = Math.PI / 2;
    tire.castShadow = true;
    wheelSubGroup.add(tire);

    // Rim Spoke Ring
    const rimCenterGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.22, 16);
    rimCenterGeo.rotateZ(Math.PI / 2);
    const rimCenter = new THREE.Mesh(rimCenterGeo, wheelRimMaterial);
    wheelSubGroup.add(rimCenter);

    // Spokes
    const spokeGeo = new THREE.BoxGeometry(0.04, 0.75, 0.08);
    for (let s = 0; s < 5; s++) {
      const spoke = new THREE.Mesh(spokeGeo, wheelRimMaterial);
      spoke.rotation.x = (s * Math.PI) / 2.5;
      wheelSubGroup.add(spoke);
    }

    wheelsGroup.add(wheelSubGroup);
  });

  // -------------------------------------------------------------
  // 5. INTERIOR & COCKPIT
  // -------------------------------------------------------------
  // Racing Seats
  const seatGeo = new THREE.BoxGeometry(0.5, 0.8, 0.55);
  const leftSeat = new THREE.Mesh(seatGeo, carbonMaterial);
  leftSeat.position.set(-0.38, 0.55, -0.2);
  leftSeat.rotation.x = -0.2;
  const rightSeat = leftSeat.clone();
  rightSeat.position.set(0.38, 0.55, -0.2);
  interiorGroup.add(leftSeat, rightSeat);

  // Dashboard
  const dashGeo = new THREE.BoxGeometry(1.3, 0.3, 0.5);
  const dashMesh = new THREE.Mesh(dashGeo, carbonMaterial);
  dashMesh.position.set(0, 0.65, -0.75);
  interiorGroup.add(dashMesh);

  // Steering Wheel
  const wheelRingGeo = new THREE.TorusGeometry(0.14, 0.02, 12, 24);
  const steeringWheel = new THREE.Mesh(wheelRingGeo, carbonMaterial);
  steeringWheel.position.set(-0.38, 0.72, -0.55);
  steeringWheel.rotation.x = 0.4;
  interiorGroup.add(steeringWheel);

  // HUD Screen
  const hudGeo = new THREE.PlaneGeometry(0.4, 0.18);
  const hudMesh = new THREE.Mesh(hudGeo, headlightMaterial);
  hudMesh.position.set(-0.38, 0.85, -0.6);
  interiorGroup.add(hudMesh);

  // -------------------------------------------------------------
  // 6. BODYWORK PANELS
  // -------------------------------------------------------------
  // Main Hood / Bonnet
  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(-0.9, -1.0);
  hoodShape.lineTo(0.9, -1.0);
  hoodShape.lineTo(0.75, -1.9);
  hoodShape.lineTo(-0.75, -1.9);
  hoodShape.closePath();

  const extrudeSettings = { depth: 0.15, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };
  const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, extrudeSettings);
  hoodGeo.rotateX(Math.PI / 2);

  const hoodMesh = new THREE.Mesh(hoodGeo, bodyMaterial);
  hoodMesh.position.set(0, 0.65, 0);
  hoodMesh.castShadow = true;
  bodyworkGroup.add(hoodMesh);

  // Rear Decklid & Engine Cover
  const deckGeo = new THREE.BoxGeometry(1.65, 0.25, 1.5);
  const deckMesh = new THREE.Mesh(deckGeo, bodyMaterial);
  deckMesh.position.set(0, 0.72, 1.0);
  deckMesh.castShadow = true;
  bodyworkGroup.add(deckMesh);

  // Front Aerodynamic Splitter
  const splitterGeo = new THREE.BoxGeometry(1.75, 0.05, 0.6);
  const splitterMesh = new THREE.Mesh(splitterGeo, carbonMaterial);
  splitterMesh.position.set(0, 0.12, -1.8);
  bodyworkGroup.add(splitterMesh);

  // Rear Diffuser & Active Wing
  const wingBladeGeo = new THREE.BoxGeometry(1.8, 0.04, 0.35);
  const wingMesh = new THREE.Mesh(wingBladeGeo, carbonMaterial);
  wingMesh.position.set(0, 1.05, 1.85);

  const p1Wing = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.1), carbonMaterial);
  p1Wing.position.set(-0.6, 0.9, 1.85);
  const p2Wing = p1Wing.clone();
  p2Wing.position.set(0.6, 0.9, 1.85);

  bodyworkGroup.add(wingMesh, p1Wing, p2Wing);

  // -------------------------------------------------------------
  // 7. DOORS (Gullwing / Butterfly)
  // -------------------------------------------------------------
  const doorGeo = new THREE.BoxGeometry(0.12, 0.65, 1.2);
  const leftDoor = new THREE.Mesh(doorGeo, bodyMaterial);
  leftDoor.position.set(-0.92, 0.6, -0.1);

  const rightDoor = new THREE.Mesh(doorGeo, bodyMaterial);
  rightDoor.position.set(0.92, 0.6, -0.1);

  doorsGroup.add(leftDoor, rightDoor);

  // Windshield Glass
  const glassGeo = new THREE.BoxGeometry(1.35, 0.55, 0.9);
  const glassMesh = new THREE.Mesh(glassGeo, glassMaterial);
  glassMesh.position.set(0, 0.85, -0.35);
  doorsGroup.add(glassMesh);

  // -------------------------------------------------------------
  // 8. LIGHTS & OPTICS
  // -------------------------------------------------------------
  // Front Headlights
  const hlGeo = new THREE.BoxGeometry(0.4, 0.08, 0.15);
  const leftHL = new THREE.Mesh(hlGeo, headlightMaterial);
  leftHL.position.set(-0.6, 0.52, -1.8);
  const rightHL = leftHL.clone();
  rightHL.position.set(0.6, 0.52, -1.8);
  lightsGroup.add(leftHL, rightHL);

  // Rear Continuous Tail Light Bar
  const tailBarGeo = new THREE.BoxGeometry(1.6, 0.06, 0.08);
  const tailBar = new THREE.Mesh(tailBarGeo, taillightMaterial);
  tailBar.position.set(0, 0.72, 1.88);
  lightsGroup.add(tailBar);

  // Helper functions
  const updatePaintColor = (color: CarColorOption) => {
    bodyMaterial.color.set(color.hex);
    bodyMaterial.metalness = color.finish === 'matte' ? 0.2 : 0.88;
    bodyMaterial.roughness = color.finish === 'matte' ? 0.75 : 0.12;
    brakeCaliperMaterial.color.set(color.accentHex);
    bodyMaterial.needsUpdate = true;
    brakeCaliperMaterial.needsUpdate = true;
  };

  const setWireframe = (enabled: boolean) => {
    bodyMaterial.wireframe = enabled;
    carbonMaterial.wireframe = enabled;
    wheelRimMaterial.wireframe = enabled;
  };

  const setHeadlightsOn = (on: boolean) => {
    headlightMaterial.color.set(on ? 0x38bdf8 : 0x1e293b);
  };

  const setDoorsOpen = (open: boolean) => {
    if (open) {
      leftDoor.position.set(-1.1, 1.2, -0.1);
      leftDoor.rotation.z = -0.6;
      rightDoor.position.set(1.1, 1.2, -0.1);
      rightDoor.rotation.z = 0.6;
    } else {
      leftDoor.position.set(-0.92, 0.6, -0.1);
      leftDoor.rotation.z = 0;
      rightDoor.position.set(0.92, 0.6, -0.1);
      rightDoor.rotation.z = 0;
    }
  };

  return {
    rootGroup,
    chassisGroup,
    powertrainGroup,
    suspensionGroup,
    wheelsGroup,
    interiorGroup,
    bodyworkGroup,
    doorsGroup,
    lightsGroup,
    bodyMaterial,
    glassMaterial,
    headlightMaterial,
    taillightMaterial,
    brakeCaliperMaterial,
    wheelMaterials,
    updatePaintColor,
    setWireframe,
    setHeadlightsOn,
    setDoorsOpen,
  };
}
