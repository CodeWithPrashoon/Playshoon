'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Grid } from '@react-three/drei';
import * as THREE from 'three';
import Link from 'next/link';

// --- GAME LOGIC & CONSTANTS ---
const LANE_WIDTH = 2.5;
const GAME_SPEED = 0.4;
const JUMP_FORCE = 0.25;
const GRAVITY = 0.015;

function GameScene({ setGameOver, setScore }: { setGameOver: (v: boolean) => void, setScore: (fn: (s: number) => number) => void }) {
  // Player State
  const playerRef = useRef<THREE.Mesh>(null);
  const targetX = useRef(0); // 0 = center, -LANE_WIDTH = left, +LANE_WIDTH = right
  const velocityY = useRef(0);
  const isJumping = useRef(false);

  // Obstacles State
  const obstaclesRef = useRef<THREE.InstancedMesh>(null);
  const obstaclesData = useRef<{ lane: number; z: number; active: boolean }[]>([]);

  // Initialize Obstacles
  useEffect(() => {
    obstaclesData.current = Array.from({ length: 20 }).map((_, i) => ({
      lane: Math.floor(Math.random() * 3) - 1, // -1, 0, or 1
      z: -30 - (i * 15), // Space them out way down the track
      active: true,
    }));
  }, []);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') targetX.current = Math.max(-LANE_WIDTH, targetX.current - LANE_WIDTH);
      if (e.code === 'ArrowRight' || e.code === 'KeyD') targetX.current = Math.min(LANE_WIDTH, targetX.current + LANE_WIDTH);
      if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && !isJumping.current) {
        velocityY.current = JUMP_FORCE;
        isJumping.current = true;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 60FPS Game Loop
  useFrame(() => {
    if (!playerRef.current || !obstaclesRef.current) return;

    // 1. Move Player smoothly between lanes (Lerp)
    playerRef.current.position.x += (targetX.current - playerRef.current.position.x) * 0.2;

    // 2. Handle Player Gravity & Jumping
    if (isJumping.current) {
      playerRef.current.position.y += velocityY.current;
      velocityY.current -= GRAVITY;
      if (playerRef.current.position.y <= 0.5) { // 0.5 is ground level for a 1x1 box
        playerRef.current.position.y = 0.5;
        isJumping.current = false;
        velocityY.current = 0;
      }
    }

    // 3. Move Obstacles & Check Collisions
    let currentScore = 0;
    const dummy = new THREE.Object3D();

    obstaclesData.current.forEach((obs, i) => {
      if (!obs.active) return;

      obs.z += GAME_SPEED; // Move obstacle towards camera

      // Collision Detection
      const playerX = playerRef.current!.position.x;
      const playerY = playerRef.current!.position.y;
      const obsX = obs.lane * LANE_WIDTH;

      // If obstacle is passing the player's Z position
      if (obs.z > -1 && obs.z < 1) {
        // If in the same lane and player hasn't jumped high enough
        if (Math.abs(playerX - obsX) < 1.0 && playerY < 1.5) {
          setGameOver(true);
        }
      }

      // Recycle obstacle if it passes the camera
      if (obs.z > 5) {
        obs.z = -100; // Send back to the horizon
        obs.lane = Math.floor(Math.random() * 3) - 1; // Pick a new random lane
        currentScore += 10;
      }

      // Update 3D Instance position
      dummy.position.set(obs.lane * LANE_WIDTH, 0.5, obs.z);
      dummy.updateMatrix();
      obstaclesRef.current!.setMatrixAt(i, dummy.matrix);
    });

    obstaclesRef.current.instanceMatrix.needsUpdate = true;
    if (currentScore > 0) setScore(s => s + currentScore);
  });

  return (
    <>
      {/* Dynamic Grid Floor */}
      <Grid infiniteGrid fadeDistance={80} sectionColor="#00f2fe" cellColor="#ff3df0" position={[0, 0, 0]} />

      {/* The Player (Glowing Cube) */}
      <mesh ref={playerRef} position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={2} />
      </mesh>

      {/* The Obstacles (Instanced for high performance) */}
      <instancedMesh ref={obstaclesRef} args={[undefined, undefined, 20]}>
        <boxGeometry args={[2, 1.5, 2]} />
        <meshStandardMaterial color="#ff3df0" emissive="#ff0055" emissiveIntensity={0.5} />
      </instancedMesh>
    </>
  );
}

export default function True3DRunner() {
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const resetGame = () => {
    setGameOver(false);
    setScore(0);
    setHasStarted(true);
  };

  return (
    <div className="w-full h-screen bg-[#090b11] relative font-sans overflow-hidden">
      {/* 3D Canvas Context */}
      <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
        <color attach="background" args={['#050508']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 5]} intensity={1.5} />
        <Environment preset="city" />
        
        {hasStarted && !gameOver && (
          <GameScene setGameOver={setGameOver} setScore={setScore} />
        )}
      </Canvas>

      {/* UI Overlay (HTML over the 3D Canvas) */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none">
        <Link href="/" className="pointer-events-auto bg-gray-900/80 text-white px-6 py-2 rounded-full border border-gray-700 hover:border-[#00f2fe] transition backdrop-blur-md">
          ← Exit to Arena
        </Link>
        <div className="text-right">
          <p className="text-xs font-bold tracking-widest text-gray-400">SCORE</p>
          <p className="text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(0,242,254,0.8)]">{score}</p>
        </div>
      </div>

      {/* Start / Game Over Menu */}
      {(!hasStarted || gameOver) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md">
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#ff3df0] mb-4 drop-shadow-lg">
            {gameOver ? 'WRECKED' : '3D CYBER SURFER'}
          </h1>
          {gameOver && <p className="text-2xl text-white mb-8">Final Score: {score}</p>}
          <p className="text-gray-300 mb-8 max-w-sm text-center">
            Use Left/Right Arrows to switch lanes. Press Spacebar to jump over the barricades.
          </p>
          <button 
            onClick={resetGame}
            className="px-12 py-4 bg-white text-black font-black text-xl rounded-full hover:scale-110 active:scale-95 transition shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            {gameOver ? 'RETRY' : 'PLAY NOW'}
          </button>
        </div>
      )}
    </div>
  );
}