"use client";

export default function LeaderboardPage() {

  const players = [

    {
      rank: 1,
      name: "Prashoon",
      xp: 9820,
      wins: 245,
      level: 28,
    },

    {
      rank: 2,
      name: "Alex",
      xp: 8750,
      wins: 210,
      level: 25,
    },

    {
      rank: 3,
      name: "Shadow",
      xp: 8200,
      wins: 201,
      level: 23,
    },

    {
      rank: 4,
      name: "Rohan",
      xp: 7450,
      wins: 180,
      level: 21,
    },

    {
      rank: 5,
      name: "Ninja",
      xp: 6900,
      wins: 165,
      level: 20,
    },

  ];

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0B1120]
      to-purple-950
      text-white
      px-5
      py-16
      relative
      overflow-hidden
    ">

      {/* GLOW */}
      <div className="
        absolute
        top-[-200px]
        left-[-200px]
        w-[500px]
        h-[500px]
        bg-purple-500/20
        blur-[150px]
        rounded-full
      "></div>

      <div className="
        absolute
        bottom-[-200px]
        right-[-200px]
        w-[500px]
        h-[500px]
        bg-pink-500/20
        blur-[150px]
        rounded-full
      "></div>

      {/* TITLE */}
      <div className="
        text-center
        mb-16
        relative
        z-10
      ">

        <h1 className="
          text-6xl
          md:text-7xl
          font-black
          mb-4
        ">

          Global Leaderboard

        </h1>

        <p className="
          text-gray-400
          text-xl
        ">

          Top Players Of PlayShoon

        </p>

      </div>

      {/* TABLE */}
      <div className="
        max-w-6xl
        mx-auto
        relative
        z-10
      ">

        {/* HEADER */}
        <div className="
          grid
          grid-cols-5
          bg-white/10
          border border-white/10
          rounded-3xl
          p-6
          mb-5
          text-xl
          font-bold
          backdrop-blur-xl
        ">

          <div>Rank</div>

          <div>Player</div>

          <div>XP</div>

          <div>Wins</div>

          <div>Level</div>

        </div>

        {/* PLAYERS */}
        <div className="
          flex
          flex-col
          gap-5
        ">

          {players.map((player) => (

            <div
              key={player.rank}
              className="
                grid
                grid-cols-5
                items-center
                bg-white/5
                border border-white/10
                rounded-3xl
                p-6
                backdrop-blur-xl
                hover:scale-[1.02]
                hover:bg-purple-600/10
                transition
                duration-300
                shadow-[0_0_20px_rgba(168,85,247,0.15)]
              "
            >

              {/* RANK */}
              <div className="
                text-3xl
                font-black
              ">

                {player.rank === 1 && "🥇"}
                {player.rank === 2 && "🥈"}
                {player.rank === 3 && "🥉"}

                {player.rank > 3 &&
                  `#${player.rank}`
                }

              </div>

              {/* PLAYER */}
              <div className="
                flex
                items-center
                gap-4
              ">

                {/* AVATAR */}
                <div className="
                  w-14
                  h-14
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                "></div>

                <div>

                  <h2 className="
                    text-2xl
                    font-black
                  ">

                    {player.name}

                  </h2>

                </div>

              </div>

              {/* XP */}
              <div className="
                text-xl
                font-bold
                text-purple-300
              ">

                {player.xp}

              </div>

              {/* WINS */}
              <div className="
                text-xl
                font-bold
                text-pink-300
              ">

                {player.wins}

              </div>

              {/* LEVEL */}
              <div>

                <div className="
                  inline-block
                  px-5
                  py-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  font-bold
                  text-lg
                ">

                  LVL {player.level}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}