'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const players = [
  { id: 1, name: "Virat K.", role: "Batsman", basePrice: 200, color: "from-red-500 to-orange-500" },
  { id: 2, name: "Jasprit B.", role: "Bowler", basePrice: 150, color: "from-blue-500 to-cyan-500" },
  { id: 3, name: "Hardik P.", role: "All-Rounder", basePrice: 120, color: "from-purple-500 to-pink-500" },
  { id: 4, name: "MS Dhoni", role: "Wicket Keeper", basePrice: 180, color: "from-yellow-400 to-yellow-600" }
];

export default function CricketAuction() {
  const [purse, setPurse] = useState(1000); // 1000 Lakhs
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentBid, setCurrentBid] = useState(players[0].basePrice);
  const [highestBidder, setHighestBidder] = useState<'None' | 'You' | 'AI Team'>('None');
  const [log, setLog] = useState("Place your first bid!");
  const [myTeam, setMyTeam] = useState<string[]>([]);
  const [isBidding, setIsBidding] = useState(false);

  const placeBid = () => {
    const nextBid = currentBid === players[currentIndex].basePrice && highestBidder === 'None' 
      ? currentBid 
      : currentBid + 20;

    if (nextBid > purse) {
      setLog("❌ Insufficient Funds!");
      return;
    }

    setCurrentBid(nextBid);
    setHighestBidder('You');
    setLog("✅ You are the highest bidder! Waiting for AI...");
    setIsBidding(true);

    // AI logic
    setTimeout(() => {
      if (Math.random() > 0.4 && nextBid < 400) {
        setCurrentBid(nextBid + 20);
        setHighestBidder('AI Team');
        setLog(`🤖 AI Team raised the bid to ${nextBid + 20}L!`);
      } else {
        setLog("🔨 Going once... Going twice... You can buy!");
      }
      setIsBidding(false);
    }, 1500);
  };

  const buyPlayer = () => {
    if (highestBidder !== 'You') return;
    setPurse(p => p - currentBid);
    setMyTeam([...myTeam, `${players[currentIndex].name} (${currentBid}L)`]);
    nextPlayer();
  };

  const nextPlayer = () => {
    if (currentIndex + 1 < players.length) {
      setCurrentIndex(currentIndex + 1);
      setCurrentBid(players[currentIndex + 1].basePrice);
      setHighestBidder('None');
      setLog(`New player on the block: ${players[currentIndex + 1].name}`);
    } else {
      setCurrentIndex(-1); // Auction Over
    }
  };

  if (currentIndex === -1) {
    return (
      <div className="min-h-screen bg-[#0d0f17] text-white flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md text-center bg-[#141824] p-8 rounded-3xl border border-gray-800 shadow-2xl">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 mb-6">AUCTION OVER</h2>
          <div className="bg-[#090b11] p-6 rounded-2xl border border-gray-800 text-left mb-8">
            <h3 className="text-sm font-bold text-gray-500 mb-4">YOUR SIGNED SQUAD:</h3>
            {myTeam.length > 0 ? (
              <ul className="space-y-2">
                {myTeam.map((player, i) => <li key={i} className="text-[#00f2fe] font-medium border-b border-gray-800 pb-2">✔ {player}</li>)}
              </ul>
            ) : (
              <p className="text-gray-500">You didn't buy anyone!</p>
            )}
            <div className="mt-4 text-xs font-bold text-gray-400">REMAINING PURSE: {purse}L</div>
          </div>
          <Link href="/" className="bg-white text-black px-8 py-3 rounded-xl font-black hover:scale-105 transition">Return to Arena</Link>
        </div>
      </div>
    );
  }

  const activePlayer = players[currentIndex];

  return (
    <div className="min-h-screen bg-[#0d0f17] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#141824] rounded-3xl p-6 border border-gray-800 shadow-2xl">
        <header className="flex justify-between items-center mb-6">
          <Link href="/" className="text-gray-400 hover:text-white transition text-sm">← Arena</Link>
          <div className="bg-[#090b11] px-4 py-2 rounded-lg border border-gray-800 text-sm font-bold">
            PURSE: <span className="text-[#00f2fe]">{purse}L</span>
          </div>
        </header>

        {/* Player Card */}
        <div className={`relative h-64 rounded-2xl bg-gradient-to-br ${activePlayer.color} p-6 flex flex-col justify-end shadow-2xl mb-6 overflow-hidden`}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10">
            <p className="text-white/80 text-sm font-black tracking-widest uppercase">{activePlayer.role}</p>
            <h2 className="text-4xl font-black text-white">{activePlayer.name}</h2>
            <p className="text-white/60 mt-2 font-bold">Base Price: {activePlayer.basePrice}L</p>
          </div>
        </div>

        {/* Bidding Area */}
        <div className="bg-[#090b11] p-4 rounded-xl border border-gray-800 text-center mb-6">
          <p className="text-xs text-gray-500 font-bold mb-1">CURRENT BID</p>
          <p className="text-4xl font-black text-white mb-2">{currentBid}L</p>
          <div className="inline-block px-3 py-1 rounded text-xs font-bold border border-gray-700 bg-gray-800">
            Bidder: <span className={highestBidder === 'You' ? 'text-green-400' : highestBidder === 'AI Team' ? 'text-red-400' : 'text-gray-400'}>{highestBidder}</span>
          </div>
        </div>

        <p className="text-center text-sm font-medium text-pink-400 h-8 mb-4">{log}</p>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <button 
            onClick={placeBid} 
            disabled={isBidding || highestBidder === 'You'}
            className="bg-gray-800 border border-gray-700 py-4 rounded-xl font-black text-white hover:bg-gray-700 disabled:opacity-50 transition"
          >
            RAISE (+20L)
          </button>
          <button 
            onClick={buyPlayer}
            disabled={highestBidder !== 'You'}
            className="bg-gradient-to-r from-green-400 to-cyan-500 text-black py-4 rounded-xl font-black disabled:opacity-50 hover:scale-105 transition"
          >
            BUY PLAYER
          </button>
        </div>
        <button onClick={nextPlayer} className="w-full py-3 text-sm text-gray-500 font-bold hover:text-white transition">Pass / Skip Player</button>
      </div>
    </div>
  );
}