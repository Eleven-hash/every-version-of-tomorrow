import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

import type { ThemePalette } from '../profiles/types';

function CosmicParticles({
  count = 380,
  theme,
}: {
  count?: number;
  theme?: ThemePalette;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const wine = new THREE.Color(theme?.wineBurgundy || '#641C35');
    const champagne = new THREE.Color(theme?.champagne || '#D2B58C');
    const rose = new THREE.Color(theme?.mutedRose || '#956071');

    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = i % 3 === 0 ? wine : i % 3 === 1 ? champagne : rose;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count, theme]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SculptureCenterpiece({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const baseX = isMobile ? 0 : -2.55;
  const baseY = isMobile ? 1.65 : 0.25;

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX + state.pointer.x * 0.18,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + state.pointer.y * 0.14,
        0.04
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.2;
      ring1Ref.current.rotation.y = t * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.16;
      ring2Ref.current.rotation.z = t * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -t * 0.1;
      ring3Ref.current.rotation.z = -t * 0.18;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef} position={[baseX, baseY, -1.4]} scale={isMobile ? 0.56 : 0.68}>
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshPhysicalMaterial
            color="#141418"
            emissive="#1E1E24"
            emissiveIntensity={0.35}
            roughness={0.18}
            metalness={0.45}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        <mesh scale={1.06}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial color="#E2E4E9" wireframe transparent opacity={0.14} />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.012, 16, 120]} />
          <meshStandardMaterial color="#E2E4E9" metalness={0.9} roughness={0.2} transparent opacity={0.45} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[2.05, 0.009, 16, 120]} />
          <meshStandardMaterial color="#8E929B" metalness={0.85} roughness={0.25} transparent opacity={0.35} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.4, -Math.PI / 3, 0.3]}>
          <torusGeometry args={[2.45, 0.008, 16, 120]} />
          <meshStandardMaterial color="#8E929B" metalness={0.75} roughness={0.3} transparent opacity={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.45 + Math.sin(t * 0.15) * 0.18,
      0.03
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.3 + Math.cos(t * 0.12) * 0.12,
      0.03
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function OpeningScene3D({
  isMobile,
  reducedMotion,
  theme,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  theme?: ThemePalette;
}) {
  const bgHex = theme?.nearBlack || '#090609';
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, 5, 16]} />
      <ambientLight intensity={0.42} color={theme?.mutedRose || '#956071'} />
      <pointLight position={[4, 3, 4]} intensity={24} color={theme?.champagne || '#D2B58C'} distance={14} decay={2} />
      <pointLight position={[-4, -2, 3]} intensity={22} color={theme?.wineBurgundy || '#641C35'} distance={13} decay={2} />
      <pointLight position={[0, 4, -3]} intensity={14} color={theme?.deepBurgundy || '#4A1026'} distance={14} decay={2} />

      <SculptureCenterpiece reducedMotion={reducedMotion} isMobile={isMobile} />
      <CosmicParticles count={isMobile ? 160 : 380} theme={theme} />
      <CameraRig reducedMotion={reducedMotion} />
    </Canvas>
  );
}
