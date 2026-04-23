import { Canvas } from "@react-three/fiber";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import { useSnapshot } from "valtio";

import state from "../store";
import Shirt from "./Shirt";
import Pants from "./Pants";
import Backdrop from "./Backdrop";

const CanvasModel = () => {
  const snap = useSnapshot(state);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 2.5], fov: 28 }}
      gl={{ preserveDrawingBuffer: true }}
      className="w-full max-w-full h-full transition-all ease-in"
    >
      <ambientLight intensity={0.45} />
      <Environment
        preset="city"
        background
        backgroundIntensity={1.8}
        backgroundBlurriness={0}
        environmentIntensity={1}
      />
      <Backdrop />
      <group position={[0, -0.08, 0]} scale={[1.15, 1, 1.15]}>
        <Center>
          <Shirt />
        </Center>
      </group>
      <Pants />
      {!snap.intro && (
        <OrbitControls
          makeDefault
          enableZoom
          enablePan={false}
          target={[0, -0.1, 0]}
          minDistance={1.5}
          maxDistance={5}
          minPolarAngle={Math.PI / 2.3}
          maxPolarAngle={Math.PI / 1.8}
          enableDamping
          dampingFactor={0.1}
        />
      )}
    </Canvas>
  );
};

export default CanvasModel;
