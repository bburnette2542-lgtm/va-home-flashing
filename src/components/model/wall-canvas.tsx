import { useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Awb, BrickWork, Cladding, Flashings, Framing, Girts, LabelSettingsCtx, Polyiso, WindowUnit } from "./parts";
import { D, type LayerId } from "./dims";
import type { Cladding as CladdingType } from "@/lib/details-data";

export type CameraPreset = "field" | "overall" | "sill" | "jamb" | "head";

const Y0 = -D.wallBot;

const PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  field: { pos: [52, Y0 + 26, 18], target: [5, Y0 + 26, 0] },
  overall: { pos: [52, Y0 + 32, 68], target: [8, Y0 + 22, 2] },
  sill: { pos: [22, Y0 + 4, 24], target: [10, Y0 + 0, 2] },
  jamb: { pos: [24, Y0 + 26, 5], target: [8, Y0 + 24, -18] },
  head: { pos: [24, Y0 + 56, 28], target: [9, Y0 + 52, 2] },
};

export type LayerMap = Record<LayerId, boolean>;

type OrbitApi = {
  target: { set: (x: number, y: number, z: number) => void; x: number; y: number; z: number };
  update: () => void;
  minDistance: number;
  maxDistance: number;
};

function Rig({ preset, zoomSignal }: { preset: CameraPreset; zoomSignal: number }) {
  const controls = useRef<OrbitApi | null>(null);
  const { camera, size } = useThree();
  const lastZoom = useRef(0);

  useEffect(() => {
    const p = PRESETS[preset];
    const tall = size.height > size.width * 1.05;
    if (preset === "field" && tall) {
      camera.position.set(58, p.target[1] + 2, 4);
    } else {
      const s = tall ? 1.25 : 1;
      camera.position.set(p.pos[0] * s, p.pos[1] + (tall ? 4 : 0), p.pos[2] * s);
    }
    camera.lookAt(p.target[0], p.target[1], p.target[2]);
    if (controls.current) {
      controls.current.target.set(...p.target);
      controls.current.update();
    }
  }, [preset, camera, size.height, size.width]);

  useEffect(() => {
    if (zoomSignal === 0 || zoomSignal === lastZoom.current) return;
    const dir = Math.sign(zoomSignal - lastZoom.current);
    lastZoom.current = zoomSignal;
    const t = controls.current?.target;
    if (!t) return;
    const dx = camera.position.x - t.x;
    const dy = camera.position.y - t.y;
    const dz = camera.position.z - t.z;
    const dist = Math.hypot(dx, dy, dz) || 1;
    const next = Math.min(420, Math.max(3, dist * (dir < 0 ? 0.62 : 1.55)));
    const k = next / dist;
    camera.position.set(t.x + dx * k, t.y + dy * k, t.z + dz * k);
    controls.current?.update();
  }, [zoomSignal, camera]);

  return (
    <OrbitControls
      ref={controls as never}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={3}
      maxDistance={420}
      minPolarAngle={0.08}
      maxPolarAngle={Math.PI * 0.72}
      zoomSpeed={1.35}
      target={PRESETS.overall.target}
    />
  );
}

function Scene({
  cladding,
  layers,
  explode,
  cut,
  labels,
  labelSize,
  sillGap,
}: {
  cladding: CladdingType;
  layers: LayerMap;
  explode: number;
  cut: number;
  labels: boolean;
  labelSize: number;
  sillGap: number;
}) {
  const cutZ = -D.wallHalf + cut * (D.wallHalf + 8);
  const e = explode;

  return (
    <LabelSettingsCtx.Provider value={{ on: labels, size: labelSize }}>
      <color attach="background" args={["#cfc6b4"]} />
      <hemisphereLight args={["#f4eee2", "#8a8070", 0.85]} />
      <directionalLight
        position={[40, 70, 30]}
        intensity={1.35}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={10}
        shadow-camera-far={220}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-40}
      />
      <directionalLight position={[-20, 20, -30]} intensity={0.35} />

      <group position={[0, Y0, 0]}>
        <group position={[-e * 0.4, 0, 0]}>
          <Framing show={layers} />
        </group>
        <group position={[e * 1.6, 0, 0]}>
          <Awb show={layers} labels={labels} />
        </group>
        <group position={[e * 3.2, 0, 0]}>
          <WindowUnit show={layers} labels={labels} />
        </group>
        <group position={[e * 5.2, 0, 0]}>
          <Flashings show={layers} labels={labels} sillGap={sillGap} />
        </group>
        <group position={[e * 7.2, 0, 0]}>
          <Polyiso show={layers} cutZ={cutZ} />
        </group>
        <group position={[e * 9.4, 0, 0]}>
          <Girts show={layers} cutZ={cutZ} cladding={cladding} />
          <Cladding show={layers} cutZ={cutZ} cladding={cladding} />
        </group>
        <group position={[e * 8.2, 0, 0]}>
          <BrickWork show={layers} cutZ={cutZ} sillGap={sillGap} />
        </group>
      </group>

      <ContactShadows position={[0, -0.02, 0]} opacity={0.3} scale={180} blur={2.6} far={50} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow>
        <planeGeometry args={[240, 240]} />
        <meshStandardMaterial color="#d4ccbc" />
      </mesh>
    </LabelSettingsCtx.Provider>
  );
}

export function WallCanvas({
  cladding,
  layers,
  explode,
  cut,
  labels,
  labelSize,
  preset,
  sillGap,
  zoomSignal,
}: {
  cladding: CladdingType;
  layers: LayerMap;
  explode: number;
  cut: number;
  labels: boolean;
  labelSize: number;
  preset: CameraPreset;
  sillGap: number;
  zoomSignal: number;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: PRESETS.overall.pos, fov: 38, near: 0.2, far: 900 }}
      gl={{ antialias: true, alpha: false }}
      style={{ touchAction: "none" }}
    >
      <Rig preset={preset} zoomSignal={zoomSignal} />
      <Scene
        cladding={cladding}
        layers={layers}
        explode={explode}
        cut={cut}
        labels={labels}
        labelSize={labelSize}
        sillGap={sillGap}
      />
    </Canvas>
  );
}
