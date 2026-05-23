'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const choices = [
  { id: 'rock', emoji: '✊', color: 'border-pink-500 text-pink-500 hover:bg-pink-500/20' },
  { id: 'paper', emoji: '✋', color: 'border-cyan-400 text-cyan-400 hover:bg-cyan-400/20' },
  { id: 'scissors', emoji: '✌️', color: 'border-purple-500 text-purple-500 hover:bg-purple-500/20' }
];

export default function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [aiChoice, setAiChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string>('Select your weapon!');
  const [score, setScore] = useState({ player: 0, ai: 0 });

  const playGame = (choice: string) => {
    const aiPick = choices[Math.floor(Math.random() * choices.length)].id;
    setPlayerChoice(choice);
    setAiChoice(aiPick);

    if (choice === aiPick) {
      setResult("It's a Draw! 🤝");
    } else if (
      (choice === 'rock' && aiPick === 'scissors') ||
      (choice === 'paper' && aiPick === 'rock') ||
      (choice === 'scissors' && aiPick === 'paper')
    ) {
      setResult('You Win! 🎉');
      setScore(s => ({ ...s, player: s.player + 1 }));
    } else {
      setResult('AI Wins! 💻');
      setScore(s => ({ ...s, ai: s.ai + 1 }));
    }
  };

  return (
    <div className="min-h-screen bg-[#090b11] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg bg-[#141824] rounded-3xl p-8 border border-gray-800 shadow-2xl">
        <header className="flex justify-between items-center mb-10">
          <Link href="/" className="text-gray-400 hover:text-white transition text-sm">← Back to Arena</Link>
          <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">
            R.P.S BATTLE
          </div>
        </header>

        {/* Score Board */}
        <div className="flex justify-between items-center bg-[#090b11] p-4 rounded-2xl border border-gray-800 mb-10">
          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold tracking-widest mb-1">PLAYER</p>
            <p className="text-4xl font-black text-cyan-400">{score.player}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold tracking-widest mb-1">AI BOT</p>
            <p className="text-4xl font-black text-pink-500">{score.ai}</p>
          </div>
        </div>

        {/* Game Arena */}
        <div className="text-center min-h-[150px] flex flex-col justify-center items-center mb-8">
          <h2 className="text-2xl font-bold mb-4">{result}</h2>
          {playerChoice && aiChoice && (
            <div className="flex gap-8 text-6xl animate-bounce">
              <span>{choices.find(c => c.id === playerChoice)?.emoji}</span>
              <span className="text-2xl text-gray-600 flex items-center">VS</span>
              <span>{choices.find(c => c.id === aiChoice)?.emoji}</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-4">
          {choices.map(c => (
            <button
              key={c.id}
              onClick={() => playGame(c.id)}
              className={`py-6 rounded-2xl border-2 text-4xl transition-all duration-200 transform active:scale-95 ${c.color}`}
            >
              {c.emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}