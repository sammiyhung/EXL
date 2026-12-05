import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ArrowDownRight, ChevronDown, ChevronUp, RotateCcw, Eye } from 'lucide-react';
import {
  buildLeatherBag,
  BuiltLeatherBag,
  HARDWARE_FINISHES,
  HardwareFinishId,
  LEATHER_HIDES,
  LeatherHideId,
} from '../three/buildLeatherBag';
import {
  createContactShadowTexture,
  createHardwareTextures,
  createProceduralLeatherTextures,
} from '../three/leatherTextures';
import { IMAGES } from '../data/catalogueData';
import { ExlMonogram } from './ExlMonogram';

interface Bag3DStageProps {
  onExploreCollection: () => void;
  onDiscoverExl: () => void;
  onOpenCustomWithSpec: (hide: LeatherHideId, hardware: HardwareFinishId) => void;
}

type CameraPresetKey = 'signature' | 'clasp' | 'profile' | 'rear' | 'handle';

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  signature: { label: '3/4 Gallery', pos: [2.75, 2.15, 4.15], target: [0, 1.28, 0] },
  clasp: { label: 'EXL Clasp', pos: [0.15, 1.48, 2.75], target: [0, 1.25, 0.48] },
  profile: { label: 'Side Gusset', pos: [4.2, 1.65, 0.35], target: [0, 1.25, 0] },
  rear: { label: 'Rear Craft', pos: [-2.2, 2.0, -3.95], target: [0, 1.28, 0] },
  handle: { label: 'Top Handle', pos: [0.6, 3.65, 2.55], target: [0, 1.72, 0] },
};

// Reusable math objects at module scope (zero GC in render loop)
const _camTargetPos = new THREE.Vector3();
const _orbitTargetGoal = new THREE.Vector3();

