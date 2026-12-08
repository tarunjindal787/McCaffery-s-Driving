"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Car() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 1.4) * 0.05;
    group.current.rotation.y = -0.5 + Math.sin(t * 0.3) * 0.08;
  });

  return (
    <group ref={group} position={[0, 0.42, 0]} rotation={[0, -0.5, 0]}>
      {/* body */}
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[1.9, 0.38, 0.9]} />
        <meshStandardMaterial color="#6b7890" metalness={0.65} roughness={0.25} />
      </mesh>
      {/* cabin */}
      <mesh position={[-0.08, 0.5, 0]} castShadow>
        <boxGeometry args={[1.05, 0.32, 0.78]} />
        <meshStandardMaterial color="#2a3442" metalness={0.55} roughness={0.18} />
      </mesh>
      {/* lime accent stripe */}
      <mesh position={[0.5, 0.24, 0.456]}>
        <boxGeometry args={[0.85, 0.05, 0.01]} />
        <meshStandardMaterial
          color="#c6ff3d"
          emissive="#c6ff3d"
          emissiveIntensity={1.4}
        />
      </mesh>
      <mesh position={[0.5, 0.24, -0.456]}>
        <boxGeometry args={[0.85, 0.05, 0.01]} />
        <meshStandardMaterial
          color="#c6ff3d"
          emissive="#c6ff3d"
          emissiveIntensity={1.4}
        />
      </mesh>
      {/* headlight glow */}
      <mesh position={[0.97, 0.22, 0.28]}>
        <boxGeometry args={[0.04, 0.12, 0.16]} />
        <meshStandardMaterial
          color="#fafaf8"
          emissive="#fafaf8"
          emissiveIntensity={2}
        />
      </mesh>
      <mesh position={[0.97, 0.22, -0.28]}>
        <boxGeometry args={[0.04, 0.12, 0.16]} />
        <meshStandardMaterial
          color="#fafaf8"
          emissive="#fafaf8"
          emissiveIntensity={2}
        />
      </mesh>
      {/* wheels */}
      {[
        [0.62, 0.02, 0.5],
        [0.62, 0.02, -0.5],
        [-0.62, 0.02, 0.5],
        [-0.62, 0.02, -0.5],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.18, 20]} />
          <meshStandardMaterial color="#060708" metalness={0.3} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function RoadDashes() {
  const count = 14;
  const positions = useMemo(
    () => new Array(count).fill(0).map((_, i) => -i * 1.6 - 1),
    []
  );
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.children.forEach((child, i) => {
      const z = ((t * 2.2 + i * 1.6) % (count * 1.6)) - count * 1.6 + 2;
      child.position.z = z;
    });
  });
  return (
    <group ref={ref}>
      {positions.map((z, i) => (
        <mesh key={i} position={[0, 0.01, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.1, 0.8]} />
          <meshStandardMaterial
            color="#c6ff3d"
            emissive="#c6ff3d"
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

function Road() {
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 40]} />
        <meshStandardMaterial color="#111722" roughness={0.9} />
      </mesh>
      <RoadDashes />
    </group>
  );
}

function Scene() {
  const [target, setTarget] = useState({ x: 0, y: 0 });

  return (
    <group
      onPointerMove={(e) => {
        setTarget({ x: (e.point.x ?? 0) * 0.02, y: (e.point.y ?? 0) * 0.02 });
      }}
    >
      <ambientLight intensity={0.65} />
      <hemisphereLight args={["#4a5a80", "#05060a", 0.8]} />
      <directionalLight position={[3, 4, 2]} intensity={1.6} color="#dfe8ff" />
      <directionalLight position={[-3, 2.4, -3]} intensity={1.3} color="#9fb4ff" />
      <pointLight position={[-2, 1, -2]} intensity={6} color="#c6ff3d" />
      <fog attach="fog" args={["#0b1220", 4, 11]} />
      <Float speed={1.1} floatIntensity={0.3} rotationIntensity={0.08}>
        <Car />
      </Float>
      <Road />
      <PointerRig target={target} />
    </group>
  );
}

function PointerRig({ target }: { target: { x: number; y: number } }) {
  useFrame(({ camera }) => {
    camera.position.x += (target.x - camera.position.x) * 0.02;
    camera.position.y += (2.2 + target.y - camera.position.y) * 0.02;
    camera.lookAt(0, 0.3, -1);
  });
  return null;
}

export default function HeroScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [1.6, 2.2, 4.4], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
