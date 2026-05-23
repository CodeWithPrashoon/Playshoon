"use client";

export default function TournamentsPage() {

  const tournaments = [

    {
      title: "PlayShoon Championship",
      game: "Tic Tac Toe",
      prize: "$500",
      players: "128/256",
      status: "Live",
    },

    {
      title: "Ultimate Quiz Battle",
      game: "Quiz Battle",
      prize: "$300",
      players: "64/128",
      status: "Upcoming",
    },

    {
      title: "Snake Masters",
      game: "Snake Game",
      prize: "$150",
      players: "45/100",
      status: "Registration Open",
    },

    {
      title: "Rock Paper Clash",
      game: "Rock Paper Scissors",
      prize: "$100",
      players: "90/100",
      status: "Almost Full",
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

      {/* HEADER */}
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

          Tournaments

        </h1>

        <p className="
          text-gray-400
          text-xl
        ">

          Compete & Become Champion 🏆

        </p>

      </div>

      {/* TOURNAMENTS */}
      <div className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-8
        relative
        z-10
      ">

        {tournaments.map(
          (tournament, index) => (

          <div
            key={index}
            className="
              bg-white/5
              border border-white/10
              rounded-[35px]
              p-8
              backdrop-blur-xl
              hover:scale-[1.02]
              hover:bg-purple-600/10
              transition
              duration-300
              shadow-[0_0_25px_rgba(168,85,247,0.15)]
            "
          >

            {/* STATUS */}
            <div className="
              flex
              justify-between
              items-center
              mb-6
            ">

              <div className={`
                px-4
                py-2
                rounded-2xl
                text-sm
                font-bold

                ${tournament.status === "Live"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-purple-500/20 text-purple-300"
                }
              `}>

                {tournament.status}

              </div>

              <div className="
                text-pink-400
                font-black
                text-xl
              ">

                {tournament.prize}

              </div>

            </div>

            {/* TITLE */}
            <h2 className="
              text-4xl
              font-black
              mb-4
            ">

              {tournament.title}

            </h2>

            {/* GAME */}
            <p className="
              text-gray-300
              text-xl
              mb-6
            ">

              🎮 {tournament.game}

            </p>

            {/* PLAYERS */}
            <div className="
              mb-6
            ">

              <div className="
                flex
                justify-between
                mb-2
                text-gray-400
              ">

                <span>Players Joined</span>

                <span>
                  {tournament.players}
                </span>

              </div>

              <div className="
                w-full
                h-4
                bg-black/30
                rounded-full
                overflow-hidden
              ">

                <div className="
                  h-full
                  w-[70%]
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                  rounded-full
                "></div>

              </div>

            </div>

            {/* BUTTONS */}
            <div className="
              flex
              gap-4
            ">

              <button className="
                flex-1
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-purple-600
                to-pink-500
                font-bold
                text-lg
                hover:scale-105
                transition
              ">

                Join Tournament

              </button>

              <button className="
                px-6
                py-4
                rounded-2xl
                bg-white/10
                border border-white/10
                hover:bg-white/20
                transition
                font-bold
              ">

                Info

              </button>

            </div>

          </div>

        ))}

      </div>

    </main>
  );
}