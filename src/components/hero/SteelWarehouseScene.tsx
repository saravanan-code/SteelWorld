import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, Html } from '@react-three/drei';
import * as THREE from 'three';

interface SteelElementProps {
  position: [number, number, number];
  rotation: [number, number, number];
  label: string;
  spec: string;
  onSelectProduct?: (label: string) => void;
}

/**
 * Procedural metallic I-Beam / H-Beam mesh with realistic flanges and web.
 */
const SteelIBeam: React.FC<SteelElementProps & { scale?: number }> = ({
  position,
  rotation,
  label,
  spec,
  scale = 1,
  onSelectProduct,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.z += delta * 0.05;
    }
  });

  const materialProps = {
    color: hovered ? '#e2e8f0' : '#94a3b8',
    metalness: 0.92,
    roughness: hovered ? 0.16 : 0.24,
    emissive: hovered ? '#f97316' : '#000000',
    emissiveIntensity: hovered ? 0.22 : 0,
  };

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group
        ref={groupRef}
        position={position}
        rotation={rotation}
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProduct?.(label);
        }}
      >
        {/* Top Flange */}
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.09, 0.46]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        {/* Bottom Flange */}
        <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.09, 0.46]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        {/* Central Web */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.6, 0.08]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>

        {hovered && (
          <Html center distanceFactor={8} position={[0, 0.72, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-forge-500/60 bg-charcoal-950/90 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md">
              <div className="font-display font-bold tracking-wide text-white">{label}</div>
              <div className="font-mono text-[10px] text-forge-400">{spec}</div>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
};

/**
 * Hollow industrial steel pipe using LatheGeometry for authentic wall thickness.
 */
const SteelPipe: React.FC<SteelElementProps & { galvanized?: boolean }> = ({
  position,
  rotation,
  label,
  spec,
  galvanized = false,
  onSelectProduct,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const pipeGeometry = useMemo(() => {
    const outerR = 0.22;
    const innerR = 0.175;
    const halfLen = 1.25;
    const pts = [
      new THREE.Vector2(innerR, -halfLen),
      new THREE.Vector2(outerR, -halfLen),
      new THREE.Vector2(outerR, halfLen),
      new THREE.Vector2(innerR, halfLen),
      new THREE.Vector2(innerR, -halfLen),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.12;
      meshRef.current.rotation.z -= delta * 0.08;
    }
  });

  return (
    <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        geometry={pipeGeometry}
        position={position}
        rotation={rotation}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProduct?.(label);
        }}
      >
        <meshStandardMaterial
          color={galvanized ? '#cbd5e1' : '#64748b'}
          metalness={galvanized ? 0.94 : 0.88}
          roughness={hovered ? 0.14 : galvanized ? 0.2 : 0.32}
          emissive={hovered ? '#f97316' : '#000000'}
          emissiveIntensity={hovered ? 0.22 : 0}
        />
        {hovered && (
          <Html center distanceFactor={8} position={[0, 0.55, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-forge-500/60 bg-charcoal-950/90 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md">
              <div className="font-display font-bold tracking-wide text-white">{label}</div>
              <div className="font-mono text-[10px] text-forge-400">{spec}</div>
            </div>
          </Html>
        )}
      </mesh>
    </Float>
  );
};

/**
 * Bundled TMT / Steel Rods with ribbed rings.
 */
const SteelRodCluster: React.FC<SteelElementProps> = ({
  position,
  rotation,
  label,
  spec,
  onSelectProduct,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.14;
    }
  });

  const offsets: [number, number][] = [
    [0, 0],
    [0.14, 0],
    [-0.14, 0],
    [0.07, 0.12],
    [-0.07, 0.12],
    [0.07, -0.12],
    [-0.07, -0.12],
  ];

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
      <group
        ref={groupRef}
        position={position}
        rotation={rotation}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelectProduct?.(label);
        }}
      >
        {offsets.map(([ox, oy], idx) => (
          <mesh key={idx} position={[ox, oy, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.052, 0.052, 2.3, 16]} />
            <meshStandardMaterial
              color={hovered ? '#e2e8f0' : '#788496'}
              metalness={0.9}
              roughness={hovered ? 0.18 : 0.28}
              emissive={hovered ? '#f97316' : '#000000'}
              emissiveIntensity={hovered ? 0.2 : 0}
            />
          </mesh>
        ))}

        {hovered && (
          <Html center distanceFactor={8} position={[0, 0.5, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-md border border-forge-500/60 bg-charcoal-950/90 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md">
              <div className="font-display font-bold tracking-wide text-white">{label}</div>
              <div className="font-mono text-[10px] text-forge-400">{spec}</div>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
};

/**
 * Architectural steel warehouse bay: columns, overhead trusses, gantry crane, and metallic floor.
 */
const WarehouseArchitecture: React.FC = () => {
  const bayZPositions = [-14, -9, -4, 1];

  return (
    <group>
      {/* Brushed dark steel floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, -5]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#0b0e12" metalness={0.85} roughness={0.32} />
      </mesh>

      {/* Subtle architectural floor grid */}
      <gridHelper args={[44, 44, '#334155', '#181e27']} position={[0, -2.49, -5]} />

      {/* Portal frame columns & roof trusses */}
      {bayZPositions.map((z, i) => (
        <group key={i} position={[0, 0, z]}>
          {/* Left column */}
          <mesh position={[-7.5, 1.5, 0]}>
            <boxGeometry args={[0.35, 8, 0.35]} />
            <meshStandardMaterial color="#1e2530" metalness={0.85} roughness={0.35} />
          </mesh>
          {/* Right column */}
          <mesh position={[7.5, 1.5, 0]}>
            <boxGeometry args={[0.35, 8, 0.35]} />
            <meshStandardMaterial color="#1e2530" metalness={0.85} roughness={0.35} />
          </mesh>
          {/* Overhead roof truss beam */}
          <mesh position={[0, 5.4, 0]}>
            <boxGeometry args={[15.4, 0.32, 0.3]} />
            <meshStandardMaterial color="#232b37" metalness={0.85} roughness={0.35} />
          </mesh>
          {/* Industrial ceiling light strip */}
          <mesh position={[0, 5.2, 0]}>
            <boxGeometry args={[5.5, 0.05, 0.14]} />
            <meshStandardMaterial
              color="#e2e8f0"
              emissive="#cbd5e1"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      ))}

      {/* Overhead gantry crane bridge with safety orange accent */}
      <group position={[0, 3.85, -6.5]}>
        <mesh>
          <boxGeometry args={[14.8, 0.42, 0.45]} />
          <meshStandardMaterial color="#f97316" metalness={0.65} roughness={0.35} />
        </mesh>
        {/* Crane hoist trolley */}
        <mesh position={[2.2, -0.35, 0]}>
          <boxGeometry args={[1.1, 0.4, 0.65]} />
          <meshStandardMaterial color="#1e2530" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Subtle floating industrial ember / spark particles.
 */
const IndustrialParticles: React.FC<{ count?: number }> = ({ count = 90 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = Math.random() * 7 - 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + delta * 0.22;
      if (y > 5) y = -2;
      const x = pos.getX(i) + Math.sin(t * 0.6 + i) * 0.002;
      pos.setXY(i, x, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#fb923c"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Smooth mouse-reactive camera rig with gentle ambient drift.
 */
const CameraRig: React.FC = () => {
  const { camera, pointer } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    targetPos.set(
      pointer.x * 0.85 + Math.sin(t * 0.25) * 0.25,
      0.35 + pointer.y * 0.45 + Math.cos(t * 0.2) * 0.12,
      6.4
    );
    camera.position.lerp(targetPos, 0.04);
    camera.lookAt(0.5, 0.1, -3);
  });

  return null;
};

interface SteelWarehouseSceneProps {
  onSelectProduct?: (label: string) => void;
}

export const SteelWarehouseScene: React.FC<SteelWarehouseSceneProps> = ({
  onSelectProduct,
}) => {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.35, 6.4], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      className="h-full w-full"
    >
      <color attach="background" args={['#090b0e']} />
      <fog attach="fog" args={['#090b0e', 8, 24]} />

      {/* Industrial Lighting */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 5]} intensity={1.8} color="#e2e8f0" />
      <pointLight position={[-4, 1.5, 2]} intensity={2.2} color="#f97316" distance={14} />
      <pointLight position={[4.5, -0.5, -1]} intensity={1.4} color="#38bdf8" distance={12} />

      {/* Procedural Metallic Environment Reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#e2e8f0"
            scale={[10, 2, 1]}
            position={[0, 5, -4]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#f97316"
            scale={[6, 1.5, 1]}
            position={[-6, 1, 2]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#94a3b8"
            scale={[8, 2, 1]}
            position={[6, 2, 1]}
          />
        </group>
      </Environment>

      <WarehouseArchitecture />
      <IndustrialParticles count={90} />

      {/* Floating Interactive Steel Assets (positioned toward right/center-right for hero text balance) */}
      <SteelIBeam
        position={[2.35, 0.55, 0.2]}
        rotation={[0.35, -0.45, 0.18]}
        scale={1.08}
        label="Steel Beams"
        spec="ISMB / HEB • E250 – E350"
        onSelectProduct={onSelectProduct}
      />
      <SteelPipe
        position={[4.05, -0.75, 0.8]}
        rotation={[0.8, 0.4, 0.9]}
        galvanized
        label="GI Pipes"
        spec="IS 1239 • Hot-Dip Galvanized"
        onSelectProduct={onSelectProduct}
      />
      <SteelRodCluster
        position={[0.85, -1.05, 1.25]}
        rotation={[0.25, 0.6, -0.22]}
        label="TMT Reinforcement Bars"
        spec="Fe 500D / Fe 550D • 8–40 mm"
        onSelectProduct={onSelectProduct}
      />
      <SteelPipe
        position={[-1.4, 1.75, -2.2]}
        rotation={[0.4, -0.7, 1.1]}
        label="MS Pipes"
        spec="ERW & Seamless • YST 240/310"
        onSelectProduct={onSelectProduct}
      />
      <SteelIBeam
        position={[4.4, 2.0, -3.2]}
        rotation={[-0.25, 0.8, -0.15]}
        scale={0.85}
        label="MS Channels"
        spec="ISMC 75 – 400 • Structural"
        onSelectProduct={onSelectProduct}
      />

      <CameraRig />
    </Canvas>
  );
};
