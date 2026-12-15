import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Shield({ reduce }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (reduce || !ref.current) return;
    ref.current.rotation.y += delta * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <Float speed={reduce ? 0 : 1.6} rotationIntensity={reduce ? 0 : 0.3} floatIntensity={reduce ? 0 : 0.6}>
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#0a1d14"
            emissive="#2ee58a"
            emissiveIntensity={0.18}
            metalness={0.85}
            roughness={0.22}
            flatShading
            wireframe
          />
        </mesh>
        <mesh scale={0.82}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#ff6a1a"
            emissive="#ff6a1a"
            emissiveIntensity={0.35}
            metalness={0.9}
            roughness={0.2}
            transparent
            opacity={0.28}
            flatShading
          />
        </mesh>
        <mesh scale={0.4}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#9be15d" transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 3, 4]} color="#ff6a1a" intensity={22} />
      <pointLight position={[-4, -2, 3]} color="#2ee58a" intensity={18} />
      <Shield reduce={reduce} />
      <Sparkles count={reduce ? 0 : 70} scale={[6, 4, 2]} size={1.6} speed={0.25} color="#9be15d" opacity={0.5} />
    </Canvas>
  );
}
