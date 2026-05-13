"use client";

import { Environment, Float, MeshReflectorMaterial, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max <= 0 ? 0 : window.scrollY / max;
}

function DustField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * 22;
      array[i * 3 + 1] = (Math.random() - 0.5) * 13;
      array[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return array;
  }, []);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#d4af37" transparent opacity={0.36} depthWrite={false} />
    </points>
  );
}

function CricketBat() {
  const group = useRef<THREE.Group>(null);
  const blade = useRef<THREE.Mesh>(null);
  const face = useRef<THREE.Mesh>(null);
  const handle = useRef<THREE.Mesh>(null);
  const cap = useRef<THREE.Mesh>(null);
  const spine = useRef<THREE.Mesh>(null);
  const badge = useRef<THREE.Mesh>(null);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9b77a", roughness: 0.48, metalness: 0.06 }), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f2d696", roughness: 0.35, metalness: 0.1 }), []);
  const black = useMemo(() => new THREE.MeshStandardMaterial({ color: "#090909", roughness: 0.22, metalness: 0.42 }), []);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d4af37", emissive: "#5c4510", emissiveIntensity: 0.28, roughness: 0.25, metalness: 0.72 }), []);

  useFrame(({ mouse }, delta) => {
    const exploded = THREE.MathUtils.smoothstep(scrollProgress(), 0.34, 0.58);
    if (!group.current) return;
    group.current.rotation.y += delta * 0.16;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.y * 0.12, 0.04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -mouse.x * 0.08, 0.04);
    if (blade.current) blade.current.position.y = -0.72 - exploded * 0.18;
    if (face.current) {
      face.current.position.y = -0.75 - exploded * 0.42;
      face.current.position.z = 0.125;
    }
    if (handle.current) handle.current.position.y = 1.28 + exploded * 0.55;
    if (cap.current) cap.current.position.y = 2.04 + exploded * 0.86;
    if (spine.current) spine.current.position.z = 0.155 + exploded * 0.36;
    if (badge.current) spine.current && (badge.current.position.z = 0.192 + exploded * 0.68);
  });

  return (
    <group ref={group} rotation={[0.14, -0.35, -0.08]} scale={1.15}>
      <mesh ref={blade} position={[0, -0.72, 0]} material={wood} castShadow receiveShadow>
        <boxGeometry args={[1.16, 3.3, 0.19, 7, 20, 2]} />
      </mesh>
      <mesh ref={face} position={[0, -0.75, 0.125]} material={edge} castShadow>
        <boxGeometry args={[1.32, 2.82, 0.055, 3, 12, 1]} />
      </mesh>
      <mesh ref={handle} position={[0, 1.28, 0]} material={black} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.95, 32]} />
      </mesh>
      <mesh ref={cap} position={[0, 2.04, 0]} material={gold} castShadow>
        <torusGeometry args={[0.16, 0.026, 12, 42]} />
      </mesh>
      <mesh ref={spine} position={[0, -0.7, 0.155]} material={black} castShadow>
        <boxGeometry args={[0.46, 1.68, 0.032]} />
      </mesh>
      <mesh ref={badge} position={[0, -0.69, 0.192]} material={gold} castShadow>
        <boxGeometry args={[0.36, 0.9, 0.02]} />
      </mesh>
    </group>
  );
}

function StadiumTunnel() {
  return (
    <group position={[0, -0.35, -3.2]}>
      {Array.from({ length: 9 }).map((_, index) => (
        <mesh key={index} position={[0, 0, -index * 1.4]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8 + index * 0.04, 0.012, 8, 96]} />
          <meshBasicMaterial color={index % 2 ? "#d4af37" : "#f5f5f5"} transparent opacity={0.13 - index * 0.01} />
        </mesh>
      ))}
    </group>
  );
}

function ResonanceWave() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ring.current) return;
    const visible = THREE.MathUtils.smoothstep(scrollProgress(), 0.58, 0.72);
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.4) * 0.04;
    ring.current.scale.setScalar((1.4 + visible * 4.2) * pulse);
    const material = ring.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.35 * visible;
  });
  return (
    <mesh ref={ring} position={[0, -0.72, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.42, 0.01, 12, 128]} />
      <meshBasicMaterial color="#d4af37" transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function SceneRig() {
  const camera = useRef<THREE.PerspectiveCamera>(null);
  useFrame(() => {
    const progress = scrollProgress();
    if (camera.current) {
      camera.current.position.x = THREE.MathUtils.lerp(camera.current.position.x, Math.sin(progress * Math.PI * 2) * 1.65, 0.035);
      camera.current.position.y = THREE.MathUtils.lerp(camera.current.position.y, 0.75 - progress * 0.9, 0.035);
      camera.current.position.z = THREE.MathUtils.lerp(camera.current.position.z, 6 - progress * 1.9, 0.035);
      camera.current.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <PerspectiveCamera ref={camera} makeDefault position={[0, 0.75, 6]} fov={38} />
      <fog attach="fog" args={["#0b0b0b", 4.2, 11]} />
      <color attach="background" args={["#0b0b0b"]} />
      <ambientLight intensity={0.18} />
      <spotLight position={[-4, 5, 3]} angle={0.34} penumbra={1} intensity={7} color="#f5f5f5" castShadow />
      <pointLight position={[3.5, -0.2, 2]} intensity={3.2} color="#d4af37" />
      <StadiumTunnel />
      <Float speed={0.9} rotationIntensity={0.12} floatIntensity={0.25}>
        <CricketBat />
        <ResonanceWave />
      </Float>
      <mesh position={[0, -2.55, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <MeshReflectorMaterial blur={[600, 120]} resolution={512} mixBlur={1} mixStrength={15} roughness={0.82} depthScale={0.85} color="#050505" metalness={0.32} />
      </mesh>
      <DustField />
      <Environment preset="night" />
    </>
  );
}

export function Rzn8Scene() {
  return (
    <div className="fixed inset-0 z-0 h-screen w-screen">
      <Canvas shadows dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <SceneRig />
        </Suspense>
      </Canvas>
    </div>
  );
}
