import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

const URL = "/models/planet.glb";

// Your Planet.glb, re-skinned in greyscale so it stays on-palette.
export function Planet({ scale = 1 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF(URL);

  const model = useMemo(() => {
    const copy = scene.clone(true);
    const mat = new THREE.MeshStandardMaterial({ color: "#ececec", roughness: 0.35, metalness: 0.6 });
    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) mesh.material = mat;
    });

    const bounds = new THREE.Box3().setFromObject(copy);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    copy.position.sub(center);

    const longestSide = Math.max(size.x, size.y, size.z);
    if (longestSide > 0) copy.scale.setScalar(3.2 / longestSide);

    return copy;
  }, [scene]);

  useEffect(() => {
    const g = group.current;
    if (!g) return;
    const tween = gsap.from(g.position, { x: 0.8, y: 1.2, duration: 2.5, ease: "circ.out" });
    return () => { tween.kill(); };
  }, []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={group} scale={scale}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(URL);
