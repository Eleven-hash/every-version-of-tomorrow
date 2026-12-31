import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ChapterKey, ThemePalette } from '../profiles/types';

interface WalkthroughScene3DProps {
  activeChapterKey: ChapterKey;
  scrollProgress: number; // 0..1
  theme: ThemePalette;
  isMobile: boolean;
  reducedMotion: boolean;
}

const CHAPTER_ACCENTS: Record<ChapterKey, string> = {
  opening: '#E2E4E9',
  story: '#D8DCE6',
  littleThings: '#D2B58C',
  filmsAndSeries: '#B8C0D0',
  bleach: '#EAECEF',
  goaMemory: '#D6C3A5',
  gallery: '#E2E4E9',
  interests: '#D2B58C',
  futurePlans: '#C8CBD2',
  memoriesBoard: '#D2B58C',
  finalLetter: '#E2E4E9',
  futureHopes: '#D8E2EC',
  closingWish: '#F5F5F7',
};

function AmbientStarfield({
  count,
  reducedMotion,
  theme,
}: {
  count: number;
  reducedMotion: boolean;
  theme: ThemePalette;
}) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(theme.champagne || '#E2E4E9');
    const c2 = new THREE.Color(theme.mutedRose || '#8E929B');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -Math.random() * 26 + 4;

      const c = i % 2 === 0 ? c1 : c2;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count, theme.champagne, theme.mutedRose]);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.z += delta * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function ChapterSpatialCues({
  activeChapterKey,
  scrollProgress,
  isMobile,
  reducedMotion,
}: {
  activeChapterKey: ChapterKey;
  scrollProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const ringLeftRef = useRef<THREE.Mesh>(null);
  const ringRightRef = useRef<THREE.Mesh>(null);
  const bleachArcRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const targetZ = 4.5 - scrollProgress * 18;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06);

    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        state.pointer.x * 0.3 + Math.sin(t * 0.18) * 0.12,
        0.03
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        state.pointer.y * 0.2 + Math.cos(t * 0.15) * 0.08,
        0.03
      );

      if (ringLeftRef.current && ringRightRef.current) {
        ringLeftRef.current.rotation.y += delta * 0.18;
        ringRightRef.current.rotation.y -= delta * 0.16;
      }
      if (bleachArcRef.current) {
        bleachArcRef.current.rotation.z += delta * 0.22;
      }
    }
  });

  const xOffset = isMobile ? 0 : -2.6;
  const xRight = isMobile ? 0 : 2.7;
  const accent = CHAPTER_ACCENTS[activeChapterKey] || '#E2E4E9';

  return (
    <group ref={rigRef}>
      {/* Zone 1: Friendship — Twin interlocking silver rings */}
      <group position={[xOffset, 0.3, 1.5]}>
        <mesh ref={ringLeftRef} rotation={[0.4, 0.2, 0]}>
          <torusGeometry args={[1.05, 0.012, 12, 72]} />
          <meshBasicMaterial color={accent} transparent opacity={0.22} />
        </mesh>
        <mesh ref={ringRightRef} position={[0.45, -0.15, -0.3]} rotation={[-0.3, 0.5, 0.2]}>
          <torusGeometry args={[0.95, 0.01, 12, 72]} />
          <meshBasicMaterial color="#8E929B" transparent opacity={0.2} />
        </mesh>
      </group>

      {/* Zone 2: Films & Series — Subtle perspective aperture frames */}
      <group position={[xRight, 0.2, -3.5]} rotation={[0, -0.25, 0]}>
        <mesh>
          <planeGeometry args={[2.2, 1.35]} />
          <meshBasicMaterial color={accent} wireframe transparent opacity={0.1} />
        </mesh>
        <mesh position={[0.25, -0.18, -0.4]}>
          <planeGeometry args={[1.8, 1.1]} />
          <meshBasicMaterial color="#8E929B" wireframe transparent opacity={0.08} />
        </mesh>
      </group>

      {/* Zone 3: Bleach — Crescent silver blade-like arc */}
      <group position={[xOffset, -0.1, -6.8]}>
        <mesh ref={bleachArcRef} rotation={[0.2, 0.3, 0.8]}>
          <torusGeometry args={[1.4, 0.014, 12, 80, Math.PI * 1.15]} />
          <meshBasicMaterial color="#F5F5F7" transparent opacity={0.24} />
        </mesh>
      </group>

      {/* Zone 4: Goa — Night bridge / archway curve */}
      <group position={[xRight, -0.4, -10.2]}>
        <mesh rotation={[0, -0.2, 0]}>
          <torusGeometry args={[1.6, 0.016, 12, 64, Math.PI]} />
          <meshBasicMaterial color="#D6C3A5" transparent opacity={0.2} />
        </mesh>
      </group>

      {/* Zone 5: Gallery & Letter — Quiet floating frame */}
      <group position={[xOffset, 0.2, -13.5]} rotation={[0.1, 0.2, 0]}>
        <mesh>
          <boxGeometry args={[1.3, 1.75, 0.02]} />
          <meshBasicMaterial color="#E2E4E9" wireframe transparent opacity={0.1} />
        </mesh>
      </group>

      {/* Zone 6: Future Hopes & Year Turning — Luminous horizon ring */}
      <group position={[0, -0.2, -17.5]}>
        <mesh rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[2.5, 0.012, 12, 96]} />
          <meshBasicMaterial color="#F5F5F7" transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  );
}

export function WalkthroughScene3D({
  activeChapterKey,
  scrollProgress,
  theme,
  isMobile,
  reducedMotion,
}: WalkthroughScene3DProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.15] : [1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 4.5], fov: 46 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={[theme.nearBlack || '#050506', 3, 14]} />
      <ambientLight intensity={0.35} />
      <AmbientStarfield
        count={isMobile ? 140 : 320}
        reducedMotion={reducedMotion}
        theme={theme}
      />
      <ChapterSpatialCues
        activeChapterKey={activeChapterKey}
        scrollProgress={scrollProgress}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

