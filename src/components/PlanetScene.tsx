import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { Planet } from "./Planet";

export default function PlanetScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 9], fov: 35 }}
      style={{ pointerEvents: "none" }} // never block touch scrolling
    >
      <ambientLight intensity={0.4} />
      <Suspense fallback={null}>
        <Float speed={1.2} floatIntensity={0.6}>
          <Planet scale={0.95} />
        </Float>
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 4, 1]}>
            <Lightformer form="circle" intensity={2} position={[0, 5, -9]} scale={10} />
            <Lightformer form="circle" intensity={2} position={[0, 3, 1]} scale={10} />
            <Lightformer form="circle" intensity={2} position={[10, 1, 0]} scale={10} />
          </group>
        </Environment>
      </Suspense>
    </Canvas>
  );
}
