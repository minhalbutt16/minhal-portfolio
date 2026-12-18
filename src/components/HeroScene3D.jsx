import React, { useMemo, useRef, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function NeuralCore() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  const nodePositions = useMemo(() => {
    const pts = [];
    const count = 18;
    for (let i = 0; i < count; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.05;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.35;
      innerRef.current.rotation.z += delta * 0.18;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.3;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.25;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
      <group>
        {/* Outer wireframe neural shell */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Inner glowing ML core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#059669"
            emissiveIntensity={0.85}
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>

        {/* Orbiting telemetry rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.3, 0.018, 16, 100]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.65, 0.015, 16, 100]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>

        {/* Floating feature nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#38bdf8' : '#34d399'} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function StaticFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-sky-500/20 via-emerald-400/15 to-indigo-500/20 blur-3xl animate-pulse" />
    </div>
  );
}

export default function HeroScene3D() {
  return (
    <WebGLErrorBoundary fallback={<StaticFallback />}>
      <div className="absolute inset-0 w-full h-full">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[6, 6, 6]} intensity={2.2} color="#38bdf8" />
          <pointLight position={[-6, -4, -4]} intensity={1.5} color="#34d399" />

          <Stars radius={45} depth={30} count={1400} factor={2.8} saturation={0} fade speed={0.8} />
          <Sparkles count={70} scale={7} size={2.2} speed={0.4} color="#38bdf8" opacity={0.6} />

          <group position={[1.45, 0.05, 0]}>
            <NeuralCore />
          </group>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.45}
            maxPolarAngle={Math.PI / 1.7}
            minPolarAngle={Math.PI / 2.4}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
