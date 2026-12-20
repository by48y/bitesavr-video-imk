import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, VIDEO_HEIGHT, VIDEO_WIDTH } from "../design/tokens";
import { FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_IN_OUT, EASE_OUT } from "../design/motion";

const CameraRig: React.FC<{
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}> = ({ pos, lookAt, fov = 38 }) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

/** Stylized low-poly Outlet Owner (Pemilik Outlet) */
const OutletOwner3D: React.FC<{
  t: number;
  hope: number; // 0 = worried, 1 = hopeful when BiteSavr bridge lights up
}> = ({ t, hope }) => {
  const sigh = Math.sin(t * 2.4) * 0.04 * (1 - hope);
  const headTurn = (1 - hope) * Math.sin(t * 1.6) * 0.22 + hope * 0.38;
  const headPitch = (1 - hope) * 0.14 - hope * 0.06;
  const browTilt = (1 - hope) * 0.25 - hope * 0.1;

  return (
    <group position={[-1.95, 0, 0]} rotation={[0, 0.42, 0]}>
      {/* Torso (cream shirt + clean dark forest apron) */}
      <mesh position={[0, 1.05 + sigh, 0]}>
        <cylinderGeometry args={[0.33, 0.4, 0.85, 8]} />
        <meshStandardMaterial color="#F5F2EB" roughness={0.75} flatShading />
      </mesh>
      {/* Apron front clearly protruding outside shirt */}
      <mesh position={[0, 0.96 + sigh, 0.27]}>
        <boxGeometry args={[0.48, 0.72, 0.26]} />
        <meshStandardMaterial color="#1A3528" roughness={0.68} flatShading />
      </mesh>
      {/* Orange apron pocket */}
      <mesh position={[0, 0.86 + sigh, 0.41]}>
        <boxGeometry args={[0.26, 0.14, 0.04]} />
        <meshStandardMaterial color="#FF9457" roughness={0.55} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.16, 0.35, 0]}>
        <cylinderGeometry args={[0.12, 0.11, 0.7, 7]} />
        <meshStandardMaterial color="#12261D" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0.16, 0.35, 0]}>
        <cylinderGeometry args={[0.12, 0.11, 0.7, 7]} />
        <meshStandardMaterial color="#12261D" roughness={0.8} flatShading />
      </mesh>

      {/* Arms (drooping slightly on counter, lifting slightly with hope) */}
      <group position={[-0.44, 1.32 + sigh, 0.05]} rotation={[0.45 - hope * 0.3, 0, 0.18]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.095, 0.36, 4, 7]} />
          <meshStandardMaterial color="#F5F2EB" roughness={0.7} flatShading />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.09, 7, 7]} />
          <meshStandardMaterial color="#E7B894" roughness={0.7} flatShading />
        </mesh>
      </group>
      <group position={[0.44, 1.32 + sigh, 0.05]} rotation={[0.45 - hope * 0.35, 0, -0.18]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.095, 0.36, 4, 7]} />
          <meshStandardMaterial color="#F5F2EB" roughness={0.7} flatShading />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.09, 7, 7]} />
          <meshStandardMaterial color="#E7B894" roughness={0.7} flatShading />
        </mesh>
      </group>

      {/* Head */}
      <group position={[0, 1.76 + sigh, 0]} rotation={[headPitch, headTurn, 0]}>
        <mesh>
          <dodecahedronGeometry args={[0.34, 1]} />
          <meshStandardMaterial color="#E7B894" roughness={0.68} flatShading />
        </mesh>
        {/* Chef/barista cap */}
        <mesh position={[0, 0.27, -0.02]}>
          <cylinderGeometry args={[0.32, 0.28, 0.18, 9]} />
          <meshStandardMaterial color="#F5F2EB" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, 0.4, -0.02]}>
          <dodecahedronGeometry args={[0.29, 0]} />
          <meshStandardMaterial color="#F5F2EB" roughness={0.8} flatShading />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.11, 0.03, 0.3]}>
          <sphereGeometry args={[0.042, 7, 7]} />
          <meshStandardMaterial color="#0B1A13" />
        </mesh>
        <mesh position={[0.11, 0.03, 0.3]}>
          <sphereGeometry args={[0.042, 7, 7]} />
          <meshStandardMaterial color="#0B1A13" />
        </mesh>
        {/* Expressive eyebrows */}
        <mesh position={[-0.11, 0.12, 0.3]} rotation={[0, 0, browTilt]}>
          <boxGeometry args={[0.12, 0.028, 0.03]} />
          <meshStandardMaterial color="#2C241E" />
        </mesh>
        <mesh position={[0.11, 0.12, 0.3]} rotation={[0, 0, -browTilt]}>
          <boxGeometry args={[0.12, 0.028, 0.03]} />
          <meshStandardMaterial color="#2C241E" />
        </mesh>
        {/* Mouth (worried flat -> slight smile) */}
        <mesh position={[0, -0.11, 0.31]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.12, 0.026, 0.02]} />
          <meshStandardMaterial color="#7C3F2C" />
        </mesh>
      </group>

      {/* Mini stocked counter right in front of owner */}
      <group position={[0, 0, 0.92]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.65, 0.9, 0.62]} />
          <meshStandardMaterial color="#152E23" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[1.7, 0.05, 0.68]} />
          <meshStandardMaterial color="#2A4A3A" roughness={0.5} />
        </mesh>
        {/* Unsold food boxes stacked */}
        {[-0.48, 0, 0.48].map((bx, i) => (
          <group key={i} position={[bx, 1.03, 0]}>
            <mesh>
              <boxGeometry args={[0.36, 0.16, 0.3]} />
              <meshStandardMaterial color="#F5F2EB" roughness={0.7} flatShading />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <boxGeometry args={[0.38, 0.03, 0.32]} />
              <meshStandardMaterial color="#FF9457" roughness={0.55} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Fast-spinning 3D wall clock behind owner */}
      <group position={[-0.65, 2.55, -0.65]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 0.1, 16]} />
          <meshStandardMaterial
            color="#2A4A3A"
            emissive="#EF6461"
            emissiveIntensity={0.45 * (1 - hope)}
            flatShading
          />
        </mesh>
        <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.02, 16]} />
          <meshStandardMaterial color="#F5F2EB" />
        </mesh>
        {/* Fast spinning minute hand */}
        <group position={[0, 0, 0.09]} rotation={[0, 0, -t * 5.2]}>
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[0.032, 0.28, 0.02]} />
            <meshStandardMaterial color="#EF6461" />
          </mesh>
        </group>
        <group position={[0, 0, 0.085]} rotation={[0, 0, -t * 0.45]}>
          <mesh position={[0, 0.09, 0]}>
            <boxGeometry args={[0.04, 0.18, 0.02]} />
            <meshStandardMaterial color="#0B1A13" />
          </mesh>
        </group>
      </group>

      {/* Floating 3D Loss Bars (red downward steps) */}
      <group position={[0.72, 2.38, -0.45]} scale={1 - hope * 0.85}>
        {[
          { x: -0.26, h: 0.52 },
          { x: 0, h: 0.34 },
          { x: 0.26, h: 0.18 },
        ].map((bar, idx) => (
          <mesh key={idx} position={[bar.x, bar.h / 2 - 0.1, 0]}>
            <boxGeometry args={[0.18, bar.h, 0.14]} />
            <meshStandardMaterial
              color="#EF6461"
              emissive="#EF6461"
              emissiveIntensity={0.45}
              flatShading
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/** Stylized low-poly Student (Mahasiswa Kos) with thin wallet */
const Student3D: React.FC<{
  t: number;
  hope: number;
}> = ({ t, hope }) => {
  const sway = Math.sin(t * 2.0) * 0.03;
  const headLook = (1 - hope) * Math.sin(t * 1.4) * 0.32 - hope * 0.38;
  const walletOpen = 0.55 + Math.sin(t * 3.0) * 0.12;

  return (
    <group position={[1.95, 0, 0]} rotation={[0, -0.42, 0]}>
      {/* Hoodie torso */}
      <mesh position={[0, 1.04 + sway, 0]}>
        <cylinderGeometry args={[0.32, 0.38, 0.84, 8]} />
        <meshStandardMaterial color="#214232" roughness={0.72} flatShading />
      </mesh>
      {/* Clean continuous orange hoodie chest band */}
      <mesh position={[0, 1.12 + sway, 0]}>
        <cylinderGeometry args={[0.355, 0.365, 0.16, 8]} />
        <meshStandardMaterial color="#FF9457" roughness={0.55} flatShading />
      </mesh>
      {/* Backpack */}
      <mesh position={[0, 1.12 + sway, -0.34]}>
        <boxGeometry args={[0.5, 0.62, 0.26]} />
        <meshStandardMaterial color="#2A4A3A" roughness={0.75} flatShading />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, 0.35, 0]}>
        <cylinderGeometry args={[0.11, 0.1, 0.7, 7]} />
        <meshStandardMaterial color="#102119" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0.15, 0.35, 0]}>
        <cylinderGeometry args={[0.11, 0.1, 0.7, 7]} />
        <meshStandardMaterial color="#102119" roughness={0.85} flatShading />
      </mesh>

      {/* Arms holding open thin wallet in front */}
      <group position={[-0.38, 1.24 + sway, 0.08]} rotation={[0.95, 0.25, 0.15]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.085, 0.34, 4, 7]} />
          <meshStandardMaterial color="#1A3528" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.082, 7, 7]} />
          <meshStandardMaterial color="#E7B894" roughness={0.7} flatShading />
        </mesh>
      </group>
      <group position={[0.38, 1.24 + sway, 0.08]} rotation={[0.95, -0.25, -0.15]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.085, 0.34, 4, 7]} />
          <meshStandardMaterial color="#1A3528" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.082, 7, 7]} />
          <meshStandardMaterial color="#E7B894" roughness={0.7} flatShading />
        </mesh>
      </group>

      {/* Thin 3D Open Wallet */}
      <group position={[0, 1.02 + sway, 0.56]} rotation={[0.35, 0, 0]}>
        {/* Left flap */}
        <group rotation={[0, walletOpen, 0]}>
          <mesh position={[-0.14, 0, 0]}>
            <boxGeometry args={[0.28, 0.2, 0.025]} />
            <meshStandardMaterial color="#784B2E" roughness={0.75} flatShading />
          </mesh>
        </group>
        {/* Right flap */}
        <group rotation={[0, -walletOpen, 0]}>
          <mesh position={[0.14, 0, 0]}>
            <boxGeometry args={[0.28, 0.2, 0.025]} />
            <meshStandardMaterial color="#8B5A38" roughness={0.75} flatShading />
          </mesh>
        </group>
        {/* Single tiny coin */}
        <mesh position={[0, 0.02, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.015, 10]} />
          <meshStandardMaterial
            color="#F2C94C"
            emissive="#F2C94C"
            emissiveIntensity={0.35}
            metalness={0.5}
          />
        </mesh>
      </group>

      {/* Head */}
      <group position={[0, 1.72 + sway, 0]} rotation={[0.15 * (1 - hope), headLook, 0]}>
        <mesh>
          <dodecahedronGeometry args={[0.32, 1]} />
          <meshStandardMaterial color="#E7B894" roughness={0.68} flatShading />
        </mesh>
        {/* Hair cap */}
        <mesh position={[0, 0.15, -0.05]} scale={[1.06, 0.72, 1.06]}>
          <dodecahedronGeometry args={[0.32, 1]} />
          <meshStandardMaterial color="#171E1B" roughness={0.85} flatShading />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.1, 0.02, 0.29]}>
          <sphereGeometry args={[0.04, 7, 7]} />
          <meshStandardMaterial color="#0B1A13" />
        </mesh>
        <mesh position={[0.1, 0.02, 0.29]}>
          <sphereGeometry args={[0.04, 7, 7]} />
          <meshStandardMaterial color="#0B1A13" />
        </mesh>
        {/* Mouth */}
        <mesh position={[0, -0.1, 0.295]}>
          <boxGeometry args={[0.1, 0.024, 0.02]} />
          <meshStandardMaterial color="#7C3F2C" />
        </mesh>
      </group>

      {/* Cool night streetlamp beside student */}
      <group position={[1.1, 0, -0.6]}>
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.045, 0.06, 3.6, 6]} />
          <meshStandardMaterial color="#233F32" />
        </mesh>
        <mesh position={[-0.3, 3.55, 0]}>
          <boxGeometry args={[0.68, 0.08, 0.16]} />
          <meshStandardMaterial color="#2A4A3A" />
        </mesh>
        <mesh position={[-0.5, 3.45, 0]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial
            color="#F5F2EB"
            emissive="#FF9457"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>
    </group>
  );
};

