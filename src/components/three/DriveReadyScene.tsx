"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { STATION_SPACING, STATION_COUNT } from "@/components/drive-ready/sceneConstants";

const LIME = "#c6ff3d";
const ROAD = "#141a26";
const MARK = "#fafaf8";

type RevealState = { current: Record<number, number> };

function LittleCar({ x = 0, z = 0, rotationY = 0 }: { x?: number; z?: number; rotationY?: number }) {
  return (
    <group position={[x, 0.26, z]} rotation={[0, rotationY, 0]} scale={0.72}>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.9, 0.38, 0.9]} />
        <meshStandardMaterial color="#6b7890" metalness={0.6} roughness={0.28} />
      </mesh>
      <mesh position={[-0.08, 0.5, 0]}>
        <boxGeometry args={[1.05, 0.32, 0.78]} />
        <meshStandardMaterial color="#2a3442" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[0.97, 0.22, 0.28]}>
        <boxGeometry args={[0.04, 0.12, 0.16]} />
        <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0.97, 0.22, -0.28]}>
        <boxGeometry args={[0.04, 0.12, 0.16]} />
        <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function GroundPad({ z, size = 13 }: { z: number; size?: number }) {
  return (
    <mesh position={[0, 0, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color={ROAD} roughness={0.95} />
    </mesh>
  );
}

function RevealGlow({ reveal, children }: { reveal: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mat && "emissiveIntensity" in mat) {
        mat.emissiveIntensity = reveal * 1.6;
        mat.opacity = 0.35 + reveal * 0.65;
      }
    });
  });
  return <group ref={ref}>{children}</group>;
}

function Roundabout({ z, reveal }: { z: number; reveal: number }) {
  const segments = 16;
  return (
    <group position={[0, 0, z]}>
      <GroundPad z={0} />
      {new Array(segments).fill(0).map((_, i) => {
        const a = (i / segments) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 3.1, 0.01, Math.sin(a) * 3.1]}
            rotation={[-Math.PI / 2, 0, -a]}
          >
            <planeGeometry args={[0.12, 0.9]} />
            <meshStandardMaterial color="#232b3b" />
          </mesh>
        );
      })}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.6, 24]} />
        <meshStandardMaterial color="#1c2432" roughness={0.9} />
      </mesh>
      <RevealGlow reveal={reveal}>
        {new Array(10).fill(0).map((_, i) => {
          const a = (-0.6 + i * 0.22) + Math.PI;
          return (
            <mesh key={i} position={[Math.cos(a) * 3.1, 0.015, Math.sin(a) * 3.1]} rotation={[-Math.PI / 2, 0, -a]}>
              <planeGeometry args={[0.35, 0.7]} />
              <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.3} />
            </mesh>
          );
        })}
      </RevealGlow>
      <LittleCar x={-4.6} z={3.4} rotationY={-0.5} />
    </group>
  );
}

function Intersection({ z, reveal }: { z: number; reveal: number }) {
  return (
    <group position={[0, 0, z]}>
      <GroundPad z={0} />
      <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[13, 2.4]} />
        <meshStandardMaterial color="#1c2432" />
      </mesh>
      <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.4, 13]} />
        <meshStandardMaterial color="#1c2432" />
      </mesh>
      <RevealGlow reveal={reveal}>
        <mesh position={[-3, 0.02, 1.4]}>
          <coneGeometry args={[0.35, 0.9, 3]} />
          <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.4} />
        </mesh>
      </RevealGlow>
      <LittleCar x={-3.4} z={1.3} rotationY={-Math.PI / 2} />
      <LittleCar x={1.3} z={3.6} rotationY={Math.PI} />
    </group>
  );
}

function LaneChange({ z, reveal }: { z: number; reveal: number }) {
  const lanes = [-2.6, 0, 2.6];
  return (
    <group position={[0, 0, z]}>
      <GroundPad z={0} />
      {lanes.slice(0, -1).map((x, i) => (
        <mesh key={i} position={[x + 1.3, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.08, 13]} />
          <meshStandardMaterial color={MARK} transparent opacity={0.4} />
        </mesh>
      ))}
      <RevealGlow reveal={reveal}>
        <mesh position={[2.6, 0.02, -2]}>
          <boxGeometry args={[1.6, 0.02, 1.6]} />
          <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.25} />
        </mesh>
      </RevealGlow>
      <LittleCar x={0} z={2.2} rotationY={-0.18} />
    </group>
  );
}

