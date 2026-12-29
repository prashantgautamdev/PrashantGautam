import * as THREE from 'three';
import {
  createAluminumRoughnessTexture,
  createKeyboardTexture,
  createLidLogoTexture,
  createScreenTexture,
} from './createLaptopTextures';

export interface LaptopBuild {
  pivot: THREE.Group;
  dispose: () => void;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

export function buildLaptopModel(maxAnisotropy: number): LaptopBuild {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };
  const trackTex = <T extends THREE.Texture>(tex: T): T => {
    textures.push(tex);
    return tex;
  };

  // Procedural textures
  const aluminumRoughTex = trackTex(createAluminumRoughnessTexture());
  const screenTex = trackTex(createScreenTexture(maxAnisotropy));
  const keyboardTex = createKeyboardTexture(maxAnisotropy);
  trackTex(keyboardTex.colorMap);
  trackTex(keyboardTex.emissiveMap);
  const lidLogoTex = trackTex(createLidLogoTexture(maxAnisotropy));

  // Shared materials
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#B9BDC8'),
      metalness: 0.88,
      roughness: 0.32,
      roughnessMap: aluminumRoughTex,
      clearcoat: 0.24,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1.25,
    })
  );

  const trimAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F20D1A'),
      metalness: 0.7,
      roughness: 0.26,
      emissive: new THREE.Color('#F20D1A'),
      emissiveIntensity: 0.42,
    })
  );

  const rubberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#080808'),
      metalness: 0.05,
      roughness: 0.88,
    })
  );

  const portMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#050505'),
      metalness: 0.4,
      roughness: 0.45,
    })
  );

  const bezelGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#070707'),
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.0,
    })
  );

  const hingeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#151515'),
      metalness: 0.82,
      roughness: 0.36,
    })
  );

  const trackpadMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#191919'),
      metalness: 0.45,
      roughness: 0.16,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  const keyboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: keyboardTex.colorMap,
      emissive: new THREE.Color('#FF2632'),
      emissiveMap: keyboardTex.emissiveMap,
      emissiveIntensity: 0.78,
      roughness: 0.62,
      metalness: 0.18,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  const screenMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveMap: screenTex,
      emissiveIntensity: 0.76,
      roughness: 0.18,
      metalness: 0.05,
    })
  );

  const screenGlassOverlayMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FF9CA1'),
      transparent: true,
      opacity: 0.04,
      roughness: 0.06,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );

  const lidLogoMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: lidLogoTex,
      transparent: true,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveMap: lidLogoTex,
      emissiveIntensity: 0.36,
      roughness: 0.25,
      metalness: 0.55,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  // Dimensions (MacBook-like sleek 14" proportions)
  const width = 3.24;
  const depth = 2.2;
  const baseThickness = 0.095;
  const lidHeight = 2.18;
  const lidThickness = 0.062;
  const cornerRadius = 0.13;

  // Root pivot group centered around the laptop's visual mass
  const pivot = new THREE.Group();
  const assembly = new THREE.Group();
  // Shift slightly downward & forward so 360° orbit centers around laptop middle
  assembly.position.set(0, -0.64, 0.28);
  pivot.add(assembly);

  // 1. Base Unibody Chassis (beveled ExtrudeGeometry)
  const baseShape = createRoundedRectShape(width, depth, cornerRadius);
  const baseGeo = trackGeo(
    new THREE.ExtrudeGeometry(baseShape, {
      depth: baseThickness,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 16,
    })
  );
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
  baseMesh.position.y = baseThickness / 2;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  assembly.add(baseMesh);

  // 2. Subtle purple machined chamfer accent line along sides
  const sideGlowGeo = trackGeo(new THREE.BoxGeometry(width + 0.036, 0.012, 0.016));
  const frontAccent = new THREE.Mesh(sideGlowGeo, trimAccentMat);
  frontAccent.position.set(0, 0.01, depth / 2 + 0.012);
  assembly.add(frontAccent);

  // 3. Underside Rubber Feet (4 pads)
  const footGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.115, 0.026, 20));
  const footOffsets: [number, number][] = [
    [-width / 2 + 0.34, -depth / 2 + 0.28],
    [width / 2 - 0.34, -depth / 2 + 0.28],
    [-width / 2 + 0.34, depth / 2 - 0.28],
    [width / 2 - 0.34, depth / 2 - 0.28],
  ];
  footOffsets.forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, rubberMat);
    foot.position.set(fx, -baseThickness / 2 - 0.028, fz);
    assembly.add(foot);
  });

  // 4. Bottom ventilation bar
  const ventGeo = trackGeo(new THREE.BoxGeometry(1.75, 0.012, 0.14));
  const ventMesh = new THREE.Mesh(ventGeo, portMat);
  ventMesh.position.set(0, -baseThickness / 2 - 0.022, -depth / 2 + 0.26);
  assembly.add(ventMesh);

  // 5. Front Thumb Notch
  const notchGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.03, 0.04));
  const notchMesh = new THREE.Mesh(notchGeo, portMat);
  notchMesh.position.set(0, baseThickness / 2 + 0.014, depth / 2 + 0.008);
  assembly.add(notchMesh);

  // 6. Side Ports (USB-C, power, audio jack)
  const usbGeo = trackGeo(new THREE.BoxGeometry(0.018, 0.022, 0.095));
  [-0.56, -0.36, -0.14].forEach((zOff) => {
    const portLeft = new THREE.Mesh(usbGeo, portMat);
    portLeft.position.set(-width / 2 - 0.016, 0.012, zOff);
    assembly.add(portLeft);
  });
  [-0.54, -0.32].forEach((zOff) => {
    const portRight = new THREE.Mesh(usbGeo, portMat);
    portRight.position.set(width / 2 + 0.016, 0.012, zOff);
    assembly.add(portRight);
  });
  const jackGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12));
  jackGeo.rotateZ(Math.PI / 2);
  const jack = new THREE.Mesh(jackGeo, portMat);
  jack.position.set(width / 2 + 0.016, 0.012, -0.78);
  assembly.add(jack);

  // 7. Backlit Keyboard Deck Plane
  const keyboardGeo = trackGeo(new THREE.PlaneGeometry(width - 0.24, 1.12));
  keyboardGeo.rotateX(-Math.PI / 2);
  const keyboardMesh = new THREE.Mesh(keyboardGeo, keyboardMat);
  keyboardMesh.position.set(0, baseThickness / 2 + 0.0215, -0.32);
  assembly.add(keyboardMesh);

  // 8. Glass Trackpad + thin hairline rim
  const trackpadFrameGeo = trackGeo(new THREE.PlaneGeometry(1.18, 0.72));
  trackpadFrameGeo.rotateX(-Math.PI / 2);
  const trackpadRim = new THREE.Mesh(trackpadFrameGeo, hingeMat);
  trackpadRim.position.set(0, baseThickness / 2 + 0.0208, 0.65);
  assembly.add(trackpadRim);

  const trackpadGeo = trackGeo(new THREE.PlaneGeometry(1.15, 0.69));
  trackpadGeo.rotateX(-Math.PI / 2);
  const trackpadMesh = new THREE.Mesh(trackpadGeo, trackpadMat);
  trackpadMesh.position.set(0, baseThickness / 2 + 0.022, 0.65);
  assembly.add(trackpadMesh);

  // 9. Clutch Hinge connecting base & lid
  const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 2.38, 20));
  hingeGeo.rotateZ(Math.PI / 2);
  const hingeMesh = new THREE.Mesh(hingeGeo, hingeMat);
  hingeMesh.position.set(0, baseThickness / 2 + 0.036, -depth / 2 + 0.02);
  assembly.add(hingeMesh);

  // 10. Lid / Display Group pivoted at the hinge
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, baseThickness / 2 + 0.04, -depth / 2 + 0.02);
  // Open ~108 degrees backwards from closed flat position
  lidGroup.rotation.x = -0.27;
  assembly.add(lidGroup);

  const lidShape = createRoundedRectShape(width, lidHeight, cornerRadius);
  const lidGeo = trackGeo(
    new THREE.ExtrudeGeometry(lidShape, {
      depth: lidThickness,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 16,
    })
  );
  const lidMesh = new THREE.Mesh(lidGeo, aluminumMat);
  lidMesh.position.set(0, lidHeight / 2 + 0.02, -lidThickness);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidGroup.add(lidMesh);

  // Outer Lid Back Brand Emblem (visible when rotated 360° behind!)
  const logoPlaneGeo = trackGeo(new THREE.PlaneGeometry(0.95, 0.95));
  logoPlaneGeo.rotateY(Math.PI);
  const logoMesh = new THREE.Mesh(logoPlaneGeo, lidLogoMat);
  logoMesh.position.set(0, lidHeight / 2 + 0.04, -lidThickness - 0.015);
  lidGroup.add(logoMesh);

  // 11. Matte Black Glass Bezel Layer
  const bezelShape = createRoundedRectShape(
    width - 0.05,
    lidHeight - 0.05,
    cornerRadius - 0.03
  );
  const bezelGeo = trackGeo(new THREE.ShapeGeometry(bezelShape, 16));
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelGlassMat);
  bezelMesh.position.set(0, lidHeight / 2 + 0.02, 0.015);
  lidGroup.add(bezelMesh);

  // 12. Crisp Luminous Screen Content Plane
  const screenW = width - 0.18;
  const screenH = lidHeight - 0.24;
  const screenGeo = trackGeo(new THREE.PlaneGeometry(screenW, screenH));
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, lidHeight / 2 + 0.04, 0.0175);
  lidGroup.add(screenMesh);

  // Subtle clearcoat glass reflection overlay over screen
  const glassOverlayGeo = trackGeo(new THREE.PlaneGeometry(screenW, screenH));
  const glassOverlayMesh = new THREE.Mesh(
    glassOverlayGeo,
    screenGlassOverlayMat
  );
  glassOverlayMesh.position.set(0, lidHeight / 2 + 0.04, 0.0195);
  glassOverlayMesh.renderOrder = 2;
  lidGroup.add(glassOverlayMesh);

  // Subtle camera notch & optical lens dot
  const notchBezelGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.068, 0.008));
  const notchBezel = new THREE.Mesh(notchBezelGeo, portMat);
  notchBezel.position.set(0, lidHeight - 0.088, 0.019);
  lidGroup.add(notchBezel);

  const lensGeo = trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 12));
  lensGeo.rotateX(Math.PI / 2);
  const lensMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3B4B80'),
      metalness: 0.9,
      roughness: 0.1,
    })
  );
  const lensMesh = new THREE.Mesh(lensGeo, lensMat);
  lensMesh.position.set(0, lidHeight - 0.088, 0.022);
  lidGroup.add(lensMesh);

  return {
    pivot,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
