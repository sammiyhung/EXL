import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { IMAGES } from '../data/catalogueData';
import {
  createHardwareTextures,
  createProceduralLeatherTextures,
} from '../three/leatherTextures';
import { cinematicAudio } from '../utils/cinematicAudio';
import { ExlMonogram } from './ExlMonogram';

interface CinematicSplashProps {
  onComplete: () => void;
  skipPref: boolean;
  onToggleSkipPref: (val: boolean) => void;
}

interface ProductGlimpse {
  id: string;
  label: string;
  world: string;
  image: string;
  objectPosition: string;
  tilt: string;
}

const PRODUCT_GLIMPSES: ProductGlimpse[] = [
  {
    id: 'handbag',
    label: "Structured Women's Handbag",
    world: "Women's Collection",
    image: IMAGES.womensBag,
    objectPosition: '50% 45%',
    tilt: 'rotateY(-8deg) rotateX(2deg)',
  },
  {
    id: 'briefcase',
    label: "Men's Leather Briefcase",
    world: "Men's Collection",
    image: IMAGES.mensPair,
    objectPosition: '32% 52%',
    tilt: 'rotateY(7deg) rotateX(-2deg)',
  },
  {
    id: 'backpack',
    label: 'Sculpted Leather Backpack',
    world: 'Everyday Carry',
    image: IMAGES.techEveryday,
    objectPosition: '24% 48%',
    tilt: 'rotateY(-6deg) rotateX(3deg)',
  },
  {
    id: 'camera',
    label: 'Precision Optics & Camera Bag',
    world: 'Work & Tech',
    image: IMAGES.techEveryday,
    objectPosition: '74% 52%',
    tilt: 'rotateY(8deg) rotateX(1deg)',
  },
  {
    id: 'duffle',
    label: 'Meridian Travel Duffle',
    world: 'Travel & Luggage',
    image: IMAGES.travelStage,
    objectPosition: '55% 50%',
    tilt: 'rotateY(-7deg) rotateX(-2deg)',
  },
  {
    id: 'purse',
    label: 'Hand-Finished Leather Purse & Seam',
    world: 'Atelier Craft',
    image: IMAGES.stitchMacro,
    objectPosition: '50% 50%',
    tilt: 'rotateY(6deg) rotateX(2deg)',
  },
];

// Scene timing milestones (seconds)
const TOTAL_INTRO_DURATION = 6.6;

/**
 * Builds the exact approved EXL architectural monogram as a 3D bevelled metal emblem
 * matching the exact proportions of ExlMonogram.tsx (viewBox 0 0 140 100 centered at 70,50).
 */
function createExlMonogramMesh(
  hardwareMat: THREE.Material,
  frameMat: THREE.Material
): { group: THREE.Group; dispose: () => void } {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];

  const toWorld = (x: number, y: number): [number, number] => [
    (x - 70) * 0.032,
    (50 - y) * 0.032,
  ];

  const makeShapeFromPts = (pts: Array<[number, number]>) => {
    const s = new THREE.Shape();
    pts.forEach(([px, py], i) => {
      const [wx, wy] = toWorld(px, py);
      if (i === 0) s.moveTo(wx, wy);
      else s.lineTo(wx, wy);
    });
    s.closePath();
    return s;
  };

  const extrudePart = (shape: THREE.Shape, depth: number, mat: THREE.Material) => {
    const raw = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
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
    geos.push(indexed);
    const mesh = new THREE.Mesh(indexed, mat);
    mesh.castShadow = true;
    return mesh;
  };

  // Outer chamfered architectural frame
  const outer = makeShapeFromPts([
    [10, 14],
    [18, 6],
    [122, 6],
    [130, 14],
    [130, 86],
    [122, 94],
    [18, 94],
    [10, 86],
  ]);
  const innerHole = new THREE.Path();
  [
    [13.5, 15.5],
    [19.5, 9.5],
    [120.5, 9.5],
    [126.5, 15.5],
    [126.5, 84.5],
    [120.5, 90.5],
    [19.5, 90.5],
    [13.5, 84.5],
  ].forEach(([px, py], i) => {
    const [wx, wy] = toWorld(px, py);
    if (i === 0) innerHole.moveTo(wx, wy);
    else innerHole.lineTo(wx, wy);
  });
  innerHole.closePath();
  outer.holes.push(innerHole);
  group.add(extrudePart(outer, 0.06, frameMat));

  // E
  const eShape = makeShapeFromPts([
    [25, 22],
    [54, 22],
    [54, 27.5],
    [31.5, 27.5],
    [31.5, 46.5],
    [50.5, 46.5],
    [50.5, 52],
    [31.5, 52],
    [31.5, 72.5],
    [54, 72.5],
    [54, 78],
    [25, 78],
  ]);
  group.add(extrudePart(eShape, 0.095, hardwareMat));

  // X
  const xShape = makeShapeFromPts([
    [48.5, 22],
    [57.5, 22],
    [70, 43.2],
    [82.5, 22],
    [91.5, 22],
    [74.5, 49.5],
    [92.5, 78],
    [83.2, 78],
    [70, 55.8],
    [56.8, 78],
    [47.5, 78],
    [65.5, 49.5],
  ]);
  group.add(extrudePart(xShape, 0.11, hardwareMat));

  // Bridge notch
  const bridgeShape = makeShapeFromPts([
    [46, 48.2],
    [60, 48.2],
    [60, 51.4],
    [46, 51.4],
  ]);
  group.add(extrudePart(bridgeShape, 0.09, hardwareMat));

  // L
  const lShape = makeShapeFromPts([
    [90.5, 22],
    [97, 22],
    [97, 72.5],
    [116.5, 72.5],
    [116.5, 78],
    [90.5, 78],
  ]);
  group.add(extrudePart(lShape, 0.095, hardwareMat));

  return {
    group,
    dispose: () => {
      geos.forEach((g) => g.dispose());
    },
  };
}

