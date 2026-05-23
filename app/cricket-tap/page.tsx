'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function CricketTap() {
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'pitching' | 'result'>('idle');
  const [message, setMessage] = useState('Tap "PITCH BALL" to start the delivery.');
  const [ballPosition, setBallPosition] = useState(0); // 0 to 100
  
  const animationRef = useRef<number | null>(null);

  const startPitch = () => {
    if (wickets >= 3) return;
    setGameState('pitching');
    setBallPosition(0);
    setMessage('Get ready... Wait for the sweet spot!');
    
    let pos = 0;
    const speed = 1.5 + Math.random() * 1.5; // Randomize speed for difficulty

    const animate = () => {
      pos += speed;
      if (pos >= 100) {
        // Missed the ball completely
        setGameState('result');
        setWickets(w => w + 1);
        setMessage('❌ CLEAN BOWLED! You missed it.');
        setBallPosition(100);
        return;
      }
      setBallPosition(pos);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
  };

  const swingBat = () => {
    if (gameState !== 'pitching') return;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    
    setGameState('result');
    
    // The "Sweet Spot" is between 75 and 85
    if (ballPosition >= 78 && ballPosition <= 82) {
      setScore(s => s + 6);
      setMessage('🚀 PERFECT TIMING! It\'s a MASSIVE SIX!');
    } else if (ballPosition >= 70 && ballPosition <= 88) {
      setScore(s => s + 4);
      setMessage('🏏 GREAT SHOT! One bounce over the ropes for FOUR!');
    } else if (ballPosition >= 60 && ballPosition <= 95) {
      setScore(s => s + 1);
      setMessage('🏃 Good contact. You take a quick single.');
    } else {
      setWickets(w => w + 1);
      setMessage('❌ OUT! Caught at slip! Bad timing.');
    }
  };

  const restartMatch = () => {
    setScore(0);
    setWickets(0);
    setGameState('idle');
    setMessage('New match started. Tap "PITCH BALL"!');
  };

  return (
    <div className="min-h-screen bg-[#0d0f17] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#141824] rounded-3xl p-6 border border-gray-800 shadow-[0_0_40px_rgba(34,197,94,0.1)]">
        <header className="flex justify-between items-center mb-8">
          <Link href="/" className="text-gray-400 hover:text-white transition text-sm">← Arena</Link>
          <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">CRICKET TAP</div>
        </header>

        {/* Scoreboard */}
        <div className="flex justify-between items-center bg-[#090b11] p-4 rounded-2xl border border-gray-800 mb-8">
          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold">SCORE</p>
            <p className="text-4xl font-black text-cyan-400">{score}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold">WICKETS</p>
            <p className="text-4xl font-black text-red-500">{wickets} / 3</p>
          </div>
        </div>

        {/* Pitch Area */}
        <div className="relative h-48 bg-[#1e2538] rounded-xl overflow-hidden mb-6 border border-gray-700 flex flex-col justify-end">
          {/* Sweet Spot Highlight */}
          <div className="absolute top-0 bottom-0 left-[75%] right-[15%] bg-green-500/20 border-l border-r border-green-500/50"></div>
          
          {/* The Ball */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-red-500 rounded-full shadow-[0_0_15px_#ef4444]"
            style={{ left: `${ballPosition}%`, transition: gameState === 'pitching' ? 'none' : 'left 0.2s' }}
          ></div>
          
          {/* Batting Crease Line */}
          <div className="absolute top-0 bottom-0 left-[90%] w-1 bg-white/50"></div>
        </div>

        {/* Console Message */}
        <div className="text-center min-h-[60px] mb-6 flex items-center justify-center">
          <p className={`font-bold ${gameState === 'result' ? 'text-white scale-110' : 'text-gray-400'} transition-transform`}>{message}</p>
        </div>

        {/* Controls */}
        {wickets < 3 ? (
          gameState === 'idle' || gameState === 'result' ? (
            <button onClick={startPitch} className="w-full py-4 rounded-xl bg-gray-800 text-white font-black hover:bg-gray-700 transition">
              ⚾ PITCH BALL
            </button>
          ) : (
            <button onClick={swingBat} className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-cyan-500 text-black font-black hover:scale-[1.02] active:scale-95 transition shadow-lg">
              🏏 SWING BAT!
            </button>
          )
        ) : (
          <button onClick={restartMatch} className="w-full py-4 rounded-xl bg-red-500/10 text-red-400 border border-red-500/50 font-black hover:bg-red-500/20 transition">
            MATCH OVER - PLAY AGAIN
          </button>
        )}
      </div>
    </div>
  );
}