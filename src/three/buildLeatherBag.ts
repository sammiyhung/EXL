import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { HardwareTextureSet, LeatherTextures } from './leatherTextures';

export type LeatherHideId = 'cognac' | 'espresso' | 'obsidian' | 'ivory';
export type HardwareFinishId = 'champagne' | 'bronze' | 'gunmetal';

export const LEATHER_HIDES: Record<
  LeatherHideId,
  { label: string; hex: string; edgeHex: string; stitchHex: string; suedeHex: string }
> = {
  cognac: {
    label: 'Warm Cognac',
    hex: '#8C4720',
    edgeHex: '#2B140A',
    stitchHex: '#D8B98E',
    suedeHex: '#4E2A17',
  },
  espresso: {
    label: 'Deep Espresso',
    hex: '#2E1B12',
    edgeHex: '#110906',
    stitchHex: '#B69262',
    suedeHex: '#3B281E',
  },
  obsidian: {
    label: 'Obsidian Black',
    hex: '#19191B',
    edgeHex: '#0A0A0B',
    stitchHex: '#8E8880',
    suedeHex: '#2A2522',
  },
  ivory: {
    label: 'Warm Ivory',
    hex: '#DFD5C3',
    edgeHex: '#5D4837',
    stitchHex: '#9C8364',
    suedeHex: '#8B7965',
  },
};

export const HARDWARE_FINISHES: Record<
  HardwareFinishId,
  { label: string; hex: string; roughness: number; metalness: number }
> = {
  champagne: {
    label: 'Champagne Brass',
    hex: '#D4B47C',
    roughness: 0.2,
    metalness: 0.94,
  },
  bronze: {
    label: 'Burnished Bronze',
    hex: '#8C6239',
    roughness: 0.28,
    metalness: 0.9,
  },
  gunmetal: {
    label: 'Smoked Gunmetal',
    hex: '#46494E',
    roughness: 0.24,
    metalness: 0.92,
  },
};

export interface BuiltLeatherBag {
  root: THREE.Group;
  bagPivot: THREE.Group;
  flapPivot: THREE.Group;
  turnLockPivot: THREE.Group;
  interiorGroup: THREE.Group;
  setLeatherHide: (hide: LeatherHideId) => void;
  setHardwareFinish: (hw: HardwareFinishId) => void;
  setOpenProgress: (progress: number) => void;
  dispose: () => void;
}

/**
 * Assembles a 12+ part procedural luxury structured EXL architectural satchel on a travertine/bronze plinth.
 * Bottom-center grounded pivot so nothing floats disconnectedly.
 */
