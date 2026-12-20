import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, VIDEO_HEIGHT, VIDEO_WIDTH } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_IN_OUT, EASE_OUT } from "../design/motion";

interface CameraRigProps {
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}

const CameraRig: React.FC<CameraRigProps> = ({ pos, lookAt, fov = 38 }) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

const BreadLoaf: React.FC<{ position: [number, number, number]; rotY?: number }> = ({
  position,
  rotY = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <mesh scale={[1.3, 0.58, 0.65]}>
      <dodecahedronGeometry args={[0.24, 0]} />
      <meshStandardMaterial color="#E2A452" roughness={0.78} flatShading />
    </mesh>
    <mesh position={[0, 0.11, 0]} scale={[1.05, 0.2, 0.45]}>
      <boxGeometry args={[0.32, 0.12, 0.24]} />
      <meshStandardMaterial color="#F2C882" roughness={0.8} flatShading />
    </mesh>
  </group>
);

const Croissant: React.FC<{ position: [number, number, number]; rotY?: number }> = ({
  position,
  rotY = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.14, 0.065, 5, 7, Math.PI * 1.15]} />
      <meshStandardMaterial color="#D88A3E" roughness={0.72} flatShading />
    </mesh>
  </group>
);

const BentoBox: React.FC<{ position: [number, number, number]; rotY?: number }> = ({
  position,
  rotY = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {/* Base cream box */}
    <mesh position={[0, 0.07, 0]}>
      <boxGeometry args={[0.42, 0.14, 0.34]} />
      <meshStandardMaterial color="#F5F2EB" roughness={0.65} flatShading />
    </mesh>
    {/* Orange band / lid rim */}
    <mesh position={[0, 0.15, 0]}>
      <boxGeometry args={[0.44, 0.035, 0.36]} />
      <meshStandardMaterial color="#FF9457" roughness={0.55} flatShading />
    </mesh>
    {/* Rice mound */}
    <mesh position={[-0.09, 0.17, 0]} scale={[1, 0.6, 1]}>
      <icosahedronGeometry args={[0.09, 0]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.9} flatShading />
    </mesh>
    {/* Chicken / lauk */}
    <mesh position={[0.09, 0.17, -0.04]} scale={[1.1, 0.65, 0.85]}>
      <dodecahedronGeometry args={[0.085, 0]} />
      <meshStandardMaterial color="#C96A2B" roughness={0.7} flatShading />
    </mesh>
    {/* Green veggie */}
    <mesh position={[0.09, 0.17, 0.08]}>
      <icosahedronGeometry args={[0.055, 0]} />
      <meshStandardMaterial color="#5FD08E" roughness={0.75} flatShading />
    </mesh>
  </group>
);

const CakeSlice: React.FC<{ position: [number, number, number]; accent?: string }> = ({
  position,
  accent = "#FF9457",
}) => (
  <group position={position}>
    <mesh position={[0, 0.11, 0]}>
      <cylinderGeometry args={[0.17, 0.18, 0.22, 6]} />
      <meshStandardMaterial color="#F5E9D6" roughness={0.7} flatShading />
    </mesh>
    <mesh position={[0, 0.22, 0]}>
      <cylinderGeometry args={[0.18, 0.18, 0.05, 6]} />
      <meshStandardMaterial color={accent} roughness={0.55} flatShading />
    </mesh>
    <mesh position={[0, 0.28, 0]}>
      <dodecahedronGeometry args={[0.055, 0]} />
      <meshStandardMaterial color="#E85A4F" roughness={0.5} flatShading />
    </mesh>
  </group>
);

const CoffeeCup: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.16, 0]}>
      <cylinderGeometry args={[0.11, 0.08, 0.32, 7]} />
      <meshStandardMaterial color="#5A3924" roughness={0.45} flatShading />
    </mesh>
    {/* Eco BiteSavr sleeve */}
    <mesh position={[0, 0.15, 0]}>
      <cylinderGeometry args={[0.104, 0.093, 0.11, 7]} />
      <meshStandardMaterial color="#5FD08E" roughness={0.65} flatShading />
    </mesh>
    {/* Lid */}
    <mesh position={[0, 0.33, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.035, 7]} />
      <meshStandardMaterial color="#F5F2EB" roughness={0.5} flatShading />
    </mesh>
    {/* Straw */}
    <mesh position={[0.02, 0.42, 0]} rotation={[0, 0, -0.15]}>
      <cylinderGeometry args={[0.014, 0.014, 0.18, 5]} />
      <meshStandardMaterial color="#FF9457" roughness={0.5} />
    </mesh>
  </group>
);

