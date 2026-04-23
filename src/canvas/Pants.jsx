import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useSnapshot } from "valtio";
import { useGLTF } from "@react-three/drei";

import state from "../store";
import { paintPatternOnCanvas } from "../config/designs";

useGLTF.preload("/pants.glb");

const TARGET_HEIGHT = 0.8; // pants should be roughly this tall in world units
const TOP_Y = -0.25; // where the top (waistband) of the pants should sit

const Pants = () => {
  const snap = useSnapshot(state);
  const { scene } = useGLTF("/pants.glb");

  const { canvas, texture, material } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.anisotropy = 8;
    const m = new THREE.MeshStandardMaterial({
      map: t,
      color: "#ffffff",
      roughness: 1,
      metalness: 0,
      side: THREE.FrontSide,
    });
    return { canvas: c, texture: t, material: m };
  }, []);

  const { cloned, scale, offsetY } = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((o) => {
      if (o.isMesh) {
        o.material = material;
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    // Auto-fit: measure native bbox, compute uniform scale and Y offset
    const bbox = new THREE.Box3().setFromObject(c);
    const size = new THREE.Vector3();
    bbox.getSize(size);
    const s = size.y > 0 ? TARGET_HEIGHT / size.y : 1;
    const off = TOP_Y - bbox.max.y * s;

    return { cloned: c, scale: s, offsetY: off };
  }, [scene, material]);

  useEffect(() => {
    paintPatternOnCanvas(canvas, snap.pants.patternId, {
      bg: snap.pants.bgColor,
      fg: snap.pants.fgColor,
      scale: snap.pants.patternScale,
    });
    texture.needsUpdate = true;
  }, [
    canvas,
    texture,
    snap.pants.patternId,
    snap.pants.patternScale,
    snap.pants.bgColor,
    snap.pants.fgColor,
  ]);

  return (
    <group position={[0, offsetY, 0]} scale={[scale * 1.25, scale, scale * 1.25]}>
      <primitive object={cloned} />
    </group>
  );
};

export default Pants;
