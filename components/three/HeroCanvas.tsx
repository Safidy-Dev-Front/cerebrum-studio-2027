"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

// Scène de démarrage : une forme qui suit légèrement la souris.
// À remplacer par la vraie scène du hero.
function Blob() {
  const mesh = useRef<Mesh>(null);

  useFrame(({ pointer }, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.2;
    mesh.current.rotation.x += (pointer.y * 0.4 - mesh.current.rotation.x) * 0.05;
    mesh.current.position.x += (pointer.x * 0.5 - mesh.current.position.x) * 0.05;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.6}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial color="#7c6cff" roughness={0.2} metalness={0.4} distort={0.35} speed={1.5} />
      </mesh>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -2, -3]} intensity={2} color="#4cc9f0" />
      <Blob />
    </Canvas>
  );
}
