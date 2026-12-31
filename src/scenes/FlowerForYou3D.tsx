import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlowerForYou3DProps {
  photoSrc: string;
  isBloomed: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

const LOVE_PHRASES = [
  'I love you',
  'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു',
  "Je t'aime",
  'Te amo',
  '愛してる',
  '사랑해',
  'Ti amo',
  'Eu te amo',
  'Ich liebe dich',
  'Σε αγαπώ',
  'Ik hou van jou',
  'Aishiteru',
];

function createPhraseTexture(text: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Delicate translucent petal backdrop
    ctx.fillStyle = 'rgba(20, 20, 24, 0.35)';
    ctx.beginPath();
    ctx.ellipse(256, 64, 220, 44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 228, 233, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, 256, 66);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function LanguageBouquet({
  isBloomed,
  elapsedRef,
}: {
  isBloomed: boolean;
  elapsedRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const petals = useMemo(() => {
    const items: {
      texture: THREE.CanvasTexture;
      angle: number;
      radius: number;
      height: number;
      tilt: number;
      scale: number;
    }[] = [];

    const count = 24;
    for (let i = 0; i < count; i++) {
      const phrase = LOVE_PHRASES[i % LOVE_PHRASES.length];
      const isPink = i % 3 === 1;
      const color = isPink ? '#F2B8C6' : i % 2 === 0 ? '#F5F5F7' : '#C8CBD2';
      const texture = createPhraseTexture(phrase, color);
      const goldenAngle = i * 2.39996;
      const layer = i / count;
      items.push({
        texture,
        angle: goldenAngle,
        radius: 0.25 + layer * 1.15,
        height: 0.35 + (1 - layer * 0.55) * 0.95,
        tilt: 0.25 + layer * 0.45,
        scale: 0.85 + layer * 0.35,
      });
    }
    return items;
  }, []);

  useEffect(() => {
    return () => {
      petals.forEach((p) => p.texture.dispose());
    };
  }, [petals]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (isBloomed) {
      elapsedRef.current += delta;
    } else {
      elapsedRef.current = 0;
    }

    const t = elapsedRef.current;
    const bloomFactor = isBloomed ? Math.min(1, t / 2.2) : 0.12;
    const eased = 1 - Math.pow(1 - bloomFactor, 3);

    groupRef.current.scale.setScalar(0.35 + eased * 0.72);
    groupRef.current.position.y = -0.95 + eased * 0.45;
    groupRef.current.rotation.y += delta * (isBloomed ? 0.16 : 0.05);
  });

  return (
    <group ref={groupRef} position={[-1.05, -0.5, 0]}>
      {/* Central silver-pearl stem */}
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.02, 0.035, 1.5, 12]} />
        <meshStandardMaterial color="#C8CBD2" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Luminous pearl core */}
      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial
          color="#F5F5F7"
          emissive="#F2B8C6"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Language-phrase petals */}
      {petals.map((p, idx) => (
        <sprite
          key={idx}
          position={[
            Math.cos(p.angle) * p.radius,
            p.height,
            Math.sin(p.angle) * p.radius,
          ]}
          scale={[1.45 * p.scale, 0.36 * p.scale, 1]}
        >
          <spriteMaterial
            map={p.texture}
            transparent
            opacity={isBloomed ? 0.92 : 0.28}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

interface PortraitParticleData {
  startPos: Float32Array;
  targetPos: Float32Array;
  colors: Float32Array;
  count: number;
}

function PortraitParticleMosaic({
  photoSrc,
  isBloomed,
  elapsedRef,
  isMobile,
}: {
  photoSrc: string;
  isBloomed: boolean;
  elapsedRef: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const [data, setData] = useState<PortraitParticleData | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = photoSrc;

    img.onload = () => {
      if (cancelled) return;
      const cols = isMobile ? 46 : 64;
      const rows = Math.round(cols * (4 / 3));
      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, cols, rows);
      const pixels = ctx.getImageData(0, 0, cols, rows).data;

      const total = cols * rows;
      const startPos = new Float32Array(total * 3);
      const targetPos = new Float32Array(total * 3);
      const colors = new Float32Array(total * 3);

      const widthWorld = 1.85;
      const heightWorld = widthWorld * (4 / 3);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const pIdx = i * 4;

          // Target portrait coordinates (right side on desktop, centered above/right)
          const tx = 1.15 + (c / (cols - 1) - 0.5) * widthWorld;
          const ty = 0.05 + (0.5 - r / (rows - 1)) * heightWorld;
          const tz = 0.1;

          targetPos[i * 3] = tx;
          targetPos[i * 3 + 1] = ty;
          targetPos[i * 3 + 2] = tz;

          // Start from the bouquet area on the left
          startPos[i * 3] = -1.05 + (Math.random() - 0.5) * 1.1;
          startPos[i * 3 + 1] = 0.15 + (Math.random() - 0.5) * 1.1;
          startPos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;

          // Preserve exact natural RGB colors from the photo
          colors[i * 3] = pixels[pIdx] / 255;
          colors[i * 3 + 1] = pixels[pIdx + 1] / 255;
          colors[i * 3 + 2] = pixels[pIdx + 2] / 255;
        }
      }

      setData({ startPos, targetPos, colors, count: total });
    };

    return () => {
      cancelled = true;
    };
  }, [photoSrc, isMobile]);

  const currentPos = useMemo(() => {
    if (!data) return null;
    return new Float32Array(data.startPos);
  }, [data]);

  useFrame(() => {
    if (!pointsRef.current || !data || !currentPos) return;
    const t = elapsedRef.current;
    // Petals begin gathering after the bouquet blooms (~2.0s -> 5.2s)
    const rawMorph = isBloomed ? Math.max(0, Math.min(1, (t - 2.0) / 3.0)) : 0;
    const morph = rawMorph * rawMorph * (3 - 2 * rawMorph);

    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < data.count; i++) {
      const ix = i * 3;
      const arcLift = Math.sin(morph * Math.PI) * (0.35 + (i % 7) * 0.04);
      arr[ix] = THREE.MathUtils.lerp(data.startPos[ix], data.targetPos[ix], morph);
      arr[ix + 1] =
        THREE.MathUtils.lerp(data.startPos[ix + 1], data.targetPos[ix + 1], morph) + arcLift;
      arr[ix + 2] = THREE.MathUtils.lerp(data.startPos[ix + 2], data.targetPos[ix + 2], morph);
    }
    attr.needsUpdate = true;

    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity = isBloomed ? Math.min(0.96, rawMorph * 1.35) : 0;
  });

  if (!data || !currentPos) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={data.count}
          array={currentPos}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={data.count}
          array={data.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.055 : 0.046}
        vertexColors
        transparent
        opacity={0}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function FlowerForYou3D({
  photoSrc,
  isBloomed,
  isMobile,
  reducedMotion,
}: FlowerForYou3DProps) {
  const elapsedRef = useRef(0);

  if (reducedMotion) return null;

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0.15, 5.2], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#070709']} />
      <fog attach="fog" args={['#070709', 4.5, 13]} />
      <ambientLight intensity={0.65} color="#F5F5F7" />
      <pointLight position={[-1.5, 2.5, 3]} intensity={18} color="#F2B8C6" distance={10} decay={2} />
      <pointLight position={[2, 1.5, 3]} intensity={14} color="#E2E4E9" distance={10} decay={2} />

      {/* Dark reflective surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <circleGeometry args={[4.5, 48]} />
        <meshStandardMaterial color="#0A0A0D" roughness={0.18} metalness={0.78} />
      </mesh>

      <LanguageBouquet isBloomed={isBloomed} elapsedRef={elapsedRef} />
      <PortraitParticleMosaic
        photoSrc={photoSrc}
        isBloomed={isBloomed}
        elapsedRef={elapsedRef}
        isMobile={isMobile}
      />
    </Canvas>
  );
}

