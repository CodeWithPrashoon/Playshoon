"use client";

import { useState } from "react";

const players = [
  {
    name: "Red",
    color: "bg-red-500",
    text: "text-red-400",
  },

  {
    name: "Blue",
    color: "bg-blue-500",
    text: "text-blue-400",
  },

  {
    name: "Green",
    color: "bg-green-500",
    text: "text-green-400",
  },

  {
    name: "Yellow",
    color: "bg-yellow-400",
    text: "text-yellow-300",
  },
];

export default function LudoGame() {

  const [currentPlayer,
    setCurrentPlayer] =
    useState(0);

  const [dice,
    setDice] =
    useState(1);

  const [positions,
    setPositions] =
    useState([0,0,0,0]);

  const [message,
    setMessage] =
    useState("");

  // ROLL DICE
  function rollDice() {

    const random =
      Math.floor(
        Math.random() * 6
      ) + 1;

    setDice(random);

    const updated =
      [...positions];

    updated[currentPlayer] += random;

    // LIMIT
    if (
      updated[currentPlayer] > 56
    ) {

      updated[currentPlayer] = 56;
    }

    setPositions(updated);

    // WINNER
    if (
      updated[currentPlayer] === 56
    ) {

      setMessage(
        `${players[currentPlayer].name} Wins 🏆`
      );

      return;
    }

    // NEXT PLAYER
    setCurrentPlayer(
      (prev) =>
        (prev + 1) % 4
    );
  }

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0B1120]
      to-purple-950
      text-white
      px-5
      py-10
      relative
      overflow-hidden
      flex
      flex-col
      items-center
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
      <h1 className="
        text-5xl
        md:text-7xl
        font-black
        mb-10
        relative
        z-10
      ">

        Ludo Game

      </h1>

      {/* STATUS */}
      <div className="
        relative
        z-10
        text-center
        mb-10
      ">

        <h2 className={`
          text-3xl
          font-black
          ${players[currentPlayer].text}
        `}>

          {players[currentPlayer].name}
          {" "}
          Turn

        </h2>

        <p className="
          text-gray-400
          mt-2
          text-xl
        ">

          Roll the dice 🎲

        </p>

      </div>

      {/* BOARD */}
      <div className="
        relative
        z-10
        grid
        grid-cols-2
        gap-8
        mb-10
      ">

        {players.map(
          (player, index) => (

          <div
            key={index}
            className="
              w-40
              h-40
              rounded-[35px]
              bg-white/5
              border border-white/10
              backdrop-blur-xl
              flex
              flex-col
              items-center
              justify-center
              shadow-[0_0_20px_rgba(168,85,247,0.15)]
            "
          >

            {/* TOKEN */}
            <div className={`
              w-16
              h-16
              rounded-full
              ${player.color}
              shadow-[0_0_20px_rgba(255,255,255,0.3)]
            `}></div>

            {/* NAME */}
            <h2 className={`
              text-2xl
              font-black
              mt-4
              ${player.text}
            `}>

              {player.name}

            </h2>

            {/* POSITION */}
            <p className="
              text-gray-300
              mt-2
            ">

              Position:
              {" "}
              {positions[index]}
              /56

            </p>

          </div>

        ))}

      </div>

      {/* DICE */}
      <div className="
        relative
        z-10
        flex
        flex-col
        items-center
      ">

        <div className="
          w-32
          h-32
          rounded-[30px]
          bg-gradient-to-r
          from-purple-600
          to-pink-500
          flex
          items-center
          justify-center
          text-6xl
          font-black
          shadow-[0_0_30px_rgba(168,85,247,0.4)]
          mb-6
        ">

          {dice}

        </div>

        <button
          onClick={rollDice}
          disabled={!!message}
          className="
            px-10
            py-5
            rounded-3xl
            bg-white/10
            border border-white/10
            text-2xl
            font-black
            hover:bg-white/20
            hover:scale-105
            transition
          "
        >

          Roll Dice 🎲

        </button>

      </div>

      {/* WIN MESSAGE */}
      {message && (

        <div className="
          fixed
          inset-0
          bg-black/70
          backdrop-blur-md
          flex
          items-center
          justify-center
          z-50
        ">

          <div className="
            bg-gradient-to-br
            from-purple-700
            to-pink-600
            p-10
            rounded-[40px]
            text-center
            max-w-md
            w-full
          ">

            <div className="
              text-8xl
              mb-6
            ">

              🏆

            </div>

            <h2 className="
              text-5xl
              font-black
              mb-5
            ">

              {message}

            </h2>

            <button
              onClick={() =>
                window.location.reload()
              }
              className="
                px-8
                py-4
                rounded-3xl
                bg-white
                text-black
                text-xl
                font-black
                hover:scale-105
                transition
              "
            >

              Play Again

            </button>

          </div>

        </div>
      )}

    </main>
  );
}