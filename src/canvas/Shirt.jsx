import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useSnapshot } from "valtio";
import { Decal, useGLTF } from "@react-three/drei";

import state from "../store";
import { paintPatternOnCanvas } from "../config/designs";

const Shirt = () => {
  const snap = useSnapshot(state);
  const { nodes, materials } = useGLTF("/shirt_baked.glb");

  const { canvas, texture } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { canvas: c, texture: t };
  }, []);

  useEffect(() => {
    paintPatternOnCanvas(canvas, snap.shirt.patternId, {
      bg: snap.shirt.bgColor,
      fg: snap.shirt.fgColor,
      scale: snap.shirt.patternScale,
    });
    texture.needsUpdate = true;
  }, [
    canvas,
    texture,
    snap.shirt.patternId,
    snap.shirt.patternScale,
    snap.shirt.bgColor,
    snap.shirt.fgColor,
  ]);

  return (
    <mesh
      castShadow
      geometry={nodes.T_Shirt_male.geometry}
      material={materials.lambert1}
      material-roughness={1}
      material-color="#ffffff"
      dispose={null}
    >
      <Decal
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        scale={1}
        map={texture}
      />
    </mesh>
  );
};

export default Shirt;