/** Glowing BiteSavr Bridge igniting between the two personas */
const BiteSavrBridge3D: React.FC<{ progress: number; t: number }> = ({ progress, t }) => {
  if (progress <= 0.001) return null;

  const orbScale = interpolate(progress, [0.15, 0.85], [0.01, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Glowing bridge deck */}
      <mesh position={[0, 0.14, 0.2]} scale={[progress, 1, 1]}>
        <boxGeometry args={[3.4, 0.14, 0.72]} />
        <meshStandardMaterial
          color="#5FD08E"
          emissive="#5FD08E"
          emissiveIntensity={1.15}
          roughness={0.3}
        />
      </mesh>
      {/* Orange energy arch */}
      <mesh position={[0, 0.55, 0.2]} scale={[progress, progress, 1]}>
        <torusGeometry args={[1.75, 0.055, 8, 28, Math.PI]} />
        <meshStandardMaterial
          color="#FF9457"
          emissive="#FF9457"
          emissiveIntensity={1.45}
        />
      </mesh>
      {/* Center BiteSavr floating emblem (coplanar disc + outer glowing ring) */}
      <group
        position={[0, 2.0 + Math.sin(t * 3.5) * 0.08, 0.2]}
        scale={orbScale}
        rotation={[0, t * 1.4, 0]}
      >
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.12, 20]} />
          <meshStandardMaterial
            color="#5FD08E"
            emissive="#5FD08E"
            emissiveIntensity={0.85}
            roughness={0.3}
            flatShading
          />
        </mesh>
        <mesh>
          <torusGeometry args={[0.58, 0.045, 10, 28]} />
          <meshStandardMaterial
            color="#FF9457"
            emissive="#FF9457"
            emissiveIntensity={1.3}
          />
        </mesh>
      </group>
      <pointLight
        position={[0, 2.0, 1.0]}
        intensity={progress * 7.5}
        distance={10}
        color="#5FD08E"
      />
    </group>
  );
};

