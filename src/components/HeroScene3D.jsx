import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function AmbientGeometry() {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.14;
      meshRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh ref={meshRef} position={[2.2, 0.35, -1]}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#b45309"
          emissiveIntensity={0.25}
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene3D() {
  return (
    <WebGLErrorBoundary>
      <div className="pointer-events-none absolute inset-0 h-full w-full opacity-80">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.45} />
          <pointLight position={[3, 4, 4]} intensity={1.8} color="#f59e0b" />
          <Sparkles count={45} scale={8} size={2} speed={0.25} color="#fbbf24" opacity={0.42} />
          <AmbientGeometry />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
