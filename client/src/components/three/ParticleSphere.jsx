import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { morphFromProgress, useScrollProgress } from "../../hooks/useScrollProgress.js";

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const RADIUS = 2;
const ORANGE = new THREE.Color("#ff6a1a");
const GREEN = new THREE.Color("#2ee58a");

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

function usePageVisible() {
  const [visible, setVisible] = useState(() =>
    typeof document !== "undefined" ? !document.hidden : true
  );
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return visible;
}

function resolvePointCount() {
  const mobile = window.matchMedia("(max-width: 768px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const lowPower = cores <= 4 || memory <= 4 || coarse;
  if (mobile || lowPower) return 3500;
  if (cores <= 8) return 7000;
  return 10000;
}

function buildPointData(count) {
  const sphere = new Float32Array(count * 3);
  const torus = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const color = new THREE.Color();

  for (let i = 0; i < count; i += 1) {
    const offset = i * 3;
    const height = 1 - (i / Math.max(1, count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - height * height));
    const angle = GOLDEN_ANGLE * i;

    sphere[offset] = Math.cos(angle) * ring * RADIUS;
    sphere[offset + 1] = height * RADIUS;
    sphere[offset + 2] = Math.sin(angle) * ring * RADIUS;

    const around = (i / count) * TAU;
    const tube = 2.15 + 0.34 * Math.cos(angle);
    torus[offset] = Math.cos(around) * tube;
    torus[offset + 1] = Math.sin(angle) * 0.34 * 0.45;
    torus[offset + 2] = Math.sin(around) * tube;

    color.copy(ORANGE).lerp(GREEN, (height + 1) / 2);
    colors[offset] = color.r;
    colors[offset + 1] = color.g;
    colors[offset + 2] = color.b;
    phases[i] = i * 0.13;
  }

  return { sphere, torus, colors, phases };
}

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Points({ count, scroll, reduced, mobile, visible }) {
  const group = useRef();
  const geometry = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const morph = useRef(0);
  const spin = useRef(0);

  const { sphere, torus, colors, phases } = useMemo(() => buildPointData(count), [count]);
  const positions = useMemo(() => Float32Array.from(sphere), [sphere]);

  useEffect(() => {
    function onMove(event) {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    }
    if (reduced) return undefined;
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((state, delta) => {
    if (!visible) return;
    const targetMorph = reduced ? 0 : morphFromProgress(scroll.current);
    morph.current += (targetMorph - morph.current) * (reduced ? 1 : Math.min(1, delta * 4));
    const amount = morph.current;
    const time = state.clock.elapsedTime;
    const wobbleStrength = reduced ? 0 : 0.045;

    for (let i = 0; i < count; i += 1) {
      const offset = i * 3;
      const bx = sphere[offset] + (torus[offset] - sphere[offset]) * amount;
      const by = sphere[offset + 1] + (torus[offset + 1] - sphere[offset + 1]) * amount;
      const bz = sphere[offset + 2] + (torus[offset + 2] - sphere[offset + 2]) * amount;
      const length = Math.max(0.0001, Math.hypot(bx, by, bz));
      const wobble = wobbleStrength * Math.sin(time * 0.9 + phases[i]);

      positions[offset] = bx + (bx / length) * wobble;
      positions[offset + 1] = by + (by / length) * wobble;
      positions[offset + 2] = bz + (bz / length) * wobble;
    }

    if (geometry.current) geometry.current.attributes.position.needsUpdate = true;
    if (!group.current) return;
    if (!reduced) spin.current += delta * 0.05;
    const damping = Math.min(1, delta * 3);
    const targetY = spin.current + pointer.current.x * 0.35;
    const targetX = -pointer.current.y * 0.2;
    group.current.rotation.y += (targetY - group.current.rotation.y) * damping;
    group.current.rotation.x += (targetX - group.current.rotation.x) * damping;
  });

  return (
    <group ref={group} position={[mobile ? 0 : 1.8, 0, 0]} scale={mobile ? 0.72 : 1}>
      <points>
        <bufferGeometry ref={geometry}>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function ParticleSphere() {
  const scroll = useScrollProgress();
  const reduced = useReducedMotionPreference();
  const visible = usePageVisible();
  const [available] = useState(() => (typeof window !== "undefined" ? supportsWebGL() : false));
  const mobile = useMemo(
    () => (typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false),
    []
  );
  const count = useMemo(() => (typeof window !== "undefined" ? resolvePointCount() : 0), []);

  if (!available || reduced) return null;

  return (
    <div className="particle-canvas" aria-hidden="true">
      <WebGLBoundary>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 55 }}
          dpr={[1, mobile ? 1.25 : 1.5]}
          frameloop={visible ? "always" : "never"}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <Points
            count={count}
            scroll={scroll}
            reduced={reduced}
            mobile={mobile}
            visible={visible}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