export const Problem3DScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0..20.0s (video 80s..100s)

  // BiteSavr bridge ignites at t=17.0s -> 19.6s
  const bridgeProgress = interpolate(t, [17.0, 19.5], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  // Camera choreography:
  // 0..8.8s: Focus Side 1 (Outlet Owner)
  // 8.8..15.2s: Pan/dolly across gap to Side 2 (Student)
  // 15.2..20.0s: Pull back wide showing BOTH + BiteSavr light bridge
  let camPos: [number, number, number];
  let camLook: [number, number, number];

  if (t < 8.8) {
    const p = interpolate(t, [0, 8.8], [0, 1], clamp);
    const orbit = interpolate(p, [0, 1], [-0.24, 0.2], clamp);
    camPos = [-1.95 + Math.sin(orbit) * 5.0, 2.05, Math.cos(orbit) * 5.0 + 0.5];
    camLook = [-1.95, 1.5, 0.1];
  } else if (t < 15.2) {
    const p = interpolate(t, [8.8, 11.2], [0, 1], { ...clamp, easing: EASE_IN_OUT });
    const drift = interpolate(t, [11.2, 15.2], [0, 0.3], clamp);
    camPos = [
      interpolate(p, [0, 1], [-1.0, 1.95 + drift], clamp),
      interpolate(p, [0, 1], [2.05, 1.9], clamp),
      interpolate(p, [0, 1], [5.4, 4.9], clamp),
    ];
    camLook = [
      interpolate(p, [0, 1], [-1.95, 1.95], clamp),
      interpolate(p, [0, 1], [1.5, 1.4], clamp),
      0.15,
    ];
  } else {
    const p = interpolate(t, [15.2, 18.0], [0, 1], { ...clamp, easing: EASE_IN_OUT });
    camPos = [
      interpolate(p, [0, 1], [2.25, 0], clamp),
      interpolate(p, [0, 1], [1.9, 2.55], clamp),
      interpolate(p, [0, 1], [4.9, 11.8], clamp),
    ];
    camLook = [
      interpolate(p, [0, 1], [1.95, 0], clamp),
      interpolate(p, [0, 1], [1.4, 1.35], clamp),
      0.1,
    ];
  }

  const label =
    t < 8.8
      ? { title: "SISI 1 • PEMILIK OUTLET", sub: "Stok menumpuk & rugi biaya bahan", accent: COLORS.danger }
      : t < 15.2
        ? { title: "SISI 2 • MAHASISWA KOS", sub: "Cari makan malam enak tapi hemat", accent: COLORS.orange }
        : bridgeProgress > 0.2
          ? { title: "BITESAVR SEBAGAI JEMBATAN", sub: "Mempertemukan keduanya cepat & transparan", accent: COLORS.eco }
          : { title: "DUA SISI TAK BERTEMU", sub: "Makanan ada, yang butuh juga ada", accent: COLORS.secondary };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <ThreeCanvas width={VIDEO_WIDTH} height={VIDEO_HEIGHT}>
        <color attach="background" args={["#08140F"]} />
        <fog attach="fog" args={["#08140F", 10, 24]} />
        <CameraRig pos={camPos} lookAt={camLook} fov={46} />

        <ambientLight intensity={0.55} color="#B8E0CC" />
        <directionalLight position={[0, 8, 6]} intensity={1.3} color="#EFF9F3" />
        <pointLight position={[-2.4, 3.4, 2.4]} intensity={4.0} distance={9} color="#FF9457" />
        <pointLight position={[2.4, 3.2, 2.8]} intensity={4.5} distance={9} color="#FFD2A6" />

        {/* Two separated island platforms */}
        <mesh position={[-1.95, -0.1, 0]}>
          <boxGeometry args={[2.45, 0.22, 2.8]} />
          <meshStandardMaterial color="#162E23" roughness={0.78} flatShading />
        </mesh>
        <mesh position={[1.95, -0.1, 0]}>
          <boxGeometry args={[2.45, 0.22, 2.8]} />
          <meshStandardMaterial color="#162E23" roughness={0.78} flatShading />
        </mesh>

        {/* Dark chasm floor below */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]}>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial color="#060F0B" roughness={0.95} />
        </mesh>

        <OutletOwner3D t={t} hope={bridgeProgress} />
        <Student3D t={t} hope={bridgeProgress} />
        <BiteSavrBridge3D progress={bridgeProgress} t={t} />
      </ThreeCanvas>

      {/* Top gradient + persona label */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(180deg, rgba(7,18,13,0.88) 0%, rgba(7,18,13,0) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 112,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(18, 38, 29, 0.9)",
            border: `1.5px solid ${label.accent}`,
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: label.accent,
              boxShadow: `0 0 12px ${label.accent}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 23,
              fontWeight: 800,
              color: COLORS.cream,
              letterSpacing: "0.04em",
            }}
          >
            {label.title}
          </span>
        </div>
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.cream,
            textAlign: "center",
            textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          }}
        >
          {label.sub}
        </span>
      </div>
    </AbsoluteFill>
  );
};
