import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useFBX, Float, PerspectiveCamera, Environment, ContactShadows, Sparkles } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';

const Robot = ({ ...props }) => {
  const group = useRef();
  const fbx = useFBX('/models/robot/Robot.FBX');
  const texture = new THREE.TextureLoader().load('/models/robot/Robot.jpg');
  
  // Reference for bones and state
  const headRef = useRef();

  useEffect(() => {
    fbx.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshPhysicalMaterial({
          map: texture,
          metalness: 0.7,
          roughness: 0.2,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
          emissive: new THREE.Color('#38bdf8'),
          emissiveIntensity: 0.4
        });
      }
      
      if (child.isBone && (child.name.toLowerCase().includes('head') || child.name.toLowerCase().includes('neck'))) {
        headRef.current = child;
      }
    });

    // Set initial scale to tiny for entrance animation
    if (group.current) {
      group.current.scale.set(0.001, 0.001, 0.001);
    }
  }, [fbx, texture]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const { x, y } = state.mouse;

    if (group.current) {
      // 1. Entrance Animation & Breathing Scale
      const baseScale = 1; // since the primitive is scaled to 0.028 in the component
      const breathe = baseScale + Math.sin(time * 1.5) * 0.02;
      
      // Lerp from current scale to breathing target scale
      group.current.scale.lerp(new THREE.Vector3(breathe, breathe, breathe), 0.08);

      // 2. Slow idle rotation
      group.current.rotation.y = Math.sin(time * 0.5) * 0.1;
    }

    // 3. Mouse Follower Effect
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, x * 0.6, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -y * 0.4, 0.08);
    }

    // 4. Neural Activity Flicker & Data Pulse
    const pulseIntensity = Math.max(0, Math.sin(time * 1.2) * 2 - 1); 
    const flicker = Math.random() > 0.95 ? 1.5 : 0; 
    
    fbx.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.emissiveIntensity = 0.4 + pulseIntensity * 1.5 + flicker;
      }
    });
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={fbx} scale={0.035} />
    </group>
  );
};

const RobotCanvas = () => {
  return (
    <div className="robot-canvas-container" style={{ width: '100%', height: '100%' }}>
      <Canvas dpr={[1, 2]} shadows gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}>
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={50} />
        
        {/* Cinematic High-Key Lighting */}
        <ambientLight intensity={0.8} color="#ffffff" />
        <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={4} castShadow color="#0ea5e9" />
        <spotLight position={[-10, 5, -10]} angle={0.4} penumbra={1} intensity={3} color="#8b5cf6" />
        <pointLight position={[0, 2, 5]} color="#ffffff" intensity={2} />
        <rectAreaLight width={10} height={10} intensity={2} position={[0, 5, -5]} color="#38bdf8" />
        
        <Suspense fallback={null}>
          <Environment preset="city" />
          
          <Float 
            speed={3} 
            rotationIntensity={0.5} 
            floatIntensity={2} 
            floatingRange={[-0.3, 0.3]}
          >
            <Robot position={[0, -1, 0]} />
          </Float>
          
          <Sparkles count={80} scale={8} size={2.5} speed={0.6} color="#0ea5e9" opacity={0.8} />
          <ContactShadows opacity={0.3} scale={15} blur={2.5} far={10} resolution={512} color="#000000" />
          
          <EffectComposer disableNormalPass>
            <Bloom 
              luminanceThreshold={0.5} 
              mipmapBlur 
              intensity={1.5} 
              radius={0.4} 
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
      
    </div>
  );
};

export default RobotCanvas;
