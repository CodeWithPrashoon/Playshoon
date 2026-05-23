'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Standard 8x8 setup using Unicode chess symbols
const initialBoard = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'], // Black
  ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'], // White
  ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
];

export default function ChessSandbox() {
  const [board, setBoard] = useState(initialBoard);
  const [selectedSquare, setSelectedSquare] = useState<{ r: number, c: number } | null>(null);
  const [turn, setTurn] = useState<'White' | 'Black'>('White');

  const handleSquareClick = (r: number, c: number) => {
    // If a square is already selected, try to move there
    if (selectedSquare) {
      // Prevent moving to the same square
      if (selectedSquare.r === r && selectedSquare.c === c) {
        setSelectedSquare(null);
        return;
      }

      const newBoard = board.map(row => [...row]);
      const pieceToMove = newBoard[selectedSquare.r][selectedSquare.c];
      
      // Move piece
      newBoard[r][c] = pieceToMove;
      newBoard[selectedSquare.r][selectedSquare.c] = '';
      
      setBoard(newBoard);
      setSelectedSquare(null);
      setTurn(turn === 'White' ? 'Black' : 'White');
    } else {
      // Select a square if it has a piece
      if (board[r][c] !== '') {
        setSelectedSquare({ r, c });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#090b11] text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="flex justify-between items-center mb-8">
          <Link href="/" className="bg-gray-800 px-4 py-2 rounded-xl text-xs font-bold hover:text-[#00f2fe] transition">← Arena</Link>
          <h1 className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#00f2fe]">
            CHESS SANDBOX
          </h1>
          <button onClick={() => {setBoard(initialBoard); setTurn('White')}} className="text-xs text-gray-500 hover:text-white transition">Reset</button>
        </header>

        {/* Turn Indicator */}
        <div className="text-center mb-8">
          <p className="text-sm font-bold text-gray-400">Current Turn</p>
          <h2 className={`text-3xl font-black ${turn === 'White' ? 'text-white' : 'text-gray-500'}`}>{turn}</h2>
        </div>

        {/* The Board */}
        <div className="aspect-square w-full max-w-[500px] mx-auto border-4 border-[#141824] rounded-lg overflow-hidden shadow-2xl shadow-purple-900/20 flex flex-col">
          {board.map((row, r) => (
            <div key={r} className="flex flex-1">
              {row.map((piece, c) => {
                const isBlackSquare = (r + c) % 2 !== 0;
                const isSelected = selectedSquare?.r === r && selectedSquare?.c === c;
                
                return (
                  <div 
                    key={c}
                    onClick={() => handleSquareClick(r, c)}
                    className={`flex-1 flex items-center justify-center text-3xl md:text-5xl cursor-pointer select-none transition-colors duration-200
                      ${isBlackSquare ? 'bg-[#3b82f6]/20' : 'bg-[#1e293b]/50'}
                      ${isSelected ? 'ring-inset ring-4 ring-[#ff3df0] bg-[#ff3df0]/20' : 'hover:bg-white/10'}
                    `}
                  >
                    <span className={piece === '♜' || piece === '♞' || piece === '♝' || piece === '♛' || piece === '♚' || piece === '♟' ? 'text-black drop-shadow-[0_2px_2px_rgba(255,255,255,0.3)]' : 'text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]'}>
                      {piece}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        
        <p className="text-center text-xs text-gray-500 mt-6 font-medium">
          Sandbox Mode: Click a piece to select, click a destination to move. Play locally with a friend.
        </p>
      </div>
    </div>
  );
}