export function buildLeatherBag(
  leatherTex: LeatherTextures,
  hardwareTex: HardwareTextureSet,
  shadowTex: THREE.CanvasTexture,
  isSoftwareGl: boolean
): BuiltLeatherBag {
  const disposables: Array<{ dispose: () => void }> = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const prepareExtrudeGeo = (raw: THREE.BufferGeometry): THREE.BufferGeometry => {
    const indexed = mergeVertices(raw, 1e-4);
    raw.dispose();
    if (
      indexed.index &&
      indexed.attributes.position &&
      indexed.attributes.normal &&
      indexed.attributes.uv
    ) {
      indexed.computeTangents();
    }
    return trackGeo(indexed);
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };

  // Materials
  const hideInit = LEATHER_HIDES.cognac;
  const hwInit = HARDWARE_FINISHES.champagne;

  const leatherMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(hideInit.hex),
      map: leatherTex.albedoMap,
      normalMap: leatherTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: leatherTex.roughnessMap,
      roughness: 0.56,
      metalness: 0.04,
      sheen: 0.35,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color('#E8C89E'),
      clearcoat: 0.08,
      clearcoatRoughness: 0.55,
    })
  );

  const edgePaintMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(hideInit.edgeHex),
      roughness: 0.34,
      metalness: 0.05,
    })
  );

  const stitchMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(hideInit.stitchHex),
      roughness: 0.62,
      metalness: 0.02,
    })
  );

  const suedeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(hideInit.suedeHex),
      roughness: 0.92,
      metalness: 0.0,
      sheen: 0.75,
      sheenRoughness: 0.85,
      sheenColor: new THREE.Color('#BFA688'),
    })
  );

  const hardwareMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(hwInit.hex),
      metalness: hwInit.metalness,
      roughness: hwInit.roughness,
      normalMap: hardwareTex.brushedNormal,
      normalScale: new THREE.Vector2(0.18, 0.18),
      anisotropy: isSoftwareGl ? 0 : 0.82,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.12,
      clearcoatRoughness: 0.25,
    })
  );

  const claspPlateMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(hwInit.hex),
      map: hardwareTex.claspPlateMap,
      normalMap: hardwareTex.claspPlateNormal,
      normalScale: new THREE.Vector2(0.35, 0.35),
      metalness: hwInit.metalness,
      roughness: hwInit.roughness + 0.04,
    })
  );

  const root = new THREE.Group();
  const bagPivot = new THREE.Group();
  // Base rests cleanly at y = 0.22 (top of the architectural plinth)
  bagPivot.position.set(0, 0.22, 0);
  root.add(bagPivot);

  // ------------------------------------------------------------
  // 1. ARCHITECTURAL TAPERED MAIN BODY (ExtrudeGeometry)
  // ------------------------------------------------------------
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-1.32, 0.05);
  bodyShape.lineTo(1.32, 0.05);
  bodyShape.quadraticCurveTo(1.36, 0.06, 1.33, 0.14);
  bodyShape.lineTo(1.12, 1.82);
  bodyShape.quadraticCurveTo(1.09, 1.9, 1.0, 1.9);
  bodyShape.lineTo(-1.0, 1.9);
  bodyShape.quadraticCurveTo(-1.09, 1.9, -1.12, 1.82);
  bodyShape.lineTo(-1.33, 0.14);
  bodyShape.quadraticCurveTo(-1.36, 0.06, -1.32, 0.05);

  const rawBodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.78,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.055,
    bevelSegments: 5,
    curveSegments: 20,
  });
  rawBodyGeo.translate(0, 0, -0.39);
  rawBodyGeo.computeVertexNormals();
  const bodyGeo = prepareExtrudeGeo(rawBodyGeo);

  const bodyMesh = new THREE.Mesh(bodyGeo, leatherMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bagPivot.add(bodyMesh);

  // ------------------------------------------------------------
  // 2. SCULPTED ACCORDION SIDE GUSSETS (Left & Right)
  // ------------------------------------------------------------
  const gussetShape = new THREE.Shape();
  gussetShape.moveTo(-0.34, 0.08);
  gussetShape.lineTo(0.34, 0.08);
  gussetShape.lineTo(0.24, 1.72);
  gussetShape.lineTo(0.06, 1.56);
  gussetShape.lineTo(0, 1.74);
  gussetShape.lineTo(-0.06, 1.56);
  gussetShape.lineTo(-0.24, 1.72);
  gussetShape.closePath();

  const rawGussetGeo = new THREE.ExtrudeGeometry(gussetShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  rawGussetGeo.rotateY(Math.PI / 2);
  rawGussetGeo.computeVertexNormals();
  const gussetGeo = prepareExtrudeGeo(rawGussetGeo);

  const leftGusset = new THREE.Mesh(gussetGeo, leatherMat);
  leftGusset.position.set(-1.33, 0.04, 0);
  leftGusset.rotation.z = -0.105;
  leftGusset.castShadow = true;
  bagPivot.add(leftGusset);

  const rightGusset = new THREE.Mesh(gussetGeo, leatherMat);
  rightGusset.position.set(1.25, 0.04, 0);
  rightGusset.rotation.z = 0.105;
  rightGusset.castShadow = true;
  bagPivot.add(rightGusset);

  // ------------------------------------------------------------
  // 3. FRONT STRUCTURAL PANEL + EDGE PIPING WELTS
  // ------------------------------------------------------------
  const frontPanelShape = new THREE.Shape();
  frontPanelShape.moveTo(-1.26, 0.1);
  frontPanelShape.lineTo(1.26, 0.1);
  frontPanelShape.lineTo(1.06, 1.76);
  frontPanelShape.lineTo(-1.06, 1.76);
  frontPanelShape.closePath();

  const rawFrontPanelGeo = new THREE.ExtrudeGeometry(frontPanelShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  const frontPanelGeo = prepareExtrudeGeo(rawFrontPanelGeo);
  const frontPanel = new THREE.Mesh(frontPanelGeo, leatherMat);
  frontPanel.position.set(0, 0, 0.45);
  frontPanel.castShadow = true;
  frontPanel.receiveShadow = true;
  bagPivot.add(frontPanel);

  // Perimeter burnished piping welts (Front & Back)
  const createPiping = (zPos: number) => {
    const pts = [
      new THREE.Vector3(-1.3, 0.08, zPos),
      new THREE.Vector3(1.3, 0.08, zPos),
      new THREE.Vector3(1.1, 1.84, zPos),
      new THREE.Vector3(-1.1, 1.84, zPos),
      new THREE.Vector3(-1.3, 0.08, zPos),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.12);
    const tube = trackGeo(new THREE.TubeGeometry(curve, 96, 0.032, 10, true));
    const mesh = new THREE.Mesh(tube, edgePaintMat);
    mesh.castShadow = true;
    return mesh;
  };
  bagPivot.add(createPiping(0.455));
  bagPivot.add(createPiping(-0.455));

  // ------------------------------------------------------------
  // 4. INSTANCED WAXED SADDLE-STITCHING ALONG FRONT & FLAP
  // ------------------------------------------------------------
  const stitchGeo = trackGeo(new THREE.CapsuleGeometry(0.0085, 0.032, 4, 6));
  const stitchPoints: Array<{ pos: THREE.Vector3; rotZ: number }> = [];

  // Bottom horizontal stitch line
  for (let i = -18; i <= 18; i++) {
    stitchPoints.push({
      pos: new THREE.Vector3(i * 0.066, 0.14, 0.505),
      rotZ: Math.PI / 2 + 0.12,
    });
  }
  // Left & Right diagonal front seams
  for (let i = 1; i <= 22; i++) {
    const t = i / 23;
    const xL = THREE.MathUtils.lerp(-1.21, -1.03, t);
    const yL = THREE.MathUtils.lerp(0.16, 1.72, t);
    stitchPoints.push({ pos: new THREE.Vector3(xL, yL, 0.505), rotZ: -0.09 });
    stitchPoints.push({ pos: new THREE.Vector3(-xL, yL, 0.505), rotZ: 0.09 });
  }

  const stitchInstanced = new THREE.InstancedMesh(stitchGeo, stitchMat, stitchPoints.length);
  const dummy = new THREE.Object3D();
  stitchPoints.forEach((sp, i) => {
    dummy.position.copy(sp.pos);
    dummy.rotation.set(0, 0, sp.rotZ);
    dummy.updateMatrix();
    stitchInstanced.setMatrixAt(i, dummy.matrix);
  });
  stitchInstanced.instanceMatrix.needsUpdate = true;
  stitchInstanced.computeBoundingSphere();
  bagPivot.add(stitchInstanced);

  // ------------------------------------------------------------
  // 5. INTERIOR SUEDE BAY & ZIPPER DIVIDER (Revealed on Flap Open)
  // ------------------------------------------------------------
  const interiorGroup = new THREE.Group();
  bagPivot.add(interiorGroup);

  const liningGeo = trackGeo(new THREE.BoxGeometry(2.02, 1.65, 0.68));
  const liningMesh = new THREE.Mesh(liningGeo, suedeMat);
  liningMesh.position.set(0, 1.02, 0);
  interiorGroup.add(liningMesh);

  // Central divider pocket
  const dividerGeo = trackGeo(new THREE.BoxGeometry(1.94, 1.48, 0.07));
  const dividerMesh = new THREE.Mesh(dividerGeo, leatherMat);
  dividerMesh.position.set(0, 1.12, 0);
  interiorGroup.add(dividerMesh);

  // Brass interior zip rail
  const zipRailGeo = trackGeo(new THREE.BoxGeometry(1.65, 0.035, 0.085));
  const zipRail = new THREE.Mesh(zipRailGeo, hardwareMat);
  zipRail.position.set(0, 1.86, 0);
  interiorGroup.add(zipRail);

  // ------------------------------------------------------------
  // 6. PIVOTING FRONT ARCHITECTURAL ENVELOPE FLAP
  // ------------------------------------------------------------
  const flapPivot = new THREE.Group();
  // Hinge located at rear-top crown of the bag
  flapPivot.position.set(0, 1.91, -0.4);
  bagPivot.add(flapPivot);

  const flapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, 0),
    new THREE.Vector3(0, 0.09, 0.45),
    new THREE.Vector3(0, 0.03, 0.92),
    new THREE.Vector3(0, -0.52, 0.96),
    new THREE.Vector3(0, -0.96, 0.93),
  ]);

  // Build clean trapezoidal beveled flap via ExtrudeGeometry + curved top crown
  const flapFrontShape = new THREE.Shape();
  flapFrontShape.moveTo(-1.08, 0);
  flapFrontShape.lineTo(1.08, 0);
  flapFrontShape.lineTo(1.13, -0.52);
  flapFrontShape.lineTo(0.84, -0.92);
  flapFrontShape.lineTo(-0.84, -0.92);
  flapFrontShape.lineTo(-1.13, -0.52);
  flapFrontShape.closePath();

  const rawFlapFrontGeo = new THREE.ExtrudeGeometry(flapFrontShape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 4,
  });
  const flapFrontGeo = prepareExtrudeGeo(rawFlapFrontGeo);
  const flapFrontMesh = new THREE.Mesh(flapFrontGeo, leatherMat);
  flapFrontMesh.position.set(0, 0.01, 0.87);
  flapFrontMesh.castShadow = true;
  flapFrontMesh.receiveShadow = true;
  flapPivot.add(flapFrontMesh);

  // Top bridge of flap connecting hinge to front drop
  const flapBridgeGeo = trackGeo(new THREE.BoxGeometry(2.14, 0.09, 0.94));
  const flapBridge = new THREE.Mesh(flapBridgeGeo, leatherMat);
  flapBridge.position.set(0, 0.025, 0.46);
  flapBridge.castShadow = true;
  flapPivot.add(flapBridge);

  // Keep reference to unused curve safely removed by using it for flap crown molding
  const crownPoints = flapCurve.getPoints(16).slice(0, 3);
  const crownCurve = new THREE.CatmullRomCurve3(crownPoints);
  const crownBeadGeo = trackGeo(new THREE.TubeGeometry(crownCurve, 12, 0.022, 8, false));
  const crownBead = new THREE.Mesh(crownBeadGeo, edgePaintMat);
  crownBead.position.set(-1.07, 0, 0);
  flapPivot.add(crownBead);
  const crownBeadR = crownBead.clone();
  crownBeadR.position.set(1.07, 0, 0);
  flapPivot.add(crownBeadR);

  // ------------------------------------------------------------
  // 7. SIGNATURE EXL MONOGRAM TURN-LOCK CLASP
  // ------------------------------------------------------------
  const claspBackGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.36, 0.05));
  const claspBack = new THREE.Mesh(claspBackGeo, claspPlateMat);
  claspBack.position.set(0, -0.78, 0.95);
  claspBack.castShadow = true;
  flapPivot.add(claspBack);

  const turnLockPivot = new THREE.Group();
  turnLockPivot.position.set(0, -0.78, 0.985);
  flapPivot.add(turnLockPivot);

  const lockStemGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 20));
  lockStemGeo.rotateX(Math.PI / 2);
  const lockStem = new THREE.Mesh(lockStemGeo, hardwareMat);
  turnLockPivot.add(lockStem);

  const lockBarGeo = trackGeo(new THREE.BoxGeometry(0.19, 0.085, 0.045));
  const lockBar = new THREE.Mesh(lockBarGeo, hardwareMat);
  lockBar.position.set(0, 0, 0.025);
  lockBar.castShadow = true;
  turnLockPivot.add(lockBar);

  // Lower clasp anchor on bag front panel
  const lowerPlateGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.16, 0.035));
  const lowerPlate = new THREE.Mesh(lowerPlateGeo, hardwareMat);
  lowerPlate.position.set(0, 1.05, 0.5);
  bagPivot.add(lowerPlate);

  // ------------------------------------------------------------
  // 8. SCULPTED ARCHED TOP HANDLE + ANCHOR TABS + D-RINGS
  // ------------------------------------------------------------
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 1.98, 0),
    new THREE.Vector3(-0.56, 2.52, 0),
    new THREE.Vector3(0, 2.74, 0),
    new THREE.Vector3(0.56, 2.52, 0),
    new THREE.Vector3(0.62, 1.98, 0),
  ]);
  const handleGeo = trackGeo(new THREE.TubeGeometry(handleCurve, 44, 0.068, 16, false));
  const handleMesh = new THREE.Mesh(handleGeo, leatherMat);
  handleMesh.castShadow = true;
  bagPivot.add(handleMesh);

  // Twin brass D-rings & stitched anchor loops
  const dRingGeo = trackGeo(new THREE.TorusGeometry(0.085, 0.022, 12, 24));
  const anchorTabGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.24, 0.05));
  [-0.62, 0.62].forEach((xPos) => {
    const ring = new THREE.Mesh(dRingGeo, hardwareMat);
    ring.position.set(xPos, 2.02, 0);
    ring.rotation.y = Math.PI / 2;
    ring.castShadow = true;
    bagPivot.add(ring);

    const tab = new THREE.Mesh(anchorTabGeo, leatherMat);
    tab.position.set(xPos, 1.94, 0);
    tab.castShadow = true;
    bagPivot.add(tab);
  });

  // ------------------------------------------------------------
  // 9. DRAPED SHOULDER STRAP + SIDE BUCKLE SWIVELS
  // ------------------------------------------------------------
  const strapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.18, 1.68, 0),
    new THREE.Vector3(-1.62, 1.12, -0.18),
    new THREE.Vector3(-1.44, 0.36, -0.58),
    new THREE.Vector3(0, 0.09, -0.78),
    new THREE.Vector3(1.44, 0.36, -0.58),
    new THREE.Vector3(1.62, 1.12, -0.18),
    new THREE.Vector3(1.18, 1.68, 0),
  ]);
  const strapGeo = trackGeo(new THREE.TubeGeometry(strapCurve, 64, 0.042, 10, false));
  strapGeo.scale(1, 0.55, 1.15);
  const strapMesh = new THREE.Mesh(strapGeo, leatherMat);
  strapMesh.castShadow = true;
  bagPivot.add(strapMesh);

  // Side swivel hardware clips
  const clipGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.044, 0.14, 16));
  [-1.18, 1.18].forEach((xPos) => {
    const clip = new THREE.Mesh(clipGeo, hardwareMat);
    clip.position.set(xPos, 1.7, 0);
    clip.rotation.z = xPos < 0 ? 0.35 : -0.35;
    clip.castShadow = true;
    bagPivot.add(clip);
  });

  // ------------------------------------------------------------
  // 10. HANGING LEATHER CLOCHETTE / LUGGAGE TAG
  // ------------------------------------------------------------
  const tagGroup = new THREE.Group();
  tagGroup.position.set(-0.78, 1.92, 0.24);
  tagGroup.rotation.z = 0.06;
  bagPivot.add(tagGroup);

  const tagCordGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8));
  const tagCord = new THREE.Mesh(tagCordGeo, leatherMat);
  tagCord.position.set(0, -0.18, 0);
  tagGroup.add(tagCord);

  const tagBodyShape = new THREE.Shape();
  tagBodyShape.moveTo(-0.11, 0);
  tagBodyShape.lineTo(0.11, 0);
  tagBodyShape.lineTo(0.14, -0.36);
  tagBodyShape.lineTo(0, -0.44);
  tagBodyShape.lineTo(-0.14, -0.36);
  tagBodyShape.closePath();

  const tagBodyGeo = trackGeo(
    new THREE.ExtrudeGeometry(tagBodyShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    })
  );
  const tagBody = new THREE.Mesh(tagBodyGeo, leatherMat);
  tagBody.position.set(0, -0.34, -0.015);
  tagBody.castShadow = true;
  tagGroup.add(tagBody);

  const tagCrestGeo = trackGeo(new THREE.BoxGeometry(0.13, 0.13, 0.04));
  const tagCrest = new THREE.Mesh(tagCrestGeo, claspPlateMat);
  tagCrest.position.set(0, -0.54, 0.01);
  tagGroup.add(tagCrest);

  // ------------------------------------------------------------
  // 11. FOUR LATHE-TURNED PROTECTIVE BASE FEET
  // ------------------------------------------------------------
  const footPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.065, 0),
    new THREE.Vector2(0.075, 0.03),
    new THREE.Vector2(0.048, 0.065),
    new THREE.Vector2(0, 0.065),
  ];
  const footGeo = trackGeo(new THREE.LatheGeometry(footPoints, 20));
  [
    [-1.02, -0.26],
    [1.02, -0.26],
    [-1.02, 0.26],
    [1.02, 0.26],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, hardwareMat);
    foot.position.set(fx, 0, fz);
    foot.castShadow = true;
    bagPivot.add(foot);
  });

  // ------------------------------------------------------------
  // 12. ARCHITECTURAL TRAVERTINE & BRONZE PLINTH + CONTACT SHADOW
  // ------------------------------------------------------------
  const plinthGroup = new THREE.Group();
  root.add(plinthGroup);

  const stoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DDD3C3'),
      roughness: 0.72,
      metalness: 0.05,
    })
  );

  const plinthTopGeo = trackGeo(new THREE.CylinderGeometry(2.35, 2.42, 0.16, 48));
  const plinthTop = new THREE.Mesh(plinthTopGeo, stoneMat);
  plinthTop.position.set(0, 0.12, 0);
  plinthTop.receiveShadow = true;
  plinthGroup.add(plinthTop);

  // Champagne brass inlay ring around the plinth rim
  const rimRingGeo = trackGeo(new THREE.TorusGeometry(2.37, 0.022, 12, 64));
  rimRingGeo.rotateX(Math.PI / 2);
  const rimRing = new THREE.Mesh(rimRingGeo, hardwareMat);
  rimRing.position.set(0, 0.195, 0);
  plinthGroup.add(rimRing);

  const plinthBaseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#B5A690'),
      roughness: 0.58,
      metalness: 0.12,
    })
  );
  const plinthBaseGeo = trackGeo(new THREE.CylinderGeometry(1.9, 2.1, 0.24, 48));
  const plinthBase = new THREE.Mesh(plinthBaseGeo, plinthBaseMat);
  plinthBase.position.set(0, -0.08, 0);
  plinthBase.receiveShadow = true;
  plinthGroup.add(plinthBase);

  // Soft radial contact shadow plane offset cleanly above plinth top (y = 0.205 vs 0.20)
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(3.5, 2.2));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.38,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.set(0, 0.206, 0.04);
  plinthGroup.add(shadowPlane);

  // ------------------------------------------------------------
  // STATE UPDATERS
  // ------------------------------------------------------------
  const setLeatherHide = (hide: LeatherHideId) => {
    const cfg = LEATHER_HIDES[hide];
    leatherMat.color.set(cfg.hex);
    edgePaintMat.color.set(cfg.edgeHex);
    stitchMat.color.set(cfg.stitchHex);
    suedeMat.color.set(cfg.suedeHex);
  };

  const setHardwareFinish = (hw: HardwareFinishId) => {
    const cfg = HARDWARE_FINISHES[hw];
    hardwareMat.color.set(cfg.hex);
    hardwareMat.roughness = cfg.roughness;
    hardwareMat.metalness = cfg.metalness;
    claspPlateMat.color.set(cfg.hex);
    claspPlateMat.roughness = cfg.roughness + 0.04;
    claspPlateMat.metalness = cfg.metalness;
  };

  const setOpenProgress = (progress: number) => {
    const t = THREE.MathUtils.clamp(progress, 0, 1);
    // Rotate turn-lock smoothly first, then lift architectural flap up and back
    const lockT = Math.min(1, t * 3.2);
    turnLockPivot.rotation.z = lockT * (Math.PI / 2);
    const flapT = Math.max(0, (t - 0.12) / 0.88);
    const eased = flapT * flapT * (3 - 2 * flapT);
    flapPivot.rotation.x = -eased * 1.48;
    // Slightly elevate divider when inspecting interior
    interiorGroup.position.y = eased * 0.14;
  };

  return {
    root,
    bagPivot,
    flapPivot,
    turnLockPivot,
    interiorGroup,
    setLeatherHide,
    setHardwareFinish,
    setOpenProgress,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
