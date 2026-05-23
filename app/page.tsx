import React from 'react';
import Link from 'next/link';

// We put all your games in an array to make the code super clean and easy to manage!
const gamesList = [
  { id: 'tic-tac-toe', title: 'Tic Tac Toe', desc: 'Classic Strategy', img: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=500&q=80' },
  { id: 'ludo', title: 'Ludo', desc: 'Multiplayer Board', img: 'https://images.unsplash.com/photo-1610890716175-32561b38f8c2?w=500&q=80' },
  { id: 'uno', title: 'UNO', desc: 'Fast-Paced Cards', img: 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=500&q=80' },
  { id: 'chess', title: 'Chess', desc: 'Strategic Masterclass', img: 'https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=500&q=80' },
  { id: 'quiz-battle', title: 'Quiz Battle', desc: 'Challenge & Learn', img: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=500&q=80' },
  { id: 'rock-paper-scissors', title: 'Rock Paper Scissors', desc: 'Quick Decisions', img: 'https://images.unsplash.com/photo-1613554794025-06a147ce1bc6?w=500&q=80' },
  { id: 'snake', title: 'Snake Game', desc: 'Eat & Grow', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80' },
  { id: 'endless-runner', title: 'Endless Runner', desc: 'Action & Speed', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&q=80' },
  { id: 'cricket-tap', title: 'Cricket Tap', desc: 'Tap & Score', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&q=80' },
  { id: 'cricket-auction', title: 'Franchise Auction', desc: 'Draft Your Team', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&q=80' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090b11] text-white pb-20">
      
      {/* Top Navigation - Made sure it has a solid background and padding so it doesn't overlap */}
      <header className="sticky top-0 z-50 flex justify-between items-center bg-[#0d0f17]/95 backdrop-blur-md px-8 py-4 border-b border-gray-800 shadow-lg">
        <div className="flex flex-col">
          <div className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-[#00f2fe]">
            PlayShoon
          </div>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Play. Compete. Conquer.</span>
        </div>
        
        <nav className="hidden md:flex gap-6 text-sm font-bold text-gray-400">
          <Link href="/" className="text-white">Home</Link>
          <Link href="#" className="hover:text-white transition">Games</Link>
          <Link href="#" className="hover:text-white transition">Community</Link>
          <Link href="#" className="hover:text-white transition">Leaderboard</Link>
        </nav>
      </header>

      {/* Main Content Area - Added 'pt-12' (Padding Top) to fix the overlap issue! */}
      <main className="max-w-7xl mx-auto px-6 pt-12">
        
        <div className="flex justify-between items-end mb-8">
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-md">
            Popular Games
          </h1>
          <Link href="#" className="text-sm font-bold text-[#00f2fe] hover:underline">View All →</Link>
        </div>

        {/* Dynamic Game Grid with Images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {gamesList.map((game) => (
            <div key={game.id} className="bg-[#141824] rounded-2xl overflow-hidden border border-gray-800 flex flex-col group hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-300 transform hover:-translate-y-2">
              
              {/* Image Section */}
              <div className="relative h-40 w-full overflow-hidden">
                <img 
                  src={game.img} 
                  alt={game.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Dark gradient fade from image to the card body */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141824] to-transparent"></div>
              </div>

              {/* Card Text & Button */}
              <div className="p-5 flex flex-col flex-grow z-10 relative -mt-4">
                <h3 className="text-xl font-black text-white mb-1">{game.title}</h3>
                <p className="text-xs text-gray-400 mb-6 flex-grow">{game.desc}</p>
                
                <Link 
                  href={`/${game.id}`} 
                  className="w-full bg-gradient-to-r from-purple-600 to-[#ff3df0] text-white text-center py-3 rounded-xl font-black text-sm uppercase tracking-wider hover:opacity-90 transition active:scale-95 shadow-lg"
                >
                  Play Now
                </Link>
              </div>

            </div>
          ))}
        </div>

      </main>
    </div>
  );
}