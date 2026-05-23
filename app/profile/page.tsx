"use client";

export default function ProfilePage() {

  const achievements = [
    "🏆 100 Wins",
    "🔥 Win Streak x10",
    "🎮 Multiplayer Master",
    "⚡ Speed Champion",
    "👑 Top 10 Player",
  ];

  const recentGames = [
    {
      game: "Tic Tac Toe",
      result: "Victory",
    },

    {
      game: "Quiz Battle",
      result: "Defeat",
    },

    {
      game: "Snake Game",
      result: "Victory",
    },

    {
      game: "Rock Paper Scissors",
      result: "Victory",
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

      {/* BACKGROUND GLOW */}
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

      {/* PROFILE CARD */}
      <div className="
        max-w-6xl
        mx-auto
        relative
        z-10
      ">

        <div className="
          bg-white/5
          border border-white/10
          rounded-[40px]
          p-10
          backdrop-blur-xl
          shadow-[0_0_30px_rgba(168,85,247,0.2)]
        ">

          {/* TOP SECTION */}
          <div className="
            flex
            flex-col
            md:flex-row
            gap-10
            items-center
            md:items-start
          ">

            {/* AVATAR */}
            <div className="
              w-40
              h-40
              rounded-full
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              shadow-[0_0_40px_rgba(168,85,247,0.5)]
            "></div>

            {/* INFO */}
            <div className="flex-1">

              <div className="
                flex
                flex-wrap
                gap-4
                items-center
              ">

                <h1 className="
                  text-5xl
                  font-black
                ">

                  Prashoon

                </h1>

                <div className="
                  px-5
                  py-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  font-bold
                  text-lg
                ">

                  Level 28

                </div>

              </div>

              <p className="
                text-gray-400
                text-xl
                mt-5
              ">

                Competitive gamer 🎮
                Multiplayer champion ⚡
                Future gaming startup founder 🚀

              </p>

              {/* STATS */}
              <div className="
                grid
                grid-cols-2
                md:grid-cols-4
                gap-5
                mt-10
              ">

                <div className="
                  bg-white/5
                  rounded-3xl
                  p-5
                  text-center
                ">

                  <h2 className="
                    text-4xl
                    font-black
                    text-purple-400
                  ">

                    245

                  </h2>

                  <p className="
                    text-gray-400
                    mt-2
                  ">

                    Wins

                  </p>

                </div>

                <div className="
                  bg-white/5
                  rounded-3xl
                  p-5
                  text-center
                ">

                  <h2 className="
                    text-4xl
                    font-black
                    text-pink-400
                  ">

                    34

                  </h2>

                  <p className="
                    text-gray-400
                    mt-2
                  ">

                    Tournaments

                  </p>

                </div>

                <div className="
                  bg-white/5
                  rounded-3xl
                  p-5
                  text-center
                ">

                  <h2 className="
                    text-4xl
                    font-black
                    text-blue-400
                  ">

                    9820

                  </h2>

                  <p className="
                    text-gray-400
                    mt-2
                  ">

                    XP

                  </p>

                </div>

                <div className="
                  bg-white/5
                  rounded-3xl
                  p-5
                  text-center
                ">

                  <h2 className="
                    text-4xl
                    font-black
                    text-green-400
                  ">

                    89%

                  </h2>

                  <p className="
                    text-gray-400
                    mt-2
                  ">

                    Win Rate

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ACHIEVEMENTS */}
          <div className="mt-16">

            <h2 className="
              text-4xl
              font-black
              mb-8
            ">

              Achievements

            </h2>

            <div className="
              grid
              md:grid-cols-2
              gap-5
            ">

              {achievements.map(
                (achievement, index) => (

                <div
                  key={index}
                  className="
                    bg-white/5
                    border border-white/10
                    rounded-3xl
                    p-6
                    text-xl
                    font-bold
                    hover:bg-purple-600/10
                    transition
                  "
                >

                  {achievement}

                </div>

              ))}

            </div>

          </div>

          {/* RECENT MATCHES */}
          <div className="mt-16">

            <h2 className="
              text-4xl
              font-black
              mb-8
            ">

              Recent Matches

            </h2>

            <div className="
              flex
              flex-col
              gap-5
            ">

              {recentGames.map(
                (match, index) => (

                <div
                  key={index}
                  className="
                    flex
                    items-center
                    justify-between
                    bg-white/5
                    border border-white/10
                    rounded-3xl
                    p-6
                    hover:bg-purple-600/10
                    transition
                  "
                >

                  <h2 className="
                    text-2xl
                    font-bold
                  ">

                    {match.game}

                  </h2>

                  <div className={`
                    px-5
                    py-2
                    rounded-2xl
                    font-bold

                    ${match.result === "Victory"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                    }
                  `}>

                    {match.result}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}