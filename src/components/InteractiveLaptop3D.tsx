import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Move, RotateCcw } from 'lucide-react';
import { buildLaptopModel } from './laptop3d/buildLaptopModel';
import { createGroundShadowTexture } from './laptop3d/createLaptopTextures';

// Reusable math objects (zero GC in render loop)
const _axisY = new THREE.Vector3(0, 1, 0);
const _axisX = new THREE.Vector3(1, 0, 0);
const _qYaw = new THREE.Quaternion();
const _qPitch = new THREE.Quaternion();
const _qDefault = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0.18, 0.36, -0.02, 'YXZ')
);
const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();

const LAPTOP_ANCHOR_X = 0;
const LAPTOP_ANCHOR_Y = -0.05;
const BASE_LAPTOP_SCALE = 0.82;
const DEFAULT_ZOOM = 1.0;
const MIN_ZOOM = 0.78;
const MAX_ZOOM = 1.28;
const BASE_CAMERA_Z = 5.45;
const INERTIA_DECAY = 4.2; // exponential velocity friction per second
const ROTATION_SENSITIVITY = 0.0085;

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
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

export function InteractiveLaptop3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const resetActionRef = useRef<(() => void) | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isModified, setIsModified] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isOverLaptop, setIsOverLaptop] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = canvasMountRef.current;
    if (!container || !mount) return;

    const isSoftwareGl = detectSoftwareGl();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.25, BASE_CAMERA_Z);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);

    // Procedural studio environment for realistic metallic/glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Soft neutral studio lighting with a restrained red rim.
    const hemiLight = new THREE.HemisphereLight('#FFF0F0', '#282020', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF6F0', 1.9);
    keyLight.position.set(3.8, 5.2, 4.6);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Subtle cool-neutral fill light
    const fillLight = new THREE.DirectionalLight('#C8CDD8', 0.8);
    fillLight.position.set(-4.2, 2.2, 3.4);
    scene.add(fillLight);

    // Signature neon red rim & backlight
    const redRim = new THREE.DirectionalLight('#F20D1A', 1.8);
    redRim.position.set(-2.4, 2.6, -4.6);
    scene.add(redRim);

    const redGlowPoint = new THREE.PointLight('#F20D1A', 3.2, 9, 2);
    redGlowPoint.position.set(1.4, -0.7, -1.2);
    scene.add(redGlowPoint);

    // Soft elongated specular studio softbox (GPU only)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight('#FFE0E2', 2.4, 5.5, 2.2);
      softbox.position.set(-2.2, 3.4, 3.2);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Build detailed multi-part aluminum laptop anchored beside static smartphone
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const laptop = buildLaptopModel(maxAnisotropy);
    laptop.pivot.quaternion.copy(_qDefault);
    laptop.pivot.position.set(LAPTOP_ANCHOR_X, LAPTOP_ANCHOR_Y, 0);
    laptop.pivot.scale.setScalar(BASE_LAPTOP_SCALE);
    scene.add(laptop.pivot);

    // Invisible raycast proxy attached strictly to the laptop so only laptop drags rotate it
    const hitProxyGeo = new THREE.BoxGeometry(3.55, 2.55, 2.55);
    const hitProxyMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      transparent: true,
      opacity: 0,
    });
    const hitProxy = new THREE.Mesh(hitProxyGeo, hitProxyMat);
    hitProxy.position.set(0, 0.12, 0.08);
    laptop.pivot.add(hitProxy);

    // Soft radial purple-tinted grounding contact shadow beneath laptop
    const shadowTex = createGroundShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 3.3);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(LAPTOP_ANCHOR_X, -1.04, 0);
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction state
    let pointerDown = false;
    let activePointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    let velYaw = 0;
    let velPitch = 0;
    let zoomCurrent = DEFAULT_ZOOM;
    let zoomTarget = DEFAULT_ZOOM;
    let resetting = false;
    let interactedFlag = false;
    let modifiedFlag = false;
    const touchPoints = new Map<number, { x: number; y: number }>();
    let lastPinchDist = 0;

    // Frame scheduling
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    let disposed = false;

    const markInteracted = () => {
      if (!interactedFlag) {
        interactedFlag = true;
        setHasInteracted(true);
      }
      if (!modifiedFlag) {
        modifiedFlag = true;
        setIsModified(true);
      }
    };

    const applyWorldRotation = (dYaw: number, dPitch: number) => {
      _qYaw.setFromAxisAngle(_axisY, dYaw);
      _qPitch.setFromAxisAngle(_axisX, dPitch);
      laptop.pivot.quaternion.premultiply(_qYaw);
      laptop.pivot.quaternion.premultiply(_qPitch);
      laptop.pivot.quaternion.normalize();
    };

    const afterDraw = (cb: () => void) => {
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
          frameId = window.setTimeout(cb, 40);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const stepAndRender = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      let needsAnotherFrame = false;

      if (resetting) {
        const t = 1 - Math.exp(-8 * dt);
        laptop.pivot.quaternion.slerp(_qDefault, t);
        zoomCurrent = THREE.MathUtils.damp(zoomCurrent, DEFAULT_ZOOM, 8, dt);
        zoomTarget = DEFAULT_ZOOM;
        velYaw = 0;
        velPitch = 0;
        const angleDist = laptop.pivot.quaternion.angleTo(_qDefault);
        if (angleDist < 0.002 && Math.abs(zoomCurrent - DEFAULT_ZOOM) < 0.002) {
          laptop.pivot.quaternion.copy(_qDefault);
          zoomCurrent = DEFAULT_ZOOM;
          resetting = false;
          modifiedFlag = false;
          setIsModified(false);
        } else {
          needsAnotherFrame = true;
        }
      } else {
        // Apply smooth inertia after pointer release
        if (!pointerDown && (Math.abs(velYaw) > 0.0002 || Math.abs(velPitch) > 0.0002)) {
          applyWorldRotation(velYaw * dt * 60, velPitch * dt * 60);
          const damping = Math.exp(-INERTIA_DECAY * dt);
          velYaw *= damping;
          velPitch *= damping;
          needsAnotherFrame = true;
        } else if (!pointerDown) {
          velYaw = 0;
          velPitch = 0;
        }

        // Smooth damped zoom
        if (Math.abs(zoomCurrent - zoomTarget) > 0.001) {
          zoomCurrent = THREE.MathUtils.damp(zoomCurrent, zoomTarget, 10, dt);
          needsAnotherFrame = true;
        } else {
          zoomCurrent = zoomTarget;
        }
      }

      // Scale pivot smoothly so zooming stays centered on the laptop without horizontal drift
      laptop.pivot.scale.setScalar(BASE_LAPTOP_SCALE * zoomCurrent);

      // Subtle grounding shadow scale synced with laptop zoom
      shadowPlane.scale.setScalar(0.88 + zoomCurrent * 0.14);

      renderer.render(scene, camera);
      return needsAnotherFrame;
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const keepGoing = stepAndRender(now);
        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (keepGoing || renderDirty) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    // Reset handler exposed to button & double-click
    const resetView = () => {
      resetting = true;
      lastTime = performance.now();
      requestRender();
    };
    resetActionRef.current = resetView;

    // Pointer events scoped exclusively to the laptop canvas container
    const getPinchDistance = (): number => {
      const pts = Array.from(touchPoints.values());
      if (pts.length < 2) return 0;
      const dx = pts[0].x - pts[1].x;
      const dy = pts[0].y - pts[1].y;
      return Math.hypot(dx, dy);
    };

    const isPointerOnLaptop = (clientX: number, clientY: number): boolean => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return false;
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointerNdc, camera);
      return _raycaster.intersectObject(hitProxy, false).length > 0;
    };

    let hoveringFlag = false;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (touchPoints.size === 0 && !isPointerOnLaptop(e.clientX, e.clientY)) {
        return;
      }

      container.setPointerCapture(e.pointerId);
      touchPoints.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (touchPoints.size === 2) {
        lastPinchDist = getPinchDistance();
        pointerDown = false;
        setIsDragging(false);
        return;
      }

      pointerDown = true;
      resetting = false;
      activePointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      setIsDragging(true);
      markInteracted();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown && e.pointerType === 'mouse') {
        const hit = isPointerOnLaptop(e.clientX, e.clientY);
        if (hit !== hoveringFlag) {
          hoveringFlag = hit;
          setIsOverLaptop(hit);
        }
      }

      if (touchPoints.has(e.pointerId)) {
        touchPoints.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // Two-finger pinch zoom on touch devices
      if (touchPoints.size === 2) {
        const dist = getPinchDistance();
        if (lastPinchDist > 0) {
          const factor = dist / lastPinchDist;
          zoomTarget = THREE.MathUtils.clamp(
            zoomTarget * factor,
            MIN_ZOOM,
            MAX_ZOOM
          );
          markInteracted();
          lastTime = performance.now();
          requestRender();
        }
        lastPinchDist = dist;
        return;
      }

      if (!pointerDown || e.pointerId !== activePointerId) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const dYaw = dx * ROTATION_SENSITIVITY;
      const dPitch = dy * ROTATION_SENSITIVITY;
      applyWorldRotation(dYaw, dPitch);

      // Blend recent motion into angular velocity for silky inertia release
      velYaw = THREE.MathUtils.lerp(velYaw, dYaw, 0.55);
      velPitch = THREE.MathUtils.lerp(velPitch, dPitch, 0.55);

      lastTime = performance.now();
      requestRender();
    };

    const onPointerUp = (e: PointerEvent) => {
      touchPoints.delete(e.pointerId);
      if (touchPoints.size < 2) {
        lastPinchDist = 0;
      }
      if (e.pointerId === activePointerId) {
        pointerDown = false;
        activePointerId = null;
        setIsDragging(false);
        // Kick off inertia glide immediately
        lastTime = performance.now();
        requestRender();
      }
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!isPointerOnLaptop(e.clientX, e.clientY)) return;
      e.preventDefault();
      e.stopPropagation();
      resetting = false;
      const delta = -e.deltaY * 0.0012;
      zoomTarget = THREE.MathUtils.clamp(zoomTarget + delta, MIN_ZOOM, MAX_ZOOM);
      markInteracted();
      lastTime = performance.now();
      requestRender();
    };

    const onDoubleClick = (e: MouseEvent) => {
      if (!isPointerOnLaptop(e.clientX, e.clientY)) return;
      resetView();
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('dblclick', onDoubleClick);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('dblclick', onDoubleClick);
      resetActionRef.current = null;

      laptop.dispose();
      hitProxyGeo.dispose();
      hitProxyMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="application"
      aria-label="Interactive 3D laptop model. Drag to rotate 360 degrees or scroll to zoom."
      className={`relative w-full h-full select-none touch-none ${
        isDragging
          ? 'cursor-grabbing'
          : isOverLaptop
          ? 'cursor-grab'
          : 'cursor-default'
      }`}
    >
      {/* Dedicated isolated WebGL mount */}
      <div ref={canvasMountRef} className="w-full h-full" />

      {/* Quiet unobtrusive interaction hint (fades out once interacted) */}
      {!hasInteracted && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-text-muted whitespace-nowrap">
          <Move className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
          <span>Drag to rotate 360° · Scroll to zoom</span>
        </div>
      )}

      {/* Discreet reset trigger only when rotated/zoomed away from default */}
      {isModified && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            resetActionRef.current?.();
          }}
          aria-label="Reset laptop view"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-surface/95 border border-border-subtle text-[11px] font-medium text-text-muted hover:text-accent hover:border-accent-bright transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3 h-3 text-accent-bright" aria-hidden="true" />
          <span>Reset view</span>
        </button>
      )}
    </div>
  );
}