const TrashBag: React.FC<{
  position: [number, number, number];
  scale?: number;
  rotY?: number;
}> = ({ position, scale = 1, rotY = 0 }) => (
  <group position={position} scale={scale} rotation={[0, rotY, 0]}>
    {/* Plump low-poly glossy black bag */}
      <mesh position={[0, 0.34, 0]} scale={[1.05, 0.92, 0.98]}>
        <dodecahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#242F2B"
          roughness={0.28}
          metalness={0.22}
          flatShading
        />
      </mesh>
    {/* Tied neck */}
    <mesh position={[0, 0.72, 0]}>
      <cylinderGeometry args={[0.1, 0.15, 0.14, 6]} />
      <meshStandardMaterial color="#101715" roughness={0.4} metalness={0.15} flatShading />
    </mesh>
    {/* Tie ribbon (subtle red/orange tie so silhouette pops) */}
    <mesh position={[0, 0.72, 0]}>
      <torusGeometry args={[0.115, 0.022, 5, 8]} />
      <meshStandardMaterial color="#FF9457" roughness={0.5} />
    </mesh>
    {/* Knot ears */}
    <mesh position={[-0.08, 0.85, 0]} rotation={[0, 0, 0.45]}>
      <coneGeometry args={[0.1, 0.22, 5]} />
      <meshStandardMaterial color="#1B2622" roughness={0.35} flatShading />
    </mesh>
    <mesh position={[0.08, 0.85, 0]} rotation={[0, 0, -0.45]}>
      <coneGeometry args={[0.1, 0.22, 5]} />
      <meshStandardMaterial color="#1B2622" roughness={0.35} flatShading />
    </mesh>
  </group>
);

const WallClock3D: React.FC<{
  position: [number, number, number];
  hourAngle: number;
  minuteAngle: number;
  alertGlow: number;
}> = ({ position, hourAngle, minuteAngle, alertGlow }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.56, 0.56, 0.1, 16]} />
      <meshStandardMaterial
        color="#1A3528"
        emissive="#FF9457"
        emissiveIntensity={alertGlow * 0.45}
        roughness={0.5}
        flatShading
      />
    </mesh>
    <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.47, 0.47, 0.03, 16]} />
      <meshStandardMaterial color="#F5F2EB" roughness={0.7} />
    </mesh>
    {/* Hour hand */}
    <group position={[0, 0, 0.09]} rotation={[0, 0, -hourAngle]}>
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.045, 0.26, 0.02]} />
        <meshStandardMaterial color="#0B1A13" />
      </mesh>
    </group>
    {/* Minute hand */}
    <group position={[0, 0, 0.1]} rotation={[0, 0, -minuteAngle]}>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[0.032, 0.36, 0.02]} />
        <meshStandardMaterial color="#E65A38" />
      </mesh>
    </group>
    <mesh position={[0, 0, 0.11]}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshStandardMaterial color="#FF9457" />
    </mesh>
  </group>
);

interface FoodSpec {
  id: number;
  kind: "bread" | "croissant" | "bento" | "cake" | "coffee";
  shelfPos: [number, number, number];
  bagTarget: [number, number, number];
  dropDelay: number; // 0..1 within waste phase
}