function ParallelParking({ z, reveal }: { z: number; reveal: number }) {
  return (
    <group position={[0, 0, z]}>
      <GroundPad z={0} />
      <mesh position={[-2.4, 0.28, -0.2]} scale={0.72}>
        <boxGeometry args={[1.9, 0.5, 0.9]} />
        <meshStandardMaterial color="#2a3344" />
      </mesh>
      <mesh position={[2.4, 0.28, -0.2]} scale={0.72}>
        <boxGeometry args={[1.9, 0.5, 0.9]} />
        <meshStandardMaterial color="#2a3344" />
      </mesh>
      <RevealGlow reveal={reveal}>
        <mesh position={[0, 0.015, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.22, 32, 1, 0, Math.PI]} />
          <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      </RevealGlow>
      <LittleCar x={0} z={2.4} rotationY={Math.PI} />
    </group>
  );
}

function RoadSigns({ z, reveal }: { z: number; reveal: number }) {
  const signs: { x: number; kind: "triangle" | "circle" | "rect" }[] = [
    { x: -3, kind: "triangle" },
    { x: 0, kind: "circle" },
    { x: 3, kind: "rect" },
  ];
  return (
    <group position={[0, 0, z]}>
      <GroundPad z={0} />
      {signs.map((s, i) => (
        <group key={i} position={[s.x, 0, 0]}>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 1.8, 10]} />
            <meshStandardMaterial color="#3a4150" />
          </mesh>
          <RevealGlow reveal={reveal}>
            {s.kind === "triangle" ? (
              <mesh position={[0, 1.75, 0]}>
                <coneGeometry args={[0.46, 0.5, 3]} />
                <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.4} />
              </mesh>
            ) : s.kind === "circle" ? (
              <mesh position={[0, 1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.38, 0.38, 0.04, 24]} />
                <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.4} />
              </mesh>
            ) : (
              <mesh position={[0, 1.75, 0]}>
                <boxGeometry args={[0.7, 0.42, 0.04]} />
                <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={0} transparent opacity={0.4} />
              </mesh>
            )}
          </RevealGlow>
        </group>
      ))}
    </group>
  );
}

function CameraRig({ progressRef }: { progressRef: React.RefObject<number> }) {
  useFrame(({ camera }) => {
    const p = Math.min(1, Math.max(0, progressRef.current ?? 0));
    const travel = p * (STATION_COUNT - 1) * STATION_SPACING;
    const targetZ = -travel;
    const camZ = targetZ + 7.5;
    camera.position.x += (2.2 - camera.position.x) * 0.04;
    camera.position.y += (3.6 - camera.position.y) * 0.04;
    camera.position.z += (camZ - camera.position.z) * 0.06;
    const look = new THREE.Vector3(0, 0.4, targetZ);
    camera.lookAt(look);
  });
  return null;
}

export default function DriveReadyScene({
  progressRef,
  revealRef,
}: {
  progressRef: React.RefObject<number>;
  revealRef: React.RefObject<Record<number, number>>;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [2.2, 3.6, 7.5], fov: 42 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#0b1220"]} />
      <fog attach="fog" args={["#0b1220", 12, 34]} />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#4a5a80", "#05060a", 0.7]} />
      <directionalLight position={[4, 6, 3]} intensity={1.4} color="#dfe8ff" />
      <pointLight position={[0, 4, 2]} intensity={4} color={LIME} />
      <CameraRig progressRef={progressRef} />
      <RevealTracker revealRef={revealRef}>
        {(reveal) => (
          <>
            <Roundabout z={0} reveal={reveal[0] ?? 0} />
            <Intersection z={-STATION_SPACING} reveal={reveal[1] ?? 0} />
            <LaneChange z={-STATION_SPACING * 2} reveal={reveal[2] ?? 0} />
            <ParallelParking z={-STATION_SPACING * 3} reveal={reveal[3] ?? 0} />
            <RoadSigns z={-STATION_SPACING * 4} reveal={reveal[4] ?? 0} />
          </>
        )}
      </RevealTracker>
    </Canvas>
  );
}

function RevealTracker({
  revealRef,
  children,
}: {
  revealRef: React.RefObject<Record<number, number>>;
  children: (reveal: Record<number, number>) => React.ReactNode;
}) {
  // Smoothly animate each station's reveal value toward its boolean target each frame.
  const smoothed = useRef<Record<number, number>>({});
  useFrame(() => {
    const targets = revealRef.current ?? {};
    for (let i = 0; i < STATION_COUNT; i++) {
      const target = targets[i] ?? 0;
      const cur = smoothed.current[i] ?? 0;
      smoothed.current[i] = cur + (target - cur) * 0.08;
    }
  });
  return <>{children(smoothed.current)}</>;
}
