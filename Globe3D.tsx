"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function pinPosition(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z] as [number, number, number];
}

const PINS = [
  { name: "UK", lat: 51.5, lon: -0.1 },
  { name: "USA", lat: 38.9, lon: -77 },
  { name: "Canada", lat: 45.4, lon: -75.7 },
  { name: "Australia", lat: -33.9, lon: 151.2 },
  { name: "New Zealand", lat: -41.3, lon: 174.8 },
  { name: "Schengen", lat: 48.8, lon: 2.3 },
];

function Pin({ lat, lon }: { lat: number; lon: number }) {
  const pos = pinPosition(lat, lon, 1.52);
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 3 + lat) * 0.25;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh position={pos} ref={ref}>
      <sphereGeometry args={[0.035, 12, 12]} />
      <meshStandardMaterial color="#dba934" emissive="#dba934" emissiveIntensity={1.4} />
    </mesh>
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#142348"
          emissive="#0d1a38"
          metalness={0.4}
          roughness={0.55}
          wireframe={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.502, 32, 32]} />
        <meshBasicMaterial color="#dba934" wireframe transparent opacity={0.08} />
      </mesh>
      {PINS.map((p) => (
        <Pin key={p.name} lat={p.lat} lon={p.lon} />
      ))}
    </group>
  );
}

export default function Globe3D() {
  return (
    <div className="h-[320px] w-full sm:h-[420px] lg:h-[520px]">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 2, 4]} intensity={1.4} color="#f8ecc8" />
        <pointLight position={[-3, -2, -3]} intensity={0.4} color="#34c9a3" />
        <Suspense fallback={null}>
          <Globe />
        </Suspense>
      </Canvas>
    </div>
  );
}