const FOODS: FoodSpec[] = [
  // Top shelf: Roti & Croissant
  { id: 0, kind: "bread", shelfPos: [-1.15, 1.98, 0.1], bagTarget: [2.25, 0.52, 0.7], dropDelay: 0.0 },
  { id: 1, kind: "croissant", shelfPos: [-0.45, 1.98, 0.15], bagTarget: [2.3, 0.52, 0.7], dropDelay: 0.08 },
  { id: 2, kind: "bread", shelfPos: [0.3, 1.98, 0.05], bagTarget: [2.25, 0.52, 0.7], dropDelay: 0.16 },
  { id: 3, kind: "croissant", shelfPos: [1.05, 1.98, 0.12], bagTarget: [2.35, 0.52, 0.7], dropDelay: 0.24 },
  // Middle shelf: Nasi Kotak
  { id: 4, kind: "bento", shelfPos: [-1.1, 1.38, 0.18], bagTarget: [2.2, 0.52, 0.72], dropDelay: 0.32 },
  { id: 5, kind: "bento", shelfPos: [-0.35, 1.38, 0.2], bagTarget: [2.25, 0.52, 0.72], dropDelay: 0.4 },
  { id: 6, kind: "bento", shelfPos: [0.42, 1.38, 0.16], bagTarget: [2.3, 0.52, 0.72], dropDelay: 0.48 },
  { id: 7, kind: "bento", shelfPos: [1.12, 1.38, 0.18], bagTarget: [2.25, 0.52, 0.72], dropDelay: 0.56 },
  // Bottom shelf: Kue & Kopi
  { id: 8, kind: "cake", shelfPos: [-1.15, 0.82, 0.22], bagTarget: [2.25, 0.52, 0.72], dropDelay: 0.64 },
  { id: 9, kind: "coffee", shelfPos: [-0.52, 0.82, 0.24], bagTarget: [2.28, 0.52, 0.7], dropDelay: 0.72 },
  { id: 10, kind: "cake", shelfPos: [0.1, 0.82, 0.22], bagTarget: [2.22, 0.52, 0.72], dropDelay: 0.78 },
  { id: 11, kind: "coffee", shelfPos: [0.68, 0.82, 0.24], bagTarget: [2.32, 0.52, 0.72], dropDelay: 0.84 },
  { id: 12, kind: "coffee", shelfPos: [1.18, 0.82, 0.22], bagTarget: [2.25, 0.52, 0.72], dropDelay: 0.9 },
];

const EXTRA_BAGS: { pos: [number, number, number]; scale: number; rotY: number; enterT: number }[] = [
  { pos: [2.95, 0.0, 0.35], scale: 0.95, rotY: 0.9, enterT: 39.0 },
  { pos: [1.65, 0.0, 1.15], scale: 0.88, rotY: 2.1, enterT: 41.2 },
  { pos: [2.62, 0.0, 1.25], scale: 1.02, rotY: 1.5, enterT: 43.0 },
  { pos: [2.32, 0.62, 0.82], scale: 0.9, rotY: 0.4, enterT: 45.0 },
  { pos: [3.2, 0.0, 1.05], scale: 0.82, rotY: 2.8, enterT: 46.8 },
];

