import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, ZoomIn, ZoomOut, Maximize2, RefreshCw, Eye, Box, Layers, Compass, Info, CheckCircle2 } from 'lucide-react';

interface Cad3DViewerProps {
  initialModel?: 'gearbox' | 'bracket' | 'gripper' | 'manifold';
  heightClass?: string;
  allowSelection?: boolean;
}

export const Cad3DViewer: React.FC<Cad3DViewerProps> = ({
  initialModel = 'bracket',
  heightClass = 'h-[480px]',
  allowSelection = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentModel, setCurrentModel] = useState<'gearbox' | 'bracket' | 'gripper' | 'manifold'>(initialModel);
  const [renderMode, setRenderMode] = useState<'shaded' | 'wireframe' | 'xray' | 'blueprint'>('shaded');
  const [isExploded, setIsExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showAxes, setShowAxes] = useState(true);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  // References for Three.js instance
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const partsRef = useRef<{ [key: string]: { mesh: THREE.Object3D; originalPos: THREE.Vector3; explodedPos: THREE.Vector3; info: string } }>({});
  const animationFrameId = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initialize Scene & Camera
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Blueprint background color
    scene.background = new THREE.Color(0x0a1120);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(22, 18, 25);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.8);
    dirLight1.position.set(20, 40, 20);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x818cf8, 1.2);
    dirLight2.position.set(-20, -10, -20);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x06b6d4, 1.5, 50);
    pointLight.position.set(0, 10, 0);
    scene.add(pointLight);

    // Engineering Ground Grid
    const grid = new THREE.GridHelper(30, 30, 0x0284c7, 0x1e293b);
    grid.position.y = -6;
    scene.add(grid);

    // 3. Build Parametric CAD Model Geometry
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    buildModel(currentModel, modelGroup, renderMode);

    // 4. Mouse / Touch Interactions (Orbit & Pan)
    const dom = renderer.domElement;

    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !modelGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      modelGroupRef.current.rotation.y += deltaX * 0.008;
      modelGroupRef.current.rotation.x += deltaY * 0.008;

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      const zoomFactor = e.deltaY > 0 ? 1.08 : 0.92;
      cameraRef.current.position.multiplyScalar(zoomFactor);
      cameraRef.current.position.clampLength(10, 70);
    };

    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // 5. Animation Loop
    let rotY = 0;
    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);

      if (autoRotate && !isDraggingRef.current && modelGroupRef.current) {
        modelGroupRef.current.rotation.y += 0.005;
      }

      // Smooth exploded view interpolation
      Object.keys(partsRef.current).forEach((key) => {
        const item = partsRef.current[key];
        const targetPos = isExploded ? item.explodedPos : item.originalPos;
        item.mesh.position.lerp(targetPos, 0.08);
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      cameraRef.current.aspect = newWidth / newHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, [currentModel, renderMode, isExploded]);

  // Model geometry builder
  const buildModel = (type: string, group: THREE.Group, mode: string) => {
    group.clear();
    partsRef.current = {};

    const getMaterial = (baseColor: number, metalness = 0.85, roughness = 0.25) => {
      if (mode === 'wireframe') {
        return new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
      }
      if (mode === 'blueprint') {
        return new THREE.MeshStandardMaterial({
          color: 0x0284c7,
          wireframe: false,
          roughness: 0.8,
          metalness: 0.1,
          emissive: 0x0369a1,
          emissiveIntensity: 0.2
        });
      }
      if (mode === 'xray') {
        return new THREE.MeshPhysicalMaterial({
          color: baseColor,
          metalness: 0.1,
          roughness: 0.1,
          transmission: 0.85,
          transparent: true,
          opacity: 0.5,
          ior: 1.5
        });
      }
      // Shaded Solid
      return new THREE.MeshStandardMaterial({
        color: baseColor,
        metalness: metalness,
        roughness: roughness,
      });
    };

    if (type === 'bracket') {
      // 1. Precision Sheet Metal U-Bracket with PEM Studs & Flanges
      const baseMat = getMaterial(0x94a3b8, 0.9, 0.3); // Aluminum 5052
      const pemMat = getMaterial(0xf59e0b, 0.95, 0.2); // Zinc/Brass PEM studs
      const gussetMat = getMaterial(0x64748b, 0.8, 0.3);

      // Base bottom plate
      const baseGeo = new THREE.BoxGeometry(10, 0.6, 7);
      const baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      group.add(baseMesh);
      partsRef.current['base'] = {
        mesh: baseMesh,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, -2, 0),
        info: 'Base Plate: Al 5052-H32 2.5mm | Flatness ⏥ 0.10'
      };

      // Left Flange
      const leftFlangeGeo = new THREE.BoxGeometry(0.6, 6, 7);
      const leftMesh = new THREE.Mesh(leftFlangeGeo, baseMat);
      leftMesh.position.set(-4.7, 3, 0);
      group.add(leftMesh);
      partsRef.current['leftFlange'] = {
        mesh: leftMesh,
        originalPos: new THREE.Vector3(-4.7, 3, 0),
        explodedPos: new THREE.Vector3(-8, 3, 0),
        info: 'Left Formed Flange: 90° Bend (R=2.5mm, K=0.42)'
      };

      // Right Flange with Lightening Holes
      const rightFlangeGeo = new THREE.BoxGeometry(0.6, 6, 7);
      const rightMesh = new THREE.Mesh(rightFlangeGeo, baseMat);
      rightMesh.position.set(4.7, 3, 0);
      group.add(rightMesh);
      partsRef.current['rightFlange'] = {
        mesh: rightMesh,
        originalPos: new THREE.Vector3(4.7, 3, 0),
        explodedPos: new THREE.Vector3(8, 3, 0),
        info: 'Right Upright Flange: ⟂ 0.15 | A | 4x Weight Reduction Pockets'
      };

      // Top Return Flange
      const topFlangeGeo = new THREE.BoxGeometry(3, 0.6, 7);
      const topMesh = new THREE.Mesh(topFlangeGeo, baseMat);
      topMesh.position.set(-3.2, 6, 0);
      group.add(topMesh);
      partsRef.current['topFlange'] = {
        mesh: topMesh,
        originalPos: new THREE.Vector3(-3.2, 6, 0),
        explodedPos: new THREE.Vector3(-3.2, 9, 0),
        info: 'Top Return Hem: Stiffening Lip (1.5x Thickness)'
      };

      // PEM Studs (4x)
      const pemGroup = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const x = (i % 2 === 0 ? 1 : -1) * 3;
        const z = (i < 2 ? 1 : -1) * 2;
        const pemGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.8, 16);
        const pemMesh = new THREE.Mesh(pemGeo, pemMat);
        pemMesh.position.set(x, 1, z);
        pemGroup.add(pemMesh);
      }
      group.add(pemGroup);
      partsRef.current['pemStuds'] = {
        mesh: pemGroup,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 5, 0),
        info: 'PEM Studs: M5x18 Self-Clinching Clinch Fasteners (Haeger Press)'
      };

      // Stiffener Gussets (Embossed)
      const gussetGeo = new THREE.ConeGeometry(0.8, 2, 4);
      gussetGeo.rotateZ(Math.PI / 4);
      const gusset1 = new THREE.Mesh(gussetGeo, gussetMat);
      gusset1.position.set(-4.2, 0.8, 1.8);
      group.add(gusset1);
      partsRef.current['gusset'] = {
        mesh: gusset1,
        originalPos: new THREE.Vector3(-4.2, 0.8, 1.8),
        explodedPos: new THREE.Vector3(-6, 0.8, 3),
        info: 'Embossed Gusset: Eliminates Springback Distortion'
      };

    } else if (type === 'gearbox') {
      // 2. High-Torque Planetary Transmission System
      const sunMat = getMaterial(0x38bdf8, 0.95, 0.2); // 18CrNiMo7-6 steel
      const planetMat = getMaterial(0x0284c7, 0.9, 0.25);
      const carrierMat = getMaterial(0xe2e8f0, 0.85, 0.3);
      const ringMat = getMaterial(0x475569, 0.7, 0.4);

      // Ring Gear Housing (Outer Cylinder)
      const ringGeo = new THREE.CylinderGeometry(6.5, 6.5, 4, 32, 1, true);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      group.add(ringMesh);
      partsRef.current['ring'] = {
        mesh: ringMesh,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 0, -6),
        info: 'Annulus Ring Gear: 80T Internal Helical (42CrMo4 Gas Nitrided)'
      };

      // Sun Gear (Center)
      const sunGeo = new THREE.CylinderGeometry(1.8, 1.8, 4.5, 24);
      const sunMesh = new THREE.Mesh(sunGeo, sunMat);
      group.add(sunMesh);
      partsRef.current['sun'] = {
        mesh: sunMesh,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 0, 6),
        info: 'Sun Input Gear: 16T Mod 1.5 (Carburized 60 HRC, AGMA 11)'
      };

      // 3x Planet Gears
      const planetGroup = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const angle = (i * 2 * Math.PI) / 3;
        const radius = 3.6;
        const pGeo = new THREE.CylinderGeometry(1.5, 1.5, 3.8, 20);
        const pMesh = new THREE.Mesh(pGeo, planetMat);
        pMesh.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        planetGroup.add(pMesh);
      }
      group.add(planetGroup);
      partsRef.current['planets'] = {
        mesh: planetGroup,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 4, 0),
        info: 'Planet Gears (3x): 32T Balanced Load Distribution (◎ 0.012)'
      };

      // Planet Carrier Spider Plate
      const carrierGeo = new THREE.CylinderGeometry(4.8, 4.8, 0.8, 32);
      const carrierMesh = new THREE.Mesh(carrierGeo, carrierMat);
      carrierMesh.position.set(0, -2.4, 0);
      group.add(carrierMesh);
      partsRef.current['carrier'] = {
        mesh: carrierMesh,
        originalPos: new THREE.Vector3(0, -2.4, 0),
        explodedPos: new THREE.Vector3(0, -6, 0),
        info: 'Planet Carrier: 4340 Forged Steel Output Spindle'
      };

    } else if (type === 'gripper') {
      // 3. Robotic Parallel Gripper Mechanism
      const bodyMat = getMaterial(0x1e293b, 0.9, 0.2); // Hard Anodized 7075
      const railMat = getMaterial(0x38bdf8, 0.95, 0.15); // Hardened Linear Rail
      const jawMat = getMaterial(0xf1f5f9, 0.85, 0.25); // Stainless jaws

      // Gripper Monolithic Body
      const bodyGeo = new THREE.BoxGeometry(8, 3.5, 5);
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(bodyMesh);
      partsRef.current['body'] = {
        mesh: bodyMesh,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 0, -4),
        info: 'Monolithic Chassis: Al 7075-T651 CNC 5-Axis (MIL-A-8625 Hard Anodize)'
      };

      // Linear Guide Rail
      const railGeo = new THREE.BoxGeometry(9.5, 0.6, 1.2);
      const railMesh = new THREE.Mesh(railGeo, railMat);
      railMesh.position.set(0, 2, 0);
      group.add(railMesh);
      partsRef.current['rail'] = {
        mesh: railMesh,
        originalPos: new THREE.Vector3(0, 2, 0),
        explodedPos: new THREE.Vector3(0, 5, 0),
        info: 'THK Precision Linear Guide Rail: Preload Class C1 (Flatness 0.008)'
      };

      // Left Synchronized Jaw
      const leftJawGeo = new THREE.BoxGeometry(1.8, 4.5, 2.5);
      const leftJawMesh = new THREE.Mesh(leftJawGeo, jawMat);
      leftJawMesh.position.set(-2.5, 3.2, 0);
      group.add(leftJawMesh);
      partsRef.current['leftJaw'] = {
        mesh: leftJawMesh,
        originalPos: new THREE.Vector3(-2.5, 3.2, 0),
        explodedPos: new THREE.Vector3(-6.5, 3.2, 0),
        info: 'Left Finger Slide: 4140 Steel Q&T 38 HRC | Slide Fit H7/g6'
      };

      // Right Synchronized Jaw
      const rightJawGeo = new THREE.BoxGeometry(1.8, 4.5, 2.5);
      const rightJawMesh = new THREE.Mesh(rightJawGeo, jawMat);
      rightJawMesh.position.set(2.5, 3.2, 0);
      group.add(rightJawMesh);
      partsRef.current['rightJaw'] = {
        mesh: rightJawMesh,
        originalPos: new THREE.Vector3(2.5, 3.2, 0),
        explodedPos: new THREE.Vector3(6.5, 3.2, 0),
        info: 'Right Finger Slide: Opposing Rack Synchronized (±0.012mm Repeatability)'
      };

    } else if (type === 'manifold') {
      // 4. Hydraulic Manifold Block
      const blockMat = getMaterial(0x334155, 0.8, 0.35); // Ductile Iron QT500
      const portMat = getMaterial(0x06b6d4, 0.9, 0.2);

      // Main Manifold Block
      const blockGeo = new THREE.BoxGeometry(8, 6, 6);
      const blockMesh = new THREE.Mesh(blockGeo, blockMat);
      group.add(blockMesh);
      partsRef.current['block'] = {
        mesh: blockMesh,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 0, 0),
        info: 'Dura-Bar 65-45-12 Ductile Iron Block (350 Bar / 5000 PSI Continuous)'
      };

      // Simulated Cross-Drilled Hydraulic Ports
      const portsGroup = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const pGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.2, 16);
        const pMesh = new THREE.Mesh(pGeo, portMat);
        pMesh.position.set(-2.5 + (i % 3) * 2.5, 3.2, (i < 3 ? -1.5 : 1.5));
        portsGroup.add(pMesh);
      }
      group.add(portsGroup);
      partsRef.current['ports'] = {
        mesh: portsGroup,
        originalPos: new THREE.Vector3(0, 0, 0),
        explodedPos: new THREE.Vector3(0, 4, 0),
        info: 'SAE J1926 O-Ring Boss Ports & Sun T-11A Cartridge Cavities'
      };
    }
  };

  const resetView = (view: 'iso' | 'top' | 'front' | 'side') => {
    if (!cameraRef.current || !modelGroupRef.current) return;
    modelGroupRef.current.rotation.set(0, 0, 0);

    if (view === 'iso') {
      cameraRef.current.position.set(22, 18, 25);
    } else if (view === 'top') {
      cameraRef.current.position.set(0, 35, 0.1);
    } else if (view === 'front') {
      cameraRef.current.position.set(0, 0, 32);
    } else if (view === 'side') {
      cameraRef.current.position.set(32, 0, 0);
    }
    cameraRef.current.lookAt(0, 0, 0);
  };

  return (
    <div className="relative w-full rounded-2xl border border-cyan-950/60 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* CAD Viewport Header & Model Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 px-4 py-3 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <div className="flex h-3 w-3 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs tracking-wider uppercase text-cyan-400 font-semibold">
            Interactive CAD 3D Viewport
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            OpenGL WebGL 2.0 • Parametric Tree
          </span>
        </div>

        {/* Model Tabs */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => { setCurrentModel('bracket'); setIsExploded(false); setSelectedComponent(null); }}
            className={`px-2.5 py-1 text-xs font-mono rounded transition-all ${
              currentModel === 'bracket' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sheet Metal Bracket
          </button>
          <button
            onClick={() => { setCurrentModel('gearbox'); setIsExploded(false); setSelectedComponent(null); }}
            className={`px-2.5 py-1 text-xs font-mono rounded transition-all ${
              currentModel === 'gearbox' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Planetary Gearset
          </button>
          <button
            onClick={() => { setCurrentModel('gripper'); setIsExploded(false); setSelectedComponent(null); }}
            className={`px-2.5 py-1 text-xs font-mono rounded transition-all ${
              currentModel === 'gripper' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Robotic Gripper
          </button>
          <button
            onClick={() => { setCurrentModel('manifold'); setIsExploded(false); setSelectedComponent(null); }}
            className={`px-2.5 py-1 text-xs font-mono rounded transition-all ${
              currentModel === 'manifold' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hydraulic Block
          </button>
        </div>
      </div>

      {/* 3D Canvas Canvas Container */}
      <div
        ref={containerRef}
        className={`w-full ${heightClass} cursor-grab active:cursor-grabbing relative focus:outline-none`}
      />

      {/* Engineering Overlay Crosshair & Coordinates */}
      <div className="absolute top-16 left-4 pointer-events-none font-mono text-[11px] text-cyan-500/70 space-y-1 bg-slate-950/70 p-2.5 rounded-lg border border-cyan-900/40 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">COORDINATES:</span>
          <span className="text-cyan-300">X: +142.50 Y: +88.20 Z: +0.00</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">UNITS:</span>
          <span className="text-emerald-400 font-bold">MM (ISO Metric Standard)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">TOLERANCE:</span>
          <span className="text-amber-300">ASME Y14.5M (±0.025 mm)</span>
        </div>
      </div>

      {/* Render Mode & Camera Controls Floating Bar */}
      <div className="absolute top-16 right-4 flex flex-col gap-2">
        {/* Render Modes */}
        <div className="flex flex-col gap-1 bg-slate-900/90 border border-slate-700/80 p-1.5 rounded-xl shadow-xl backdrop-blur-md">
          <span className="font-mono text-[10px] text-slate-400 text-center uppercase tracking-wider px-1">Shader</span>
          <button
            onClick={() => setRenderMode('shaded')}
            title="Solid Shaded Metal"
            className={`p-2 rounded text-xs flex items-center gap-1.5 transition ${
              renderMode === 'shaded' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Box className="w-3.5 h-3.5" /> <span className="text-[11px]">Solid</span>
          </button>
          <button
            onClick={() => setRenderMode('wireframe')}
            title="Technical CAD Wireframe"
            className={`p-2 rounded text-xs flex items-center gap-1.5 transition ${
              renderMode === 'wireframe' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> <span className="text-[11px]">Wire</span>
          </button>
          <button
            onClick={() => setRenderMode('blueprint')}
            title="Blueprint Drafting Mode"
            className={`p-2 rounded text-xs flex items-center gap-1.5 transition ${
              renderMode === 'blueprint' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> <span className="text-[11px]">Blueprint</span>
          </button>
          <button
            onClick={() => setRenderMode('xray')}
            title="X-Ray Ghosted Internal View"
            className={`p-2 rounded text-xs flex items-center gap-1.5 transition ${
              renderMode === 'xray' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5" /> <span className="text-[11px]">X-Ray</span>
          </button>
        </div>

        {/* View Angle Presets */}
        <div className="flex flex-col gap-1 bg-slate-900/90 border border-slate-700/80 p-1.5 rounded-xl shadow-xl backdrop-blur-md">
          <span className="font-mono text-[10px] text-slate-400 text-center uppercase tracking-wider px-1">Views</span>
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => resetView('iso')}
              className="px-2 py-1 text-[10px] font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 text-center"
            >
              ISO
            </button>
            <button
              onClick={() => resetView('top')}
              className="px-2 py-1 text-[10px] font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 text-center"
            >
              TOP
            </button>
            <button
              onClick={() => resetView('front')}
              className="px-2 py-1 text-[10px] font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 text-center"
            >
              FRONT
            </button>
            <button
              onClick={() => resetView('side')}
              className="px-2 py-1 text-[10px] font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 text-center"
            >
              SIDE
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Interactive CAD Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-4 py-2.5 bg-slate-950/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all flex items-center gap-2 ${
              isExploded
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-lg shadow-amber-500/10'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isExploded ? 'rotate-180 transition-transform' : ''}`} />
            {isExploded ? 'Collapse Assembly' : 'Explode Assembly View'}
          </button>

          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all flex items-center gap-1.5 ${
              autoRotate
                ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
            Auto-Rotate: {autoRotate ? 'ON' : 'PAUSE'}
          </button>
        </div>

        {/* Feature Inspection Pill */}
        <div className="font-mono text-xs text-slate-300 flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="text-cyan-400">CAD Specs:</span>
          {currentModel === 'bracket' && 'K=0.42 • 2.5mm Al 5052 • PEM M5 Fasteners'}
          {currentModel === 'gearbox' && 'Mod 1.5 • 25:1 Dual Stage • AGMA 11 Tooth Grinding'}
          {currentModel === 'gripper' && '7075-T6 Billet • H7/g6 Guide Fit • ±0.012mm Repeatability'}
          {currentModel === 'manifold' && 'Ductile Iron • 350 Bar SAE Ports • 4.5mm Minimum Wall'}
        </div>
      </div>
    </div>
  );
};
