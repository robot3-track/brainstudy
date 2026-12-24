import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import {
  AnatomyCategory,
  BrainMeshMeta,
  CATEGORY_LABELS,
  FREESURFER_STRUCTURES,
} from '../data/anatomyStructures';

interface BrainViewer3DProps {
  initialStructureId?: string;
  initialXray?: boolean;
  compact?: boolean;
  theme?: 'dark' | 'light';
  onOpenChapter?: (chapterId: string) => void;
  onRequestExpand?: () => void;
}

type CameraView = 'right' | 'left' | 'anterior' | 'posterior' | 'superior' | 'inferior';
type ClipAxis = 'none' | 'sagittal' | 'coronal' | 'axial';

// After rotating FreeSurfer tkrRAS by -90° around X:
// +X = Right, -X = Left, +Y = Superior, -Y = Inferior, -Z = Anterior, +Z = Posterior
const CAMERA_VIEWS: Record<CameraView, [number, number, number]> = {
  right: [4.8, 0.25, -0.3],
  left: [-4.8, 0.25, -0.3],
  anterior: [0, 0.25, -5.0],
  posterior: [0, 0.25, 5.0],
  superior: [0, 5.1, 0.3],
  inferior: [0, -5.1, 0.3],
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 0, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function BrainViewer3D({
  initialStructureId = 'Hippocampus_L',
  initialXray = false,
  compact = false,
  theme = 'dark',
  onOpenChapter,
  onRequestExpand,
}: BrainViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedName, setSelectedName] = useState<string>(initialStructureId);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [loadingPct, setLoadingPct] = useState<number>(0);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [cortexOpacity, setCortexOpacity] = useState<number>(initialXray ? 0.18 : 1);
  const [separation, setSeparation] = useState<number>(0);
  const [clipAxis, setClipAxis] = useState<ClipAxis>('none');
  const [clipOffset, setClipOffset] = useState<number>(0);
  const [dockOpen, setDockOpen] = useState<boolean>(!compact);
  const [activeCategory, setActiveCategory] = useState<AnatomyCategory>('subcortical');
  const [hiddenMeshes, setHiddenMeshes] = useState<Record<string, boolean>>({});

  // Refs for live Three.js synchronization without recreating renderer
  const stateRef = useRef({
    selectedName,
    cortexOpacity,
    separation,
    clipAxis,
    clipOffset,
    hiddenMeshes,
    theme,
  });
  stateRef.current = {
    selectedName,
    cortexOpacity,
    separation,
    clipAxis,
    clipOffset,
    hiddenMeshes,
    theme,
  };

  const hoveredMeshRef = useRef<string | null>(null);
  const apiRef = useRef<{
    syncVisuals: () => void;
    setView: (v: CameraView) => void;
  } | null>(null);

  useEffect(() => {
    setSelectedName(initialStructureId);
  }, [initialStructureId]);

  useEffect(() => {
    setCortexOpacity(initialXray ? 0.18 : 1);
  }, [initialXray]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoadError('WebGL is unavailable in this browser.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.localClippingEnabled = true;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0E1B30');

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.55;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.05, 40);
    camera.position.set(4.5, 0.65, -1.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.8;
    controls.maxDistance = 10;

    // Sculptural 3-point + cool silver rim lighting
    const hemiLight = new THREE.HemisphereLight('#EBF2FA', '#162945', 0.95);
    scene.add(hemiLight);
    const key = new THREE.DirectionalLight('#FFF9F0', 1.75);
    key.position.set(5, 6.5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight('#9FC0E8', 0.72);
    fill.position.set(-5, -1.5, -3.5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight('#DCE7F5', 1.05);
    rim.position.set(-2.5, 4.5, -5.5);
    scene.add(rim);

    // Reusable clipping plane
    const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);

    // Root container rotated from FreeSurfer Z-up tkrRAS to Three.js Y-up
    const brainRoot = new THREE.Group();
    scene.add(brainRoot);

    const meshList: THREE.Mesh[] = [];
    const basePositions = new Map<string, THREE.Vector3>();
    let disposed = false;
    let transitionActive = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTick = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const applyVisuals = () => {
      const {
        selectedName: sel,
        cortexOpacity: op,
        clipAxis: axis,
        clipOffset: offset,
        hiddenMeshes: hidden,
        theme: currentTheme,
      } = stateRef.current;

      // Sync 3D studio stage with app dark/light theme
      const isLight = currentTheme === 'light';
      (scene.background as THREE.Color).set(isLight ? '#E6ECF3' : '#0E1B30');
      hemiLight.groundColor.set(isLight ? '#B6C4D6' : '#162945');
      hemiLight.intensity = isLight ? 1.08 : 0.95;
      scene.environmentIntensity = isLight ? 0.65 : 0.55;

      // Update active clipping plane
      if (axis === 'sagittal') {
        clipPlane.normal.set(-1, 0, 0);
        clipPlane.constant = offset;
      } else if (axis === 'coronal') {
        clipPlane.normal.set(0, 0, 1);
        clipPlane.constant = offset;
      } else if (axis === 'axial') {
        clipPlane.normal.set(0, -1, 0);
        clipPlane.constant = offset;
      }

      const activeClips = axis === 'none' ? [] : [clipPlane];

      meshList.forEach((mesh) => {
        const meta = FREESURFER_STRUCTURES[mesh.name];
        const isCortex = meta?.category === 'cortex';
        const isVentricle = meta?.category === 'ventricle';
        const mat = mesh.material as THREE.MeshPhysicalMaterial;

        mesh.visible = !hidden[mesh.name];
        const targetOp = isCortex ? op : isVentricle && op < 0.99 ? 0.88 : 1;
        const translucent = targetOp < 0.99;

        mat.transparent = translucent;
        mat.opacity = targetOp;
        mat.depthWrite = !translucent;
        mat.clippingPlanes = activeClips;
        mat.clipShadows = false;
        mat.side = axis === 'none' ? THREE.FrontSide : THREE.DoubleSide;

        const isSel = mesh.name === sel;
        const isHover = mesh.name === hoveredMeshRef.current;
        const baseColor = new THREE.Color(meta?.colorHex ?? '#C9D4E2');

        if (isSel) {
          mat.emissive.copy(baseColor).lerp(new THREE.Color('#E2EBF6'), 0.35);
          mat.emissiveIntensity = isCortex ? 0.16 : 0.42;
        } else if (isHover) {
          mat.emissive.copy(baseColor).lerp(new THREE.Color('#DCE7F5'), 0.25);
          mat.emissiveIntensity = isCortex ? 0.1 : 0.24;
        } else {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
        mat.needsUpdate = true;
      });
    };

    const drawFrame = () => {
      if (disposed) return;
      renderDirty = false;
      const now = performance.now();
      const dt = Math.min((now - lastTick) / 1000, 0.08);
      lastTick = now;

      let moving = false;

      // Smooth hemisphere lateral separation along X
      const sep = stateRef.current.separation * 0.95;
      meshList.forEach((mesh) => {
        const base = basePositions.get(mesh.name);
        if (!base) return;
        const meta = FREESURFER_STRUCTURES[mesh.name];
        const dir =
          meta?.hemisphere === 'Left'
            ? -1
            : meta?.hemisphere === 'Right'
            ? 1
            : 0;
        const targetX = base.x + dir * sep;
        if (Math.abs(mesh.position.x - targetX) > 0.001) {
          mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 8, dt);
          moving = true;
        } else {
          mesh.position.x = targetX;
        }
      });

      // Smooth camera presets
      if (transitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 7, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 7, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 7, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 7, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 7, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 7, dt);
        if (camera.position.distanceTo(_targetPos) < 0.02) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          transitionActive = false;
        } else {
          moving = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const done = () => {
        renderBusy = false;
        if (renderDirty || moving) requestRender();
      };
      if (isSoftwareGl) afterDraw(done);
      else done();
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(drawFrame);
    };

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      transitionActive = false;
    });

    // Load real FreeSurfer fsaverage GLB
    const loader = new GLTFLoader();
    loader.load(
      '/models/brain.glb',
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        // Convert FreeSurfer tkrRAS Z-up to Three.js Y-up
        model.rotation.x = -Math.PI / 2;
        model.updateMatrixWorld(true);

        // Compute bounds and normalize to ~2.4 units max span
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const scale = 2.45 / Math.max(size.x, size.y, size.z);

        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const meta = FREESURFER_STRUCTURES[mesh.name];
            const color = meta?.colorHex ?? '#C9C6BE';
            const isCortex = meta?.category === 'cortex';
            const isVentricle = meta?.category === 'ventricle';

            mesh.material = new THREE.MeshPhysicalMaterial({
              color,
              roughness: isCortex ? 0.56 : isVentricle ? 0.26 : 0.42,
              metalness: isCortex ? 0.08 : 0.06,
              clearcoat: isVentricle ? 0.65 : isCortex ? 0.12 : 0.28,
              clearcoatRoughness: isVentricle ? 0.2 : 0.45,
            });
            mesh.renderOrder = isCortex ? 2 : 1;
            meshList.push(mesh);
            basePositions.set(mesh.name, mesh.position.clone());
          }
        });

        brainRoot.add(model);
        setLoaded(true);
        setLoadingPct(100);
        applyVisuals();
        requestRender();
      },
      (progress) => {
        if (progress.total > 0) {
          setLoadingPct(Math.round((progress.loaded / progress.total) * 100));
        }
      },
      () => {
        if (!disposed) {
          setLoadError('Could not load the FreeSurfer 3D brain model.');
        }
      },
    );

    // Raycasting for structure click & hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };
    let lastHover = 0;

    const pickHit = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const visibleMeshes = meshList.filter((m) => {
        if (!m.visible) return false;
        const meta = FREESURFER_STRUCTURES[m.name];
        // Allow clicking through translucent cortex to pick deep structures
        if (meta?.category === 'cortex' && stateRef.current.cortexOpacity < 0.45) {
          return false;
        }
        return true;
      });
      return raycaster.intersectObjects(visibleMeshes, false);
    };

    const onDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const hits = pickHit(e);
      if (hits.length > 0) {
        const name = hits[0].object.name;
        if (FREESURFER_STRUCTURES[name]) {
          setSelectedName(name);
          setActiveCategory(FREESURFER_STRUCTURES[name].category);
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHover < 50) return;
      lastHover = now;
      const hits = pickHit(e);
      if (hits.length > 0) {
        const hitName = hits[0].object.name;
        const info = FREESURFER_STRUCTURES[hitName];
        if (hoveredMeshRef.current !== hitName) {
          hoveredMeshRef.current = hitName;
          applyVisuals();
          requestRender();
        }
        setHoveredName(info ? info.label : null);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        if (hoveredMeshRef.current !== null) {
          hoveredMeshRef.current = null;
          applyVisuals();
          requestRender();
        }
        setHoveredName(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointermove', onMove);

    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 220);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    ro.observe(container);

    apiRef.current = {
      syncVisuals: () => {
        applyVisuals();
        requestRender();
      },
      setView: (v: CameraView) => {
        _targetPos.set(...CAMERA_VIEWS[v]);
        _targetLook.set(0, 0, 0);
        transitionActive = true;
        requestRender();
      },
    };

    return () => {
      disposed = true;
      ro.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointermove', onMove);
      meshList.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      envTex.dispose();
      renderer.dispose();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncVisuals();
  }, [selectedName, cortexOpacity, separation, clipAxis, clipOffset, hiddenMeshes, theme]);

  const selectedMeta: BrainMeshMeta =
    FREESURFER_STRUCTURES[selectedName] ?? FREESURFER_STRUCTURES.Cortex_L;

  const groupedStructures = useMemo(() => {
    const groups: Record<AnatomyCategory, BrainMeshMeta[]> = {
      cortex: [],
      subcortical: [],
      cerebellum: [],
      brainstem: [],
      ventricle: [],
    };
    Object.values(FREESURFER_STRUCTURES).forEach((s) => {
      groups[s.category].push(s);
    });
    return groups;
  }, []);

  const toggleMeshVisibility = (name: string) => {
    setHiddenMeshes((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  if (loadError) {
    return (
      <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-8 text-center">
        <p className="text-sm font-medium text-[var(--gm-ink)]">{loadError}</p>
        <p className="mt-1 text-xs text-[var(--gm-ink-muted)]">
          Make sure your browser supports WebGL and the `/models/brain.glb` asset is reachable.
        </p>
      </div>
    );
  }

  // Compact hero / preview embed
  if (compact) {
    return (
      <div className="relative border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] overflow-hidden h-[340px] sm:h-[400px] w-full shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)]">
        <div ref={mountRef} className="w-full h-full" />
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--gm-surface-alt)] gap-2">
            <p className="text-xs font-medium text-[var(--gm-ink)]">
              Loading FreeSurfer fsaverage brain model
            </p>
            <div className="w-44 h-1 bg-[#233A5E]">
              <div
                className="h-full bg-[var(--gm-accent)] transition-all duration-150"
                style={{ width: `${Math.max(8, loadingPct)}%` }}
              />
            </div>
            <p className="font-mono text-[11px] text-[var(--gm-ink-muted)] tabular-nums">
              {loadingPct}%
            </p>
          </div>
        )}
        <div className="pointer-events-none absolute top-3 left-3 bg-[var(--gm-surface)]/95 border border-[var(--gm-border-strong)]/40 px-3 py-1.5">
          <p className="text-xs font-medium text-[var(--gm-ink)]">
            {hoveredName ?? 'FreeSurfer fsaverage Human Brain'}
          </p>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCortexOpacity((prev) => (prev < 0.5 ? 1 : 0.22))}
            className="bg-[var(--gm-surface)] border border-[var(--gm-border-strong)]/45 text-[var(--gm-ink)] text-xs font-medium px-3 py-2 hover:border-[var(--gm-border-hover)] hover:bg-[var(--gm-surface-elev)] transition-colors whitespace-nowrap"
          >
            {cortexOpacity < 0.5 ? 'Solid' : 'X-Ray'}
          </button>
          {onRequestExpand && (
            <button
              type="button"
              onClick={onRequestExpand}
              className="bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] text-xs font-medium px-3.5 py-2 hover:bg-[var(--gm-accent-hover)] transition-colors whitespace-nowrap"
            >
              Open atlas
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main 3D Viewport */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative border border-[var(--gm-border)] bg-[var(--gm-surface-alt)] overflow-hidden h-[460px] sm:h-[540px] lg:h-[610px] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)]">
            <div ref={mountRef} className="w-full h-full" />

            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--gm-surface-alt)] gap-2.5 px-6 text-center">
                <p className="text-sm font-medium text-[var(--gm-ink)]">
                  Loading FreeSurfer fsaverage brain (25 structures)
                </p>
                <div className="w-56 h-1 bg-[#233A5E]">
                  <div
                    className="h-full bg-[var(--gm-accent)] transition-all duration-150"
                    style={{ width: `${Math.max(5, loadingPct)}%` }}
                  />
                </div>
                <p className="font-mono text-xs text-[var(--gm-ink-muted)] tabular-nums">
                  {loadingPct}% · Cached locally for offline study
                </p>
              </div>
            )}

            {/* Minimal specimen readout */}
            <div className="pointer-events-none absolute top-4 left-4 bg-[var(--gm-surface)]/95 border border-[var(--gm-border-strong)]/40 px-3 py-1.5 flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 border border-[var(--gm-ink)]/30 shrink-0"
                style={{
                  backgroundColor:
                    Object.values(FREESURFER_STRUCTURES).find(
                      (s) => s.label === hoveredName,
                    )?.colorHex ?? selectedMeta.colorHex,
                }}
                aria-hidden="true"
              />
              <p className="text-xs font-medium text-[var(--gm-ink)]">
                {hoveredName ?? selectedMeta.label}
              </p>
            </div>

            {/* Collapsible Bottom Control Dock (zero backdrop-filter over WebGL) */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(96%,700px)] flex flex-col items-center">
              <button
                type="button"
                onClick={() => setDockOpen((v) => !v)}
                aria-expanded={dockOpen}
                className="mb-1.5 inline-flex items-center gap-1.5 bg-[var(--gm-surface)] border border-[var(--gm-border)] px-3 py-1 text-[11px] font-medium text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)]/60"
              >
                {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                {dockOpen ? 'Hide controls' : 'Show controls'}
              </button>

              {dockOpen && (
                <div className="w-full bg-[var(--gm-surface)] border border-[var(--gm-border)] p-3.5 space-y-3">
                  {/* Row 1: Camera orientation */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--gm-border)]">
                    <div className="flex flex-wrap items-center gap-1">
                      {(['right', 'left', 'anterior', 'posterior', 'superior', 'inferior'] as CameraView[]).map(
                        (view) => (
                          <button
                            key={view}
                            type="button"
                            onClick={() => apiRef.current?.setView(view)}
                            className="px-2 py-1 text-[11px] font-medium capitalize text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] hover:bg-[var(--gm-surface-elev)] transition-colors whitespace-nowrap"
                          >
                            {view}
                          </button>
                        ),
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCortexOpacity((prev) => (prev < 0.5 ? 1 : 0.2))
                        }
                        className={`px-2.5 py-1 text-[11px] font-medium border transition-colors whitespace-nowrap ${
                          cortexOpacity < 0.5
                            ? 'border-[var(--gm-border-hover)] bg-[var(--gm-accent)] text-[var(--gm-accent-ink)]'
                            : 'border-[var(--gm-border)] text-[var(--gm-ink)] hover:border-[var(--gm-border-strong)]'
                        }`}
                      >
                        {cortexOpacity < 0.5 ? 'Solid cortex' : 'X-Ray cortex'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCortexOpacity(1);
                          setSeparation(0);
                          setClipAxis('none');
                          setClipOffset(0);
                          setHiddenMeshes({});
                          apiRef.current?.setView('right');
                        }}
                        aria-label="Reset 3D view"
                        title="Reset 3D view"
                        className="p-1.5 text-[var(--gm-ink-3)] hover:text-[var(--gm-ink)] hover:bg-[var(--gm-surface-elev)]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Row 2: Cortex opacity, hemisphere split, clipping plane */}
                  <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] text-[var(--gm-ink-3)]">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      <span>Cortex</span>
                      <input
                        type="range"
                        min={0.08}
                        max={1}
                        step={0.02}
                        value={cortexOpacity}
                        onChange={(e) => setCortexOpacity(parseFloat(e.target.value))}
                        className="mono-range w-20"
                        aria-label="Cerebral cortex opacity"
                      />
                      <span className="font-mono text-[var(--gm-ink)] w-7 text-right tabular-nums">
                        {Math.round(cortexOpacity * 100)}%
                      </span>
                    </label>

                    <label className="flex items-center gap-2 whitespace-nowrap">
                      <span>Split L/R</span>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={separation}
                        onChange={(e) => setSeparation(parseFloat(e.target.value))}
                        className="mono-range w-20"
                        aria-label="Hemisphere separation"
                      />
                      <span className="font-mono text-[var(--gm-ink)] w-7 text-right tabular-nums">
                        {Math.round(separation * 100)}%
                      </span>
                    </label>

                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      <span>Slice:</span>
                      <select
                        value={clipAxis}
                        onChange={(e) => {
                          setClipAxis(e.target.value as ClipAxis);
                          setClipOffset(0);
                        }}
                        aria-label="Cross-section slicing plane"
                        className="px-2 py-0.5 text-[11px] border border-[var(--gm-border)] bg-[var(--gm-bg)] text-[var(--gm-ink)] outline-none"
                      >
                        <option value="none">None</option>
                        <option value="sagittal">Sagittal (L–R)</option>
                        <option value="coronal">Coronal (A–P)</option>
                        <option value="axial">Axial (S–I)</option>
                      </select>
                      {clipAxis !== 'none' && (
                        <input
                          type="range"
                          min={-1.1}
                          max={1.1}
                          step={0.02}
                          value={clipOffset}
                          onChange={(e) => setClipOffset(parseFloat(e.target.value))}
                          className="mono-range w-16"
                          aria-label="Cross-section slice depth"
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Required FreeSurfer attribution notice */}
          <p className="text-[11px] text-[var(--gm-ink-muted)] leading-relaxed">
            Model source: Derived from FreeSurfer’s <em>fsaverage</em> subject (<em>aseg</em> subcortical segmentation and <em>pial</em> cortical surfaces; Fischl et al., <em>Neuron</em> 2002 &amp; <em>Human Brain Mapping</em> 1999). Colors distinguish anatomical structures for educational study.
          </p>
        </div>

        {/* Right Anatomy Inspector & Structure Tree */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Selected structure data sheet */}
          <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-5 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 border border-[var(--gm-ink)]/30 shrink-0"
                  style={{ backgroundColor: selectedMeta.colorHex }}
                  aria-hidden="true"
                />
                <p className="text-xs text-[var(--gm-ink-muted)] font-mono">
                  {selectedMeta.sourceLabel} · {CATEGORY_LABELS[selectedMeta.category]}
                </p>
              </div>
              <h2 className="mt-1.5 text-xl font-semibold text-[var(--gm-ink)] heading-serif">
                {selectedMeta.label}
              </h2>
              <p className="mt-2 text-sm text-[var(--gm-ink-3)] leading-relaxed">
                {selectedMeta.summary}
              </p>
            </div>

            {/* Real measured FreeSurfer metrics */}
            <div className="grid grid-cols-2 gap-3 border-t border-b border-[var(--gm-border)] py-3 text-xs">
              <div>
                <p className="text-[var(--gm-ink-muted)]">
                  {selectedMeta.surfaceAreaMm2 ? 'Surface area' : 'Measured volume'}
                </p>
                <p className="mt-0.5 font-mono font-medium text-[var(--gm-ink)] tabular-nums">
                  {selectedMeta.surfaceAreaMm2
                    ? `${selectedMeta.surfaceAreaMm2.toLocaleString()} mm²`
                    : selectedMeta.volumeMm3
                    ? `${selectedMeta.volumeMm3.toLocaleString()} mm³`
                    : '—'}
                </p>
              </div>
              <div>
                <p className="text-[var(--gm-ink-muted)]">
                  {selectedMeta.referenceRangeMm3 ? 'Adult MRI range' : 'Mesh triangles'}
                </p>
                <p className="mt-0.5 font-mono font-medium text-[var(--gm-ink)] tabular-nums">
                  {selectedMeta.referenceRangeMm3
                    ? `${selectedMeta.referenceRangeMm3[0].toLocaleString()}–${selectedMeta.referenceRangeMm3[1].toLocaleString()} mm³`
                    : selectedMeta.faces.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--gm-ink)]">Primary Functions</h3>
              <ul className="space-y-1 text-sm text-[var(--gm-ink-3)] list-disc pl-4">
                {selectedMeta.functions.map((f) => (
                  <li key={f} className="leading-relaxed">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[var(--gm-border)]">
              <h3 className="text-xs font-semibold text-[var(--gm-ink)] mb-1">Clinical & Competition Note</h3>
              <p className="text-sm text-[var(--gm-ink-3)] leading-relaxed">
                {selectedMeta.clinicalNote}
              </p>
            </div>

            {onOpenChapter && selectedMeta.relatedChapterIds.length > 0 && (
              <div className="pt-3 border-t border-[var(--gm-border)] flex flex-wrap items-center gap-3">
                <span className="text-xs text-[var(--gm-ink-muted)]">Chapters:</span>
                {selectedMeta.relatedChapterIds.map((chId) => (
                  <button
                    key={chId}
                    type="button"
                    onClick={() => onOpenChapter(chId)}
                    className="text-xs font-medium underline underline-offset-4 text-[var(--gm-ink)] hover:text-white"
                  >
                    Ch. {parseInt(chId.replace('ch-', ''), 10)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 25-structure FreeSurfer browser */}
          <div className="border border-[var(--gm-border)] bg-[var(--gm-surface)] p-4 space-y-3">
            <div className="flex flex-wrap gap-1 border-b border-[var(--gm-border)] pb-2.5">
              {(Object.keys(CATEGORY_LABELS) as AnatomyCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2 py-1 text-[11px] border transition-colors whitespace-nowrap ${
                    activeCategory === cat
                      ? 'border-[var(--gm-border-hover)] bg-[var(--gm-accent)] text-[var(--gm-accent-ink)] font-medium'
                      : 'border-[var(--gm-border)] text-[var(--gm-ink-3)] hover:border-[var(--gm-border-strong)]'
                  }`}
                >
                  {CATEGORY_LABELS[cat].split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="divide-y divide-[var(--gm-border-sub)] max-h-56 overflow-y-auto thin-scroll">
              {groupedStructures[activeCategory].map((item) => {
                const hidden = Boolean(hiddenMeshes[item.meshName]);
                const selected = selectedName === item.meshName;
                return (
                  <div
                    key={item.meshName}
                    className={`flex items-center justify-between py-2 px-1.5 text-xs transition-colors ${
                      selected
                        ? 'font-semibold text-[var(--gm-ink)] bg-[var(--gm-surface-elev)]'
                        : 'text-[var(--gm-ink-3)] hover:bg-[var(--gm-hover)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedName(item.meshName)}
                      className="text-left flex-1 flex items-center gap-2.5 hover:text-[var(--gm-ink)]"
                    >
                      <span
                        className="w-3 h-3 border border-[var(--gm-ink)]/25 shrink-0"
                        style={{ backgroundColor: item.colorHex }}
                        aria-hidden="true"
                      />
                      <span className={hidden ? 'line-through text-[var(--gm-ink-muted)]/70' : ''}>
                        {item.label}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMeshVisibility(item.meshName)}
                      aria-label={hidden ? `Show ${item.label}` : `Hide ${item.label}`}
                      className="p-1 text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]"
                    >
                      {hidden ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