export const DisplayCase3DWorld: React.FC<{
  /** Local time in seconds */
  t: number;
  /** 'hook' plays dramatic 0..3.6s dimming preview; 'full' plays 65s story */
  mode: "hook" | "full";
}> = ({ t, mode }) => {
  // Light intensity: warm & bright -> flickers & dims at closing time
  const warmLight = useMemo(() => {
    if (mode === "hook") {
      // Dramatic warm -> dim across 3.6s hook
      const base = interpolate(t, [0.4, 2.8], [3.6, 0.45], { ...clamp, easing: EASE_IN_OUT });
      const flicker =
        t > 1.3 && t < 2.1 ? (Math.sin(t * 48) > 0.3 ? 1 : 0.35) : 1;
      return base * flicker;
    }
    // Full 65s story: bright 0..27s, dims 27..33s, very dim night 33..65s
    const base = interpolate(t, [26.5, 33.0], [3.8, 0.42], { ...clamp, easing: EASE_IN_OUT });
    const flicker =
      t > 28.0 && t < 31.2 ? (Math.sin(t * 42) > 0.25 ? 1 : 0.38) : 1;
    return base * flicker;
  }, [t, mode]);

  const nightLight = interpolate(warmLight, [0.42, 3.8], [1.45, 0.35], clamp);

  // Clock time advances from 18:00 -> 22:00
  const clockHours =
    mode === "hook"
      ? interpolate(t, [0, 3.2], [21.3, 22.0], clamp)
      : interpolate(t, [0, 31.0], [18.0, 22.0], clamp);
  const hourAngle = ((clockHours % 12) / 12) * Math.PI * 2;
  const minuteAngle = (clockHours % 1) * Math.PI * 2;
  const alertGlow =
    mode === "hook"
      ? interpolate(t, [1.0, 2.5], [0.2, 1], clamp)
      : interpolate(t, [25.0, 32.0], [0, 1], clamp);

  // Waste transfer phase (in full mode: 33.5s -> 46.5s)
  const wastePhase = mode === "full" ? interpolate(t, [33.5, 45.5], [0, 1], clamp) : 0;

  // Main trash bag appearance & swell
  const firstBagScale =
    mode === "hook"
      ? 0
      : interpolate(t, [32.2, 34.0], [0, 1.05], { ...clamp, easing: EASE_OUT }) *
        (1 + wastePhase * 0.18);

  // Camera choreography
  let camPos: [number, number, number];
  let camLook: [number, number, number];

  if (mode === "hook") {
    const angle = interpolate(t, [0, 3.6], [-0.32, 0.25], clamp);
    const dist = interpolate(t, [0, 3.6], [5.8, 4.9], { ...clamp, easing: EASE_OUT });
    camPos = [Math.sin(angle) * dist, 2.15, Math.cos(angle) * dist];
    camLook = [0, 1.35, 0];
  } else {
    // 65s cinematic camera keyframes
    const seg1 = interpolate(t, [0, 14], [0, 1], clamp);
    const seg2 = interpolate(t, [14, 26], [0, 1], clamp);
    const seg3 = interpolate(t, [26, 35], [0, 1], clamp);
    const seg4 = interpolate(t, [35, 50], [0, 1], clamp);
    const seg5 = interpolate(t, [50, 65], [0, 1], clamp);

    if (t < 14) {
      // Wide orbit around warm stocked etalase showing lamps & full showcase
      const a = interpolate(seg1, [0, 1], [-0.48, 0.32], clamp);
      camPos = [Math.sin(a) * 7.8, 2.45, Math.cos(a) * 7.8];
      camLook = [0, 1.5, 0];
    } else if (t < 26) {
      // Close-up shelf tour: Roti -> Nasi -> Kue & Kopi
      const x = interpolate(seg2, [0, 0.5, 1], [-1.2, 0.05, 1.15], {
        ...clamp,
        easing: EASE_IN_OUT,
      });
      const y = interpolate(seg2, [0, 0.5, 1], [2.25, 1.65, 1.15], {
        ...clamp,
        easing: EASE_IN_OUT,
      });
      camPos = [x * 0.85, y + 0.15, 4.35];
      camLook = [x * 0.65, y - 0.12, 0.15];
    } else if (t < 35) {
      // Pull back to clock + pendant lamps dimming
      camPos = [
        interpolate(seg3, [0, 1], [0.98, 0.5], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg3, [0, 1], [1.3, 2.55], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg3, [0, 1], [4.35, 7.8], { ...clamp, easing: EASE_IN_OUT }),
      ];
      camLook = [
        interpolate(seg3, [0, 1], [0.75, 0.5], clamp),
        interpolate(seg3, [0, 1], [1.03, 1.65], clamp),
        0,
      ];
    } else if (t < 50) {
      // Track food moving into black bags + full bag pile clearly framed
      camPos = [
        interpolate(seg4, [0, 0.5, 1], [0.5, 2.2, 3.8], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg4, [0, 0.5, 1], [2.55, 2.15, 2.4], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg4, [0, 0.5, 1], [7.8, 7.2, 7.8], { ...clamp, easing: EASE_IN_OUT }),
      ];
      camLook = [
        interpolate(seg4, [0, 0.4, 1], [0.5, 1.35, 1.85], clamp),
        interpolate(seg4, [0, 1], [1.65, 0.95], clamp),
        0.55,
      ];
    } else {
      // Pull back & reveal dark Pekanbaru skyline gap toward kos lights
      camPos = [
        interpolate(seg5, [0, 1], [3.8, 1.4], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg5, [0, 1], [2.4, 3.7], { ...clamp, easing: EASE_IN_OUT }),
        interpolate(seg5, [0, 1], [7.8, 10.6], { ...clamp, easing: EASE_IN_OUT }),
      ];
      camLook = [
        interpolate(seg5, [0, 1], [1.85, 0.4], clamp),
        interpolate(seg5, [0, 1], [0.95, 1.5], clamp),
        0,
      ];
    }
  }

  return (
    <>
      <color attach="background" args={["#08140F"]} />
      <fog attach="fog" args={["#08140F", 9, 22]} />
      <CameraRig pos={camPos} lookAt={camLook} fov={40} />

      {/* Lighting */}
      <ambientLight intensity={0.38} color="#9AC9B0" />
      <directionalLight
        position={[-4, 8, 5]}
        intensity={nightLight}
        color="#78B89A"
      />
      <pointLight
        position={[-1.0, 3.45, 0.6]}
        intensity={warmLight * 4.5}
        distance={9}
        color="#FFAE6B"
      />
      <pointLight
        position={[1.0, 3.45, 0.6]}
        intensity={warmLight * 4.5}
        distance={9}
        color="#FF9C54"
      />
      {/* Crisp rim light on trash bags so silhouette & folds read clearly */}
      <pointLight
        position={[3.4, 2.5, 3.2]}
        intensity={mode === "full" && t > 32 ? 6.0 : 0.6}
        distance={10}
        color="#78E0A5"
      />
      <pointLight
        position={[1.4, 1.8, 2.8]}
        intensity={mode === "full" && t > 32 ? 3.2 : 0.3}
        distance={8}
        color="#FF9457"
      />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#0D2018" roughness={0.85} />
      </mesh>

      {/* Subtle floor tile grid lines */}
      <gridHelper args={[18, 18, "#1A3528", "#132920"]} position={[0, 0.01, 0]} />

      {/* Back cafe wall */}
      <mesh position={[0, 2.6, -1.6]}>
        <boxGeometry args={[9.5, 5.4, 0.25]} />
        <meshStandardMaterial color="#10241B" roughness={0.9} />
      </mesh>

      {/* Warm wood paneling strip */}
      <mesh position={[0, 0.9, -1.45]}>
        <boxGeometry args={[9.4, 1.8, 0.08]} />
        <meshStandardMaterial color="#193326" roughness={0.8} />
      </mesh>

      {/* Wall Clock */}
      <WallClock3D
        position={[-2.1, 3.45, -1.42]}
        hourAngle={hourAngle}
        minuteAngle={minuteAngle}
        alertGlow={alertGlow}
      />

      {/* Cafe glowing neon bar sign */}
      <group position={[1.4, 3.55, -1.42]}>
        <mesh>
          <boxGeometry args={[2.1, 0.48, 0.08]} />
          <meshStandardMaterial color="#0A1812" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[1.85, 0.12, 0.03]} />
          <meshStandardMaterial
            color={alertGlow > 0.6 ? "#EF6461" : "#FF9457"}
            emissive={alertGlow > 0.6 ? "#EF6461" : "#FF9457"}
            emissiveIntensity={0.4 + warmLight * 0.35}
          />
        </mesh>
      </group>

      {/* Three Pendant Lamps */}
      {[-1.1, 0, 1.1].map((lx, idx) => (
        <group key={idx} position={[lx, 3.65, 0.1]}>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 1.4, 6]} />
            <meshStandardMaterial color="#233F32" />
          </mesh>
          <mesh>
            <coneGeometry args={[0.3, 0.24, 8]} />
            <meshStandardMaterial color="#1A3528" roughness={0.5} flatShading />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial
              color="#FFF0D4"
              emissive="#FF9F5A"
              emissiveIntensity={warmLight * 0.95}
            />
          </mesh>
        </group>
      ))}

      {/* Display Counter Base */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[3.3, 0.76, 1.35]} />
          <meshStandardMaterial color="#152E23" roughness={0.72} flatShading />
        </mesh>
        {/* Orange accent trim */}
        <mesh position={[0, 0.74, 0.68]}>
          <boxGeometry args={[3.32, 0.055, 0.04]} />
          <meshStandardMaterial color="#FF9457" roughness={0.5} />
        </mesh>

        {/* Glass Display Case Frame Posts */}
        {[
          [-1.58, 1.56, 0.58],
          [1.58, 1.56, 0.58],
          [-1.58, 1.56, -0.58],
          [1.58, 1.56, -0.58],
        ].map((p, idx) => (
          <mesh key={idx} position={p as [number, number, number]}>
            <boxGeometry args={[0.07, 1.6, 0.07]} />
            <meshStandardMaterial color="#2A4A3A" metalness={0.4} roughness={0.4} />
          </mesh>
        ))}

        {/* Top glass cap */}
        <mesh position={[0, 2.36, 0]}>
          <boxGeometry args={[3.24, 0.05, 1.24]} />
          <meshStandardMaterial color="#2A4A3A" metalness={0.35} roughness={0.4} />
        </mesh>

        {/* Glass Shelves */}
        {[0.8, 1.36, 1.94].map((sy, idx) => (
          <mesh key={idx} position={[0, sy, 0]}>
            <boxGeometry args={[3.08, 0.035, 1.05]} />
            <meshStandardMaterial
              color="#B8E0CC"
              transparent
              opacity={0.32}
              roughness={0.15}
            />
          </mesh>
        ))}

        {/* Front Glass Pane */}
        <mesh position={[0, 1.56, 0.6]}>
          <boxGeometry args={[3.1, 1.54, 0.025]} />
          <meshStandardMaterial
            color="#D9F2E5"
            transparent
            opacity={0.14}
            roughness={0.1}
          />
        </mesh>

        {/* Side Glass Panes */}
        <mesh position={[-1.58, 1.56, 0]}>
          <boxGeometry args={[0.025, 1.54, 1.12]} />
          <meshStandardMaterial color="#D9F2E5" transparent opacity={0.15} />
        </mesh>
        <mesh position={[1.58, 1.56, 0]}>
          <boxGeometry args={[0.025, 1.54, 1.12]} />
          <meshStandardMaterial color="#D9F2E5" transparent opacity={0.15} />
        </mesh>
      </group>

      {/* Food Items — arc into black trash bag during wastePhase */}
      {FOODS.map((food) => {
        const localProgress = interpolate(
          wastePhase,
          [food.dropDelay, Math.min(1, food.dropDelay + 0.16)],
          [0, 1],
          { ...clamp, easing: EASE_IN_OUT },
        );
        if (localProgress >= 0.99) return null;

        const x = food.shelfPos[0] + (food.bagTarget[0] - food.shelfPos[0]) * localProgress;
        const yArc = Math.sin(localProgress * Math.PI) * 1.15;
        const y =
          food.shelfPos[1] + (food.bagTarget[1] - food.shelfPos[1]) * localProgress + yArc;
        const z = food.shelfPos[2] + (food.bagTarget[2] - food.shelfPos[2]) * localProgress;
        const spin = localProgress * Math.PI * 1.6;
        const itemScale = interpolate(localProgress, [0.75, 1], [1, 0.15], clamp);

        return (
          <group
            key={food.id}
            position={[x, y, z]}
            rotation={[spin * 0.6, spin, 0]}
            scale={itemScale}
          >
            {food.kind === "bread" && <BreadLoaf position={[0, 0, 0]} rotY={0.2} />}
            {food.kind === "croissant" && <Croissant position={[0, 0, 0]} rotY={0.5} />}
            {food.kind === "bento" && <BentoBox position={[0, 0, 0]} />}
            {food.kind === "cake" && <CakeSlice position={[0, 0, 0]} />}
            {food.kind === "coffee" && <CoffeeCup position={[0, 0, 0]} />}
          </group>
        );
      })}

      {/* Primary Black Trash Bag */}
      {firstBagScale > 0.01 && (
        <TrashBag position={[2.25, 0, 0.72]} scale={firstBagScale} rotY={0.3} />
      )}

      {/* Piling Extra Black Trash Bags */}
      {mode === "full" &&
        EXTRA_BAGS.map((bag, idx) => {
          const dropT = interpolate(t, [bag.enterT, bag.enterT + 0.8], [0, 1], {
            ...clamp,
            easing: EASE_OUT,
          });
          if (dropT <= 0.001) return null;
          const dropY = interpolate(dropT, [0, 1], [bag.pos[1] + 2.8, bag.pos[1]], clamp);
          // subtle squash & bounce on land
          const bounceY =
            dropT > 0.75
              ? Math.sin(((dropT - 0.75) / 0.25) * Math.PI) * 0.08
              : 0;
          return (
            <TrashBag
              key={idx}
              position={[bag.pos[0], dropY + bounceY, bag.pos[2]]}
              scale={bag.scale * Math.min(1, dropT * 1.4)}
              rotY={bag.rotY}
            />
          );
        })}

      {/* Distant warm city/kos silhouettes in background (visible during pull-back t > 48s) */}
      {mode === "full" && t > 46 && (
        <group position={[5.6, 0, -4.2]}>
          <mesh position={[0, 1.8, 0]}>
            <boxGeometry args={[2.2, 3.6, 1.8]} />
            <meshStandardMaterial color="#0F231A" roughness={0.9} flatShading />
          </mesh>
          {/* Warm student kos window */}
          <mesh position={[-0.45, 2.3, 0.92]}>
            <boxGeometry args={[0.45, 0.55, 0.04]} />
            <meshStandardMaterial
              color="#FFE2B8"
              emissive="#FF9457"
              emissiveIntensity={1.4}
            />
          </mesh>
          <mesh position={[0.45, 1.3, 0.92]}>
            <boxGeometry args={[0.45, 0.55, 0.04]} />
            <meshStandardMaterial
              color="#C4F5D8"
              emissive="#5FD08E"
              emissiveIntensity={1.0}
            />
          </mesh>
        </group>
      )}
    </>
  );
};