export const Bag3DStage: React.FC<Bag3DStageProps> = ({
  onExploreCollection,
  onDiscoverExl,
  onOpenCustomWithSpec,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedHide, setSelectedHide] = useState<LeatherHideId>('cognac');
  const [selectedHardware, setSelectedHardware] = useState<HardwareFinishId>('champagne');
  const [openProgress, setOpenProgress] = useState<number>(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey>('signature');
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [dockExpanded, setDockExpanded] = useState<boolean>(true);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);
  const [scrollDepth, setScrollDepth] = useState<number>(0);

  // Refs synced to Three.js loop without recreating renderer
  const bagRef = useRef<BuiltLeatherBag | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const presetTriggerRef = useRef<{ active: boolean; preset: CameraPresetKey }>({
    active: false,
    preset: 'signature',
  });
  const autoOrbitRef = useRef<boolean>(true);
  const openTargetRef = useRef<number>(0);
  const openCurrentRef = useRef<number>(0);
  const scrollRatioRef = useRef<number>(0);

  // Track gentle scroll-linked spatial transition into The Leather Chamber
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = THREE.MathUtils.clamp(-rect.top / Math.max(1, rect.height), 0, 1);
      scrollRatioRef.current = progress;
      setScrollDepth(progress);
      requestRenderRef.current?.();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL cleanly from GPU renderer string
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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Responsive camera framing so the bag sits comfortably right-of-center on desktop & centered on mobile
    const isMobileInit = width < 768;
    const camera = new THREE.PerspectiveCamera(isMobileInit ? 44 : 36, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.signature.pos);

    // Mandatory studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point warm/cool luxury studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf6ede0, 0x2a1a12, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6c4, 2.15);
    keyLight.position.set(4.5, 6.2, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8a26b, 1.35);
    rimLight.position.set(-4.5, 4.2, -3.8);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xd9e1ec, 0.55);
    fillLight.position.set(-4.2, 2.0, 3.6);
    scene.add(fillLight);

    // Studio softbox highlights on GPU
    const rectLights: THREE.RectAreaLight[] = [];
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight(0xfff0db, 2.6, 5.5, 2.2);
      softboxTop.position.set(0.5, 4.6, 2.4);
      softboxTop.lookAt(0, 1.3, 0);
      scene.add(softboxTop);
      rectLights.push(softboxTop);
    }

    // Procedural leather & hardware textures + composite 3D bag
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const leatherTex = createProceduralLeatherTextures(maxAniso);
    const hardwareTex = createHardwareTextures(maxAniso);
    const shadowTex = createContactShadowTexture();

    const bag = buildLeatherBag(leatherTex, hardwareTex, shadowTex, isSoftwareGl);
    // Offset slightly right on wide desktop viewports so opening typography breathes on the left
    const applyViewportOffset = (w: number) => {
      bag.root.position.x = w >= 1024 ? 0.85 : 0;
      bag.root.position.y = w >= 1024 ? -0.15 : -0.35;
    };
    applyViewportOffset(width);
    scene.add(bag.root);
    bagRef.current = bag;

    // OrbitControls for full 360-degree interactive inspection
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(
      bag.root.position.x + CAMERA_PRESETS.signature.target[0],
      CAMERA_PRESETS.signature.target[1] + bag.root.position.y,
      CAMERA_PRESETS.signature.target[2]
    );
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 6.8;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.autoRotate = !isSoftwareGl && autoOrbitRef.current;
    controls.autoRotateSpeed = 0.85;
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Render-on-demand + smooth frame-rate independent damping loop
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        renderDirty = false;

        // Smooth flap opening interpolation
        if (Math.abs(openCurrentRef.current - openTargetRef.current) > 0.001) {
          openCurrentRef.current = THREE.MathUtils.damp(
            openCurrentRef.current,
            openTargetRef.current,
            7,
            dt
          );
          bag.setOpenProgress(openCurrentRef.current);
          renderDirty = true;
        }

        // Smooth camera preset fly-to
        if (presetTriggerRef.current.active) {
          const p = CAMERA_PRESETS[presetTriggerRef.current.preset];
          _camTargetPos.set(
            p.pos[0] + bag.root.position.x,
            p.pos[1] + bag.root.position.y,
            p.pos[2]
          );
          _orbitTargetGoal.set(
            p.target[0] + bag.root.position.x,
            p.target[1] + bag.root.position.y,
            p.target[2]
          );
          camera.position.lerp(_camTargetPos, 1 - Math.exp(-6.5 * dt));
          controls.target.lerp(_orbitTargetGoal, 1 - Math.exp(-6.5 * dt));

          if (
            camera.position.distanceTo(_camTargetPos) < 0.015 &&
            controls.target.distanceTo(_orbitTargetGoal) < 0.015
          ) {
            presetTriggerRef.current.active = false;
          } else {
            renderDirty = true;
          }
        }

        // Scroll-driven spatial transformation (rotates and subtly elevates bag as visitor enters Chamber)
        const sProg = scrollRatioRef.current;
        bag.bagPivot.rotation.y = sProg * 0.55;
        bag.root.scale.setScalar(1 - sProg * 0.14);

        controls.autoRotate = !isSoftwareGl && !prefersReducedMotion && autoOrbitRef.current;
        controls.update();

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || (controls.autoRotate && !isSoftwareGl)) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderRef.current = requestRender;

    const handleControlStart = () => {
      presetTriggerRef.current.active = false;
      requestRender();
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    // WebGL Context Lost / Restored safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const onContextRestored = () => {
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.fov = w < 768 ? 44 : 36;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      applyViewportOffset(w);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      bag.dispose();
      leatherTex.dispose();
      hardwareTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      bagRef.current = null;
      requestRenderRef.current = null;
    };
  }, []);

  // Sync interactive controls to 3D scene
  useEffect(() => {
    bagRef.current?.setLeatherHide(selectedHide);
    requestRenderRef.current?.();
  }, [selectedHide]);

  useEffect(() => {
    bagRef.current?.setHardwareFinish(selectedHardware);
    requestRenderRef.current?.();
  }, [selectedHardware]);

  useEffect(() => {
    openTargetRef.current = openProgress;
    requestRenderRef.current?.();
  }, [openProgress]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
    requestRenderRef.current?.();
  }, [autoOrbit]);

  const triggerPreset = (preset: CameraPresetKey) => {
    setCameraPreset(preset);
    presetTriggerRef.current = { active: true, preset };
    if (preset === 'clasp') {
      setOpenProgress(0);
    }
    requestRenderRef.current?.();
  };

  return (
    <section
      id="carryverse-opening"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#F4EFE5]"
    >
      {/* Layered Sunlit Architectural Showroom Backdrop + Warm Travertine Radial Depth */}
      <div
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: `scale(${1.04 + scrollDepth * 0.08}) translateY(${scrollDepth * -24}px)`,
        }}
      >
        <img
          src={IMAGES.travelStage}
          alt="EXL Sunlit Limestone and Cognac Leather Showroom Environment"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F1]/96 via-[#F5EFE4]/84 to-[#EAE0D0]/68" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 64% 48%, rgba(255, 250, 240, 0.72) 0%, rgba(236, 224, 206, 0.38) 44%, rgba(224, 210, 189, 0.65) 88%)',
          }}
        />
      </div>

      {/* Dedicated Isolated 3D WebGL Viewport */}
      <div
        ref={mountRef}
        className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
        aria-label="Interactive 360-degree 3D EXL Architectural Bag"
      />

      {/* Fallback high-res gallery visual if WebGL is unavailable */}
      {webglUnavailable && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-8 lg:justify-end lg:pr-20">
          <img
            src={IMAGES.womensBag}
            alt="EXL Architectural Leather Handbag"
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto rounded-lg border border-[#1A110B]/15 object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Semantic Editorial & Brand Overlay (Left Quiet Zone — Never Occludes 3D Centerpiece) */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-6 pt-24 pb-36 md:px-12 lg:pt-28">
        <div className="max-w-xl">
          <div className="mb-6 flex items-center gap-4">
            <ExlMonogram variant="primary" size={52} tone="bronze" />
            <div className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              The EXL Carryverse
            </div>
          </div>

          <h1 className="font-display text-4xl leading-[1.03] font-semibold tracking-[-0.01em] text-[#1A110B] [text-wrap:balance] sm:text-5xl lg:text-[3.75rem]">
            Not just what you carry. What you carry it in.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#4A3528]">
            Exceptional craftsmanship. Distinctive designs. Made for everything that matters.
          </p>

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreCollection}
              className="group inline-flex items-center gap-3 rounded-[2px] bg-[#1A110B] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#FAF7F1] uppercase transition-all duration-200 hover:bg-[#8B4A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4A24] whitespace-nowrap shrink-0"
            >
              <span>Explore the Collection</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onDiscoverExl}
              className="inline-flex items-center gap-2 border-b border-[#1A110B]/40 pb-1 text-xs font-semibold tracking-[0.18em] text-[#1A110B] uppercase transition-colors duration-200 hover:border-[#8B4A24] hover:text-[#8B4A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B4A24] whitespace-nowrap shrink-0"
            >
              <span>Discover EXL</span>
            </button>
          </div>
        </div>

        {/* Subtle 3D interaction cue */}
        <div className="hidden items-center gap-3 text-xs tracking-wider text-[#4A3528] lg:flex">
          <RotateCcw className="h-3.5 w-3.5 text-[#8B4A24]" />
          <span>Drag anywhere on stage to turn 360° · Scroll to zoom or descend into the Chamber</span>
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock (Zero side-panel occlusion, no backdrop-filter over WebGL) */}
      <div className="pointer-events-auto fixed bottom-3 left-1/2 z-30 w-[min(980px,95vw)] -translate-x-1/2 transition-transform duration-300 ease-out">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-t-[2px] border border-b-0 border-[#1A110B]/20 bg-[#FAF7F1]/96 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#8B4A24] uppercase transition-colors hover:bg-[#EFE7DA] whitespace-nowrap"
          >
            {dockExpanded ? (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Hide Studio Controls</span>
              </>
            ) : (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Show Studio Controls</span>
              </>
            )}
          </button>
        </div>

        {dockExpanded && (
          <div className="rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1]/96 px-4 py-3 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Leather Hide Swatches */}
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#4A3528] uppercase whitespace-nowrap">
                  Hide
                </span>
                <div className="flex items-center gap-1.5">
                  {(Object.keys(LEATHER_HIDES) as LeatherHideId[]).map((hideKey) => {
                    const hide = LEATHER_HIDES[hideKey];
                    const active = selectedHide === hideKey;
                    return (
                      <button
                        key={hideKey}
                        type="button"
                        title={hide.label}
                        onClick={() => setSelectedHide(hideKey)}
                        aria-label={`Select ${hide.label} leather`}
                        className={`h-6 w-6 rounded-[2px] border transition-transform duration-150 ${
                          active
                            ? 'scale-110 border-[#1A110B] ring-1 ring-[#8B4A24] ring-offset-1 ring-offset-[#FAF7F1]'
                            : 'border-[#1A110B]/25 hover:scale-105'
                        }`}
                        style={{ backgroundColor: hide.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Hardware Swatches */}
              <div className="flex items-center gap-2.5 border-[#1A110B]/12 md:border-l md:pl-4">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#4A3528] uppercase whitespace-nowrap">
                  Hardware
                </span>
                <div className="flex items-center gap-1.5">
                  {(Object.keys(HARDWARE_FINISHES) as HardwareFinishId[]).map((hwKey) => {
                    const hw = HARDWARE_FINISHES[hwKey];
                    const active = selectedHardware === hwKey;
                    return (
                      <button
                        key={hwKey}
                        type="button"
                        title={hw.label}
                        onClick={() => setSelectedHardware(hwKey)}
                        className={`rounded-[2px] px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#1A110B] text-[#FAF7F1]'
                            : 'bg-[#EDE4D5] text-[#4A3528] hover:text-[#1A110B]'
                        }`}
                      >
                        {hw.label.split(' ')[1]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Open Flap / Interior Inspector Slider */}
              <div className="flex items-center gap-2.5 border-[#1A110B]/12 md:border-l md:pl-4">
                <Eye className="h-3.5 w-3.5 text-[#8B4A24]" />
                <label
                  htmlFor="flap-inspector-range"
                  className="text-[10px] font-semibold tracking-[0.18em] text-[#4A3528] uppercase whitespace-nowrap"
                >
                  Open Flap
                </label>
                <input
                  id="flap-inspector-range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={openProgress}
                  onChange={(e) => setOpenProgress(parseFloat(e.target.value))}
                  className="h-1.5 w-24 cursor-pointer accent-[#8B4A24]"
                />
              </div>

              {/* Camera Angle Presets */}
              <div className="flex flex-wrap items-center gap-1 border-[#1A110B]/12 lg:border-l lg:pl-4">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => triggerPreset(key)}
                    className={`border-b px-2 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      cameraPreset === key
                        ? 'border-[#8B4A24] font-semibold text-[#1A110B]'
                        : 'border-transparent text-[#4A3528] hover:text-[#1A110B]'
                    }`}
                  >
                    {CAMERA_PRESETS[key].label}
                  </button>
                ))}
              </div>

              {/* Orbit Toggle & Commission This Pairing */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoOrbit((prev) => !prev)}
                  className={`rounded-[2px] border px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                    autoOrbit
                      ? 'border-[#8B4A24]/50 bg-[#8B4A24]/10 font-medium text-[#8B4A24]'
                      : 'border-[#1A110B]/20 text-[#4A3528] hover:text-[#1A110B]'
                  }`}
                >
                  {autoOrbit ? 'Orbit: On' : 'Orbit: Paused'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCustomWithSpec(selectedHide, selectedHardware)}
                  className="rounded-[2px] bg-[#8B4A24] px-3 py-1 text-xs font-medium text-[#FAF7F1] transition-colors hover:bg-[#6E391A] whitespace-nowrap shrink-0"
                >
                  Commission Finish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
