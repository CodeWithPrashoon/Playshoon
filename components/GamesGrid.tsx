import GameCard from "./GameCard";

const games = [
  "Tic Tac Toe",
  "Ludo",
  "UNO",
  "Chess",
  "Quiz Battle",
  "Rock Paper Scissors",
  "Snake Game",
  "Endless Runner",
  "Cricket Tap",
  "Cricket Franchise Auction",
];

export default function GamesGrid() {
  return (
    <section className="px-6 md:px-10 pb-20 relative z-10">

      <div className="flex items-center justify-between mb-10">

        <h2 className="text-4xl md:text-5xl font-black">
          Popular Games
        </h2>

        <button className="
        text-purple-400
        hover:text-purple-300
        transition
        text-lg
      ">
          View All →
        </button>

      </div>

      <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-4
      xl:grid-cols-5
      gap-8
    ">

        {games.map((game, index) => (
          <GameCard
            key={index}
            title={game}
          />
        ))}

      </div>

    </section>
  );
}