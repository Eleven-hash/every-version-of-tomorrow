import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

import type { ThemePalette } from '../profiles/types';

function EnvelopeMesh({
  isOpen,
  reducedMotion,
  theme,
}: {
  isOpen: boolean;
  reducedMotion: boolean;
  theme?: ThemePalette;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const flapRef = useRef<THREE.Group>(null);
  const letterRef = useRef<THREE.Mesh>(null);
  const sealRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.16 + Math.sin(t * 0.4) * 0.04,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.1,
        0.05
      );
    }

    if (flapRef.current) {
      const targetFlapRot = isOpen ? -Math.PI * 0.88 : 0.02;
      flapRef.current.rotation.x = THREE.MathUtils.lerp(
        flapRef.current.rotation.x,
        targetFlapRot,
        delta * 4.2
      );
    }

    if (letterRef.current) {
      const targetLetterY = isOpen ? 1.15 : 0.02;
      const targetLetterZ = isOpen ? 0.14 : 0.01;
      letterRef.current.position.y = THREE.MathUtils.lerp(
        letterRef.current.position.y,
        targetLetterY,
        delta * 3.2
      );
      letterRef.current.position.z = THREE.MathUtils.lerp(
        letterRef.current.position.z,
        targetLetterZ,
        delta * 3.2
      );
    }

    if (sealRef.current) {
      const targetScale = isOpen ? 0.001 : 1;
      sealRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sealRef.current.scale.x, targetScale, delta * 5)
      );
    }
  });

  const flapShape = new THREE.Shape();
  flapShape.moveTo(-1.85, 0);
  flapShape.lineTo(1.85, 0);
  flapShape.lineTo(0, -1.18);
  flapShape.closePath();

  return (
    <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={groupRef} position={[0, -0.2, 0]}>
        {/* Back wall */}
        <mesh position={[0, 0, -0.04]}>
          <boxGeometry args={[3.7, 2.35, 0.04]} />
          <meshStandardMaterial color={theme?.blackCherry || '#1A0A11'} roughness={0.75} metalness={0.14} />
        </mesh>

        {/* Inner lining */}
        <mesh position={[0, 0.02, -0.015]}>
          <planeGeometry args={[3.58, 2.25]} />
          <meshStandardMaterial color={theme?.wineBurgundy || '#641C35'} roughness={0.82} />
        </mesh>

        {/* Letter card */}
        <mesh ref={letterRef} position={[0, 0.02, 0.01]}>
          <boxGeometry args={[3.25, 2.05, 0.02]} />
          <meshStandardMaterial color={theme?.ivory || '#EAE0D8'} roughness={0.85} metalness={0.02} />
        </mesh>

        {/* Front pocket */}
        <mesh position={[0, -0.18, 0.05]}>
          <boxGeometry args={[3.7, 1.98, 0.03]} />
          <meshStandardMaterial color={theme?.darkWine || '#30101D'} roughness={0.68} metalness={0.18} />
        </mesh>

        {/* Trim line */}
        <mesh position={[0, 0.8, 0.068]}>
          <boxGeometry args={[3.66, 0.018, 0.005]} />
          <meshStandardMaterial color={theme?.champagne || '#D2B58C'} metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Hinged top flap */}
        <group ref={flapRef} position={[0, 1.16, 0.055]}>
          <mesh>
            <shapeGeometry args={[flapShape]} />
            <meshStandardMaterial
              color={theme?.deepBurgundy || '#4A1026'}
              roughness={0.65}
              metalness={0.2}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Wax seal */}
          <mesh ref={sealRef} position={[0, -1.08, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.035, 32]} />
            <meshStandardMaterial color={theme?.champagne || '#D2B58C'} metalness={0.82} roughness={0.24} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export function EnvelopeScene3D({
  isOpen,
  reducedMotion,
  theme,
}: {
  isOpen: boolean;
  reducedMotion: boolean;
  theme?: ThemePalette;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0.2, 5.2], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} color={theme?.ivory || '#EAE0D8'} />
      <spotLight position={[3, 4, 5]} intensity={35} angle={0.5} penumbra={0.8} color={theme?.champagne || '#D2B58C'} />
      <pointLight position={[-3, -2, 4]} intensity={20} color={theme?.wineBurgundy || '#641C35'} />
      <EnvelopeMesh isOpen={isOpen} reducedMotion={reducedMotion} theme={theme} />
    </Canvas>
  );
}
