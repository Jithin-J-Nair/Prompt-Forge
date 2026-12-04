"use client";

/* eslint-disable react-hooks/immutability -- Three.js / R3F: shader uniforms and camera are mutated each frame by design. */
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createForgeShaderMaterial } from "./shader-material";

type ForgeSceneProps = {
  progress: number;
  reduced: boolean;
  pointer: { x: number; y: number };
};

export function ForgeScene({ progress, reduced, pointer }: ForgeSceneProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useMemo(() => createForgeShaderMaterial(), []);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;
    material.uniforms.uProgress.value = progress;
    material.uniforms.uPointer.value.set(pointer.x, pointer.y);
    material.uniforms.uReduced.value = reduced ? 1 : 0;

    const p = progress;
    const z = 2.35 - p * 0.55;
    const y = 0.05 + Math.sin(p * Math.PI) * 0.12;
    const x = Math.sin(p * Math.PI * 0.85) * 0.18;
    const cam = state.camera;
    cam.position.set(x, y, z);
    cam.lookAt(0, 0, 0);
    cam.rotation.z = (p - 0.5) * 0.04;

    if (mesh.current && !reduced) {
      mesh.current.rotation.z = Math.sin(t * 0.12) * 0.03;
    }
  });

  return (
    <mesh ref={mesh} scale={[3.6, 2.2, 1]} material={material}>
      <planeGeometry args={[1, 1, 1, 1]} />
    </mesh>
  );
}