export const CaseStudy3DScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Dynamic minimalist time & location HUD
  const hudTime =
    t < 14
      ? "18:30 WIB"
      : t < 26
        ? "21:15 WIB"
        : t < 34
          ? "22:00 WIB • JAM TUTUP"
          : "22:15 WIB • TERBUANG";
  const isDanger = t >= 28;
  const hudOpacity = interpolate(t, [0.4, 1.2, 63.8, 65.0], [0, 1, 1, 0], clamp);

  // Brief floating Vox-style editorial tag synchronized to voice beats
  const badgeText =
    t >= 15.5 && t <= 25.5
      ? "Roti • Nasi Hangat • Kue • Kopi"
      : t >= 33.5 && t <= 48.0
        ? "Layak konsumsi → Kantong hitam"
        : t >= 51.0 && t <= 63.5
          ? "Kota yang sama • Jam yang sama"
          : null;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <ThreeCanvas width={VIDEO_WIDTH} height={VIDEO_HEIGHT}>
        <DisplayCase3DWorld t={t} mode="full" />
      </ThreeCanvas>

      {/* Top gradient scrim for crisp readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(180deg, rgba(7,18,13,0.85) 0%, rgba(7,18,13,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Minimal top status pill */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: hudOpacity,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(18, 38, 29, 0.88)",
            border: `1.5px solid ${isDanger ? COLORS.danger : COLORS.border}`,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: isDanger ? COLORS.danger : COLORS.orange,
              boxShadow: `0 0 12px ${isDanger ? COLORS.danger : COLORS.orange}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.cream,
              letterSpacing: "0.04em",
            }}
          >
            PEKANBARU • {hudTime}
          </span>
        </div>

        {badgeText && (
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 16,
              backgroundColor: "rgba(11, 26, 19, 0.82)",
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 24,
                fontWeight: 600,
                color: isDanger ? COLORS.orange : COLORS.eco,
              }}
            >
              {badgeText}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
