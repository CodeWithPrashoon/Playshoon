"use client";

import { useState } from "react";

export default function MatchmakingPage() {

  const [searching, setSearching] =
    useState(false);

  const [foundMatch, setFoundMatch] =
    useState(false);

  const [opponent, setOpponent] =
    useState("");

  // FIND MATCH
  function findMatch() {

    setSearching(true);

    setFoundMatch(false);

    const players = [
      "Shadow",
      "Alex",
      "Rohan",
      "Ninja",
      "DragonX",
      "Ghost",
    ];

    setTimeout(() => {

      const randomPlayer =
        players[
          Math.floor(
            Math.random() *
            players.length
          )
        ];

      setOpponent(randomPlayer);

      setSearching(false);

      setFoundMatch(true);

    }, 3000);
  }

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0B1120]
      to-purple-950
      text-white
      flex
      flex-col
      items-center
      justify-center
      px-5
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

      {/* CARD */}
      <div className="
        relative
        z-10
        w-full
        max-w-2xl
        bg-white/5
        border border-white/10
        backdrop-blur-xl
        rounded-[40px]
        p-10
        text-center
        shadow-[0_0_40px_rgba(168,85,247,0.2)]
      ">

        {/* TITLE */}
        <h1 className="
          text-5xl
          md:text-6xl
          font-black
          mb-5
        ">

          Matchmaking

        </h1>

        <p className="
          text-gray-400
          text-xl
          mb-10
        ">

          Find players around the world 🌍

        </p>

        {/* SEARCHING */}
        {searching && (

          <div className="
            flex
            flex-col
            items-center
          ">

            <div className="
              w-40
              h-40
              rounded-full
              border-8
              border-purple-500
              border-t-pink-500
              animate-spin
              mb-8
            "></div>

            <h2 className="
              text-3xl
              font-black
              animate-pulse
            ">

              Finding Match...

            </h2>

          </div>
        )}

        {/* DEFAULT */}
        {!searching &&
          !foundMatch && (

          <button
            onClick={findMatch}
            className="
              px-12
              py-5
              rounded-3xl
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              text-2xl
              font-black
              hover:scale-105
              transition
              shadow-[0_0_30px_rgba(168,85,247,0.5)]
            "
          >

            Find Match 🎮

          </button>
        )}

        {/* MATCH FOUND */}
        {foundMatch && (

          <div className="
            animate-pulse
          ">

            <div className="
              text-8xl
              mb-6
            ">

              ⚔️

            </div>

            <h2 className="
              text-5xl
              font-black
              mb-4
            ">

              Match Found!

            </h2>

            <p className="
              text-2xl
              text-gray-300
              mb-8
            ">

              Opponent:
              {" "}

              <span className="
                text-pink-400
                font-black
              ">

                {opponent}

              </span>

            </p>

            <button
              className="
                px-10
                py-5
                rounded-3xl
                bg-gradient-to-r
                from-green-500
                to-emerald-600
                text-2xl
                font-black
                hover:scale-105
                transition
              "
            >

              Start Match 🚀

            </button>

          </div>
        )}

      </div>

    </main>
  );
}