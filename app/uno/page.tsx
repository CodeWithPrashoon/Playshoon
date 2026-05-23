'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function UnoGame() {
  const [centerCard, setCenterCard] = useState({ color: 'bg-red-500', value: '7' });
  const [myHand, setMyHand] = useState([
    { id: 1, color: 'bg-blue-500', value: '2' },
    { id: 2, color: 'bg-green-500', value: 'Reverse' },
    { id: 3, color: 'bg-yellow-500', value: 'Skip' },
    { id: 4, color: 'bg-red-500', value: '9' },
    { id: 5, color: 'bg-black', value: '+4' },
  ]);

  const playCard = (card: any) => {
    setCenterCard({ color: card.color, value: card.value });
    setMyHand(myHand.filter(c => c.id !== card.id));
  };

  const drawCard = () => {
    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
    const newCard = {
      id: Date.now(),
      color: colors[Math.floor(Math.random() * colors.length)],
      value: Math.floor(Math.random() * 9).toString()
    };
    setMyHand([...myHand, newCard]);
  };

  return (
    <div className="min-h-screen bg-[#090b11] text-white flex flex-col p-6">
      <header className="flex justify-between items-center mb-10 w-full max-w-5xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white transition">← Arena</Link>
        <div className="text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500">
          UNO MULTIPLAYER
        </div>
      </header>

      {/* Game Table */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Opponent (Top) */}
        <div className="flex gap-2 mb-16 opacity-50 scale-75">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-16 h-24 bg-gray-800 rounded-lg border-2 border-gray-700"></div>
          ))}
        </div>

        {/* Center Play Area */}
        <div className="flex gap-8 items-center mb-16">
          {/* Deck */}
          <button onClick={drawCard} className="w-24 h-36 bg-gray-900 rounded-xl border-4 border-gray-700 flex items-center justify-center shadow-lg hover:-translate-y-2 transition cursor-pointer">
            <span className="text-red-500 font-black rotate-[-45deg] text-xl">UNO</span>
          </button>
          
          {/* Played Card */}
          <div className={`w-24 h-36 ${centerCard.color} rounded-xl border-4 border-white flex items-center justify-center shadow-2xl transform rotate-3`}>
             <div className="w-16 h-24 bg-white/20 rounded-full flex items-center justify-center transform -rotate-12">
               <span className="text-white font-black text-3xl drop-shadow-md">{centerCard.value}</span>
             </div>
          </div>
        </div>

        {/* My Hand (Bottom) */}
        <div className="flex flex-wrap justify-center gap-3">
          {myHand.map((card) => (
            <button 
              key={card.id} 
              onClick={() => playCard(card)}
              className={`w-20 h-32 ${card.color} rounded-xl border-2 border-white/50 flex flex-col items-center justify-center shadow-lg hover:-translate-y-6 transition-all duration-300 group`}
            >
              <span className="text-white font-black text-sm absolute top-2 left-2">{card.value}</span>
              <div className="w-12 h-16 bg-white/20 rounded-full flex items-center justify-center transform -rotate-12 group-hover:scale-110 transition">
                <span className="text-white font-black text-xl drop-shadow-md">{card.value}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}