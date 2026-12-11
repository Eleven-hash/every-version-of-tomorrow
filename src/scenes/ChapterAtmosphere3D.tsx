import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type AtmosphereVariant = 'automotive' | 'cinema' | 'gaming' | 'drinks' | 'future';

interface AtmosphereConfig {
  fog: string;
  primaryColor: string;
  secondaryColor: string;
  mode: 'embers' | 'petals' | 'rain' | 'amber' | 'trails';
}

const CONFIGS: Record<AtmosphereVariant, AtmosphereConfig> = {
  automotive: {
    fog: '#090609',
    primaryColor: '#641C35',
    secondaryColor: '#D2B58C',
    mode: 'embers',
  },
  cinema: {
    fog: '#090609',
    primaryColor: '#956071',
    secondaryColor: '#D2B58C',
    mode: 'petals',
  },
  gaming: {
    fog: '#090609',
    primaryColor: '#956071',
    secondaryColor: '#EAE0D8',
    mode: 'rain',
  },
  drinks: {
    fog: '#090609',
    primaryColor: '#D2B58C',
    secondaryColor: '#641C35',
    mode: 'amber',
  },
  future: {
    fog: '#090609',
    primaryColor: '#641C35',
    secondaryColor: '#D2B58C',
    mode: 'trails',
  },
};

function AtmosphericField({
  variant,
  count,
  reducedMotion,
  accentOverride,
}: {
  variant: AtmosphereVariant;
  count: number;
  reducedMotion: boolean;
  accentOverride?: string;
}) {
  const cfg = CONFIGS[variant];
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(accentOverride || cfg.primaryColor);
    const c2 = new THREE.Color(cfg.secondaryColor);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const c = i % 2 === 0 ? c1 : c2;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count, cfg.primaryColor, cfg.secondaryColor, accentOverride]);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      if (cfg.mode === 'rain') {
        arr[idx + 1] -= delta * 2.2;
        if (arr[idx + 1] < -5) arr[idx + 1] = 5;
      } else if (cfg.mode === 'trails') {
        arr[idx + 2] += delta * 2.5;
        if (arr[idx + 2] > 6) arr[idx + 2] = -6;
      } else if (cfg.mode === 'embers' || cfg.mode === 'amber') {
        arr[idx + 1] += delta * 0.25;
        arr[idx] += Math.sin(arr[idx + 1] + i) * delta * 0.1;
        if (arr[idx + 1] > 5) arr[idx + 1] = -5;
      } else {
        arr[idx + 1] += Math.sin(i + delta) * delta * 0.14;
        arr[idx] += delta * 0.1;
        if (arr[idx] > 8) arr[idx] = -8;
      }
    }
    attr.needsUpdate = true;
    ref.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={cfg.mode === 'rain' ? 0.036 : 0.055}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function ChapterAtmosphere3D({
  variant,
  isMobile,
  reducedMotion,
  accentOverride,
}: {
  variant: AtmosphereVariant;
  isMobile: boolean;
  reducedMotion: boolean;
  accentOverride?: string;
}) {
  const cfg = CONFIGS[variant];
  return (
    <Canvas
      dpr={isMobile ? [1, 1.15] : [1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={[cfg.fog, 3, 12]} />
      <ambientLight intensity={0.35} />
      <AtmosphericField
        variant={variant}
        count={isMobile ? 110 : 250}
        reducedMotion={reducedMotion}
        accentOverride={accentOverride}
      />
    </Canvas>
  );
}