export const CinematicSplash: React.FC<CinematicSplashProps> = ({
  onComplete,
  skipPref,
  onToggleSkipPref,
}) => {
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const [elapsed, setElapsed] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return TOTAL_INTRO_DURATION;
    }
    return 0;
  });
  const [audioOn, setAudioOn] = useState<boolean>(false);
  const [exiting, setExiting] = useState<boolean>(false);
  const [webglFallback, setWebglFallback] = useState<boolean>(false);
  const soundMilestoneRef = useRef<{ sweep: boolean; click: boolean; chord: boolean }>({
    sweep: false,
    click: false,
    chord: false,
  });

  const sceneIndex =
    elapsed < 1.5
      ? 1
      : elapsed < 3.1
        ? 2
        : elapsed < 4.5
          ? 3
          : elapsed < 6.2
            ? 4
            : 5;

  const progressRatio = Math.min(1, elapsed / TOTAL_INTRO_DURATION);

  // Trigger subtle soundscape milestones if visitor enabled audio
  useEffect(() => {
    if (!audioOn) return;
    if (elapsed >= 0.25 && !soundMilestoneRef.current.sweep) {
      soundMilestoneRef.current.sweep = true;
      cinematicAudio.playLeatherSweep(1.2);
    }
    if (elapsed >= 1.75 && !soundMilestoneRef.current.click) {
      soundMilestoneRef.current.click = true;
      cinematicAudio.playMetallicClick();
    }
    if (elapsed >= 3.25 && !soundMilestoneRef.current.chord) {
      soundMilestoneRef.current.chord = true;
      cinematicAudio.playWarmRevealChord();
    }
  }, [elapsed, audioOn]);

  const handleToggleAudio = () => {
    if (audioOn) {
      cinematicAudio.disable();
      setAudioOn(false);
    } else {
      const ok = cinematicAudio.enable();
      setAudioOn(ok);
      if (ok) {
        cinematicAudio.playMetallicClick();
      }
    }
  };

  const handleEnter = () => {
    if (exiting) return;
    if (audioOn) {
      cinematicAudio.playMetallicClick();
    }
    setExiting(true);
    window.setTimeout(() => {
      cinematicAudio.disable();
      onComplete();
    }, 680);
  };

  // Timeline clock & Three.js choreographed material/emblem reveal
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setElapsed(TOTAL_INTRO_DURATION);
    }

    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
    }

    const startPerf = performance.now();
    let timerId = 0;

    if (!renderer) {
      // Fallback timeline clock without WebGL
      const stepFallback = () => {
        const sec = prefersReduced
          ? TOTAL_INTRO_DURATION
          : (performance.now() - startPerf) / 1000;
        setElapsed(sec);
        if (sec < TOTAL_INTRO_DURATION + 0.5) {
          timerId = requestAnimationFrame(stepFallback);
        }
      };
      timerId = requestAnimationFrame(stepFallback);
      return () => cancelAnimationFrame(timerId);
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0E0907');
    scene.fog = new THREE.FogExp2('#130C08', 0.085);

    const camera = new THREE.PerspectiveCamera(width < 768 ? 46 : 36, width / height, 0.1, 40);
    camera.position.set(-1.1, 0.35, 3.35);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const leatherTex = createProceduralLeatherTextures(maxAniso);
    leatherTex.albedoMap.repeat.set(5.5, 3.6);
    leatherTex.normalMap.repeat.set(5.5, 3.6);
    leatherTex.roughnessMap.repeat.set(5.5, 3.6);
    const hwTex = createHardwareTextures(maxAniso);

    // Rich darkened espresso-cognac leather plane
    const leatherMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#2E1A11'),
      map: leatherTex.albedoMap,
      normalMap: leatherTex.normalMap,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: leatherTex.roughnessMap,
      roughness: 0.52,
      metalness: 0.05,
      sheen: 0.45,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#C8A26B'),
      clearcoat: 0.12,
      clearcoatRoughness: 0.45,
    });

    const planeGeo = new THREE.PlaneGeometry(18, 12);
    const leatherPlane = new THREE.Mesh(planeGeo, leatherMat);
    leatherPlane.position.set(0, 0, -0.1);
    leatherPlane.receiveShadow = true;
    scene.add(leatherPlane);

    // Subtle embossed leather recess ridge behind the EXL emblem
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D4B47C'),
      metalness: 0.94,
      roughness: 0.18,
      normalMap: hwTex.brushedNormal,
      normalScale: new THREE.Vector2(0.16, 0.16),
      anisotropy: isSoftwareGl ? 0 : 0.85,
      clearcoat: 0.18,
      transparent: true,
      opacity: 0,
    });

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#B89156'),
      metalness: 0.92,
      roughness: 0.24,
      transparent: true,
      opacity: 0,
    });

    const monogram = createExlMonogramMesh(brassMat, frameMat);
    monogram.group.position.set(0, 0.14, -0.18);
    scene.add(monogram.group);

    // Cinematic dramatic lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf6e6ce, 0x160c07, 0.12);
    scene.add(hemiLight);

    const sweepSpot = new THREE.SpotLight(0xffe1b5, 8.5, 16, Math.PI / 5.5, 0.65, 1.5);
    sweepSpot.position.set(-4.5, 1.8, 3.6);
    sweepSpot.castShadow = !isSoftwareGl;
    sweepSpot.target.position.set(-1.2, 0.1, 0);
    scene.add(sweepSpot);
    scene.add(sweepSpot.target);

    const rimLight = new THREE.DirectionalLight(0xc8a26b, 0.4);
    rimLight.position.set(3.2, 3.6, 2.2);
    scene.add(rimLight);

    let disposed = false;

    function afterDraw(cb: () => void) {
      if (!renderer) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 5);
    }

    let lastUiUpdate = 0;

    function tick(now: number) {
      if (disposed || !renderer) return;
      const sec = prefersReduced ? TOTAL_INTRO_DURATION : (now - startPerf) / 1000;

      // Throttle React state clock updates to ~24fps to keep WebGL silky smooth
      if (now - lastUiUpdate > 42 || sec >= TOTAL_INTRO_DURATION) {
        lastUiUpdate = now;
        setElapsed(sec);
      }

      // 1. Narrow beam of warm light sweeping across darkened leather in Scene 1 & 3
      if (sec < 1.8) {
        const t = THREE.MathUtils.clamp(sec / 1.6, 0, 1);
        const eased = t * t * (3 - 2 * t);
        sweepSpot.position.x = THREE.MathUtils.lerp(-4.2, 3.4, eased);
        sweepSpot.target.position.x = THREE.MathUtils.lerp(-1.6, 1.4, eased);
        sweepSpot.intensity = THREE.MathUtils.lerp(4.5, 10.5, Math.sin(eased * Math.PI));
        camera.position.set(
          THREE.MathUtils.lerp(-0.95, 0.1, eased),
          THREE.MathUtils.lerp(0.28, 0.12, eased),
          THREE.MathUtils.lerp(2.7, 3.3, eased)
        );
        camera.lookAt(0, 0.08, 0);
      } else if (sec < 3.4) {
        // Scene 2: Stamp the 3D EXL monogram out from leather depth
        const t = THREE.MathUtils.clamp((sec - 1.8) / 1.3, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        brassMat.opacity = eased;
        frameMat.opacity = eased * 0.92;
        monogram.group.position.z = THREE.MathUtils.lerp(-0.16, -0.02, eased);
        monogram.group.position.y = 0.14;
        sweepSpot.position.x = THREE.MathUtils.lerp(2.8, -2.4, t);
        sweepSpot.target.position.x = THREE.MathUtils.lerp(0.8, 0, t);
        sweepSpot.intensity = 9.2;
        camera.position.set(0, 0.08, THREE.MathUtils.lerp(3.3, 4.1, eased));
        camera.lookAt(0, 0.08, 0);
      } else if (sec < 4.7) {
        // Scene 3: Pull back + controlled light sweep across emblem + brighten leather slightly
        const t = THREE.MathUtils.clamp((sec - 3.4) / 1.2, 0, 1);
        const eased = t * t * (3 - 2 * t);
        brassMat.opacity = 1;
        frameMat.opacity = 0.94;
        monogram.group.position.z = -0.02;
        monogram.group.position.y = THREE.MathUtils.lerp(0.14, 0.56, eased);
        camera.position.set(
          Math.sin(t * Math.PI) * 0.25,
          THREE.MathUtils.lerp(0.08, 0.18, eased),
          THREE.MathUtils.lerp(4.1, 5.4, eased)
        );
        sweepSpot.position.x = THREE.MathUtils.lerp(-3.5, 3.8, eased);
        sweepSpot.target.position.set(0, 0.35, 0);
        hemiLight.intensity = THREE.MathUtils.lerp(0.14, 0.42, eased);
        rimLight.intensity = THREE.MathUtils.lerp(0.5, 1.5, eased);
        camera.lookAt(0, 0.15, 0);
      } else {
        // Scene 4 & 5: Atmospheric illuminated chamber + gentle breathing drift
        const t = THREE.MathUtils.clamp((sec - 4.7) / 1.8, 0, 1);
        const idleT = Math.max(0, sec - 6.2);
        brassMat.opacity = sec >= 6.1 ? THREE.MathUtils.lerp(0.35, 1, Math.min(1, (sec - 6.1) * 2)) : 0.25;
        frameMat.opacity = brassMat.opacity * 0.92;
        monogram.group.position.y = THREE.MathUtils.lerp(0.56, 0.62, t);
        hemiLight.intensity = 0.48;
        rimLight.intensity = 1.6;
        sweepSpot.position.x = Math.sin(idleT * 0.45) * 2.1;
        sweepSpot.position.y = 2.1 + Math.cos(idleT * 0.35) * 0.35;
        sweepSpot.intensity = 8.4;
        camera.position.set(
          Math.sin(idleT * 0.28) * 0.18,
          0.18 + Math.cos(idleT * 0.22) * 0.05,
          5.45
        );
        camera.lookAt(0, 0.15, 0);
      }

      renderer.render(scene, camera);

      if (!prefersReduced) {
        if (isSoftwareGl) afterDraw(() => requestAnimationFrame(tick));
        else timerId = requestAnimationFrame(tick);
      }
    }

    timerId = requestAnimationFrame(tick);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.fov = w < 768 ? 46 : 36;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(timerId);
      clearTimeout(timerId);
      window.removeEventListener('resize', onResize);
      monogram.dispose();
      planeGeo.dispose();
      leatherMat.dispose();
      brassMat.dispose();
      frameMat.dispose();
      leatherTex.dispose();
      hwTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Active glimpse index during Scene 4 (4.5s - 6.2s => 6 glimpses ~0.28s each)
  const activeGlimpseIndex = Math.min(
    PRODUCT_GLIMPSES.length - 1,
    Math.max(0, Math.floor(((elapsed - 4.5) / 1.7) * PRODUCT_GLIMPSES.length))
  );

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-[#0E0907] text-[#F6F1E7] transition-all duration-700 ease-out ${
        exiting ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="EXL Brand Film Introduction"
    >
      {/* 3D WebGL Leather & Monogram Viewport */}
      <div ref={canvasMountRef} className="absolute inset-0 z-0" />

      {/* Fallback Rich Textured Atmospheric Leather Backdrop if WebGL fails */}
      {webglFallback && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={IMAGES.chamber}
            alt="EXL Leather Surface"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(139, 74, 36, 0.36) 0%, rgba(14, 9, 7, 0.94) 76%)',
            }}
          />
        </div>
      )}

      {/* Atmospheric Depth & Sweeping Beam Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, transparent 25%, rgba(10, 6, 4, 0.72) 100%)',
        }}
      />

      {/* Top Architectural Control Bar: Optional Audio + Skip Intro */}
      <div className="absolute top-0 right-0 left-0 z-30 flex items-center justify-between px-6 py-5 md:px-10">
        <button
          type="button"
          onClick={handleToggleAudio}
          className="inline-flex items-center gap-2 border border-[#E6C99B]/25 bg-[#160F0B]/70 px-3.5 py-2 text-[11px] font-medium tracking-[0.18em] text-[#E6C99B] uppercase transition-colors hover:border-[#E6C99B]/60 hover:text-[#FAF7F1] whitespace-nowrap"
          aria-label={audioOn ? 'Mute intro audio' : 'Enable subtle leather audio'}
        >
          {audioOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span>{audioOn ? 'Sound On' : 'Enable Sound'}</span>
        </button>

        <div className="flex items-center gap-5">
          <label className="hidden cursor-pointer items-center gap-2 text-[11px] tracking-[0.14em] text-[#E6C99B]/70 hover:text-[#FAF7F1] sm:inline-flex">
            <input
              type="checkbox"
              checked={skipPref}
              onChange={(e) => onToggleSkipPref(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#C8A26B]"
            />
            <span>Skip on future visits</span>
          </label>

          <button
            type="button"
            onClick={handleEnter}
            className="inline-flex items-center gap-2 border-b border-[#E6C99B]/50 pb-1 text-xs font-semibold tracking-[0.2em] text-[#FAF7F1] uppercase transition-colors hover:border-[#FAF7F1] hover:text-[#E6C99B] whitespace-nowrap"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* SCENE 2: Metallic Light Trace Over Exact Approved EXL Monogram */}
      {sceneIndex === 2 && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative flex flex-col items-center">
            <svg
              width="240"
              height="172"
              viewBox="0 0 140 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="drop-shadow-[0_0_24px_rgba(230,201,155,0.45)]"
            >
              {/* Light trace tracing exact chamfer frame + interlocked E, X, L */}
              <path
                d="M10 14L18 6H122L130 14V86L122 94H18L10 86V14Z"
                stroke="#F0D8B0"
                strokeWidth="1.2"
                strokeDasharray="460"
                strokeDashoffset={Math.max(0, 460 - ((elapsed - 1.5) / 1.2) * 460)}
              />
              <path
                d="M25 22H54V27.5H31.5V46.5H50.5V52H31.5V72.5H54V78H25V22Z"
                stroke="#F0D8B0"
                strokeWidth="1.4"
                strokeDasharray="240"
                strokeDashoffset={Math.max(0, 240 - ((elapsed - 1.65) / 1.1) * 240)}
              />
              <path
                d="M48.5 22H57.5L70 43.2L82.5 22H91.5L74.5 49.5L92.5 78H83.2L70 55.8L56.8 78H47.5L65.5 49.5L48.5 22Z"
                stroke="#F0D8B0"
                strokeWidth="1.4"
                strokeDasharray="280"
                strokeDashoffset={Math.max(0, 280 - ((elapsed - 1.8) / 1.0) * 280)}
              />
              <path
                d="M90.5 22H97V72.5H116.5V78H90.5V22Z"
                stroke="#F0D8B0"
                strokeWidth="1.4"
                strokeDasharray="180"
                strokeDashoffset={Math.max(0, 180 - ((elapsed - 1.95) / 0.9) * 180)}
              />
            </svg>
            <span className="mt-5 text-[11px] font-medium tracking-[0.34em] text-[#E6C99B]/80 uppercase">
              Stamped in Full-Grain Architecture
            </span>
          </div>
        </div>
      )}

      {/* SCENE 3: Full Brand Reveal beneath the 3D Emblem */}
      {sceneIndex === 3 && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end pb-[18vh] px-6 text-center">
          <div className="animate-[fadeIn_0.7s_ease-out_forwards]">
            <div className="text-xs font-semibold tracking-[0.42em] text-[#E6C99B] uppercase sm:text-sm">
              EXCEPTIONAL LEATHER APPARELS
            </div>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[0.06em] text-[#FAF7F1] sm:text-5xl">
              CARRY YOUR WORLD.
            </h2>
          </div>
        </div>
      )}

      {/* SCENE 4: 3D Perspective Product World Sequence (6 Iconic Silhouettes) */}
      {sceneIndex === 4 && (
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6"
          style={{ perspective: '1400px' }}
        >
          {PRODUCT_GLIMPSES.map((item, idx) => {
            const isCurrent = idx === activeGlimpseIndex;
            const isPrev = idx < activeGlimpseIndex;
            return (
              <div
                key={item.id}
                className="absolute flex w-full max-w-4xl flex-col items-center transition-all duration-300 ease-out"
                style={{
                  opacity: isCurrent ? 1 : 0,
                  transform: isCurrent
                    ? `${item.tilt} scale(1) translateZ(0px)`
                    : isPrev
                      ? 'rotateY(12deg) scale(1.1) translateZ(180px)'
                      : 'rotateY(-12deg) scale(0.86) translateZ(-220px)',
                }}
              >
                <div className="relative aspect-[16/9] w-full max-w-3xl overflow-hidden border border-[#E6C99B]/25 shadow-[0_40px_90px_-15px_rgba(0,0,0,0.85)]">
                  <img
                    src={item.image}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.objectPosition }}
                    className="h-full w-full object-cover brightness-95 contrast-105"
                  />
                  {/* Metallic reflection sweep & dark atmospheric perimeter */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0E0907]/70 via-transparent to-[#E6C99B]/15" />
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between border-t border-[#FAF7F1]/20 pt-3">
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.28em] text-[#E6C99B] uppercase">
                        {item.world}
                      </div>
                      <div className="mt-1 font-display text-2xl font-medium text-[#FAF7F1] sm:text-3xl">
                        {item.label}
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#E6C99B]/80">
                      0{idx + 1} / 0{PRODUCT_GLIMPSES.length}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SCENE 5: Final Frame & Seamless Portal into The EXL Carryverse */}
      {sceneIndex === 5 && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end px-6 pb-20 text-center md:pb-24">
          <div className="flex max-w-xl flex-col items-center">
            {webglFallback && (
              <div className="mb-6">
                <ExlMonogram variant="primary" size={96} tone="champagne" />
              </div>
            )}

            <div className="text-xs font-semibold tracking-[0.38em] text-[#E6C99B] uppercase">
              Exceptional Leather Apparels
            </div>

            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[0.04em] text-[#FAF7F1] sm:text-6xl">
              WELCOME TO EXL.
            </h1>

            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-4 border border-[#E6C99B]/65 bg-[#1A110B]/85 px-8 py-4 text-xs font-semibold tracking-[0.26em] text-[#FAF7F1] uppercase transition-all duration-300 hover:border-[#FAF7F1] hover:bg-[#8B4A24] focus-visible:outline-2 focus-visible:outline-[#E6C99B] whitespace-nowrap"
              >
                <span>ENTER THE CARRYVERSE</span>
                <ArrowRight className="h-4 w-4 text-[#E6C99B] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#FAF7F1]" />
              </button>

              {/* Subtle animated vertical threshold line inviting entrance */}
              <div className="h-8 w-px overflow-hidden bg-[#E6C99B]/25" aria-hidden="true">
                <div className="h-full w-full animate-[thresholdGlide_2.2s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-[#E6C99B] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Thin Architectural Chapter Rule */}
      <div className="pointer-events-none absolute right-6 bottom-6 left-6 z-30 flex items-center justify-between gap-6 md:right-10 md:left-10">
        <div className="text-[10px] font-medium tracking-[0.26em] text-[#E6C99B]/75 uppercase whitespace-nowrap">
          {sceneIndex === 1 && 'Scene I · Material Grain'}
          {sceneIndex === 2 && 'Scene II · The Signature'}
          {sceneIndex === 3 && 'Scene III · The Reveal'}
          {sceneIndex === 4 && 'Scene IV · The Product World'}
          {sceneIndex === 5 && 'Scene V · Enter EXL'}
        </div>

        <div className="h-px flex-1 bg-[#E6C99B]/20">
          <div
            className="h-full bg-[#E6C99B] transition-[width] duration-100 ease-linear"
            style={{ width: `${Math.round(progressRatio * 100)}%` }}
          />
        </div>

        <div className="font-mono text-[10px] tabular-nums text-[#E6C99B]/75">
          0{sceneIndex} / 05
        </div>
      </div>
    </div>
  );
};
