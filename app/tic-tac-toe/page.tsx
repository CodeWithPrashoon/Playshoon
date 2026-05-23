"use client";

import { useState } from "react";
import Confetti from "react-confetti";

export default function TicTacToe() {

  // BOARD
  const [board, setBoard] = useState(
    Array(9).fill("")
  );

  // TURN
  const [xTurn, setXTurn] = useState(true);

  // WINNER
  const [winner, setWinner] = useState("");

  // CELEBRATION
  const [showCelebration, setShowCelebration] =
    useState(false);

  // SCORES
  const [xScore, setXScore] = useState(0);

  const [oScore, setOScore] = useState(0);

  const [draws, setDraws] = useState(0);

  // GAME MODE
  const [gameMode, setGameMode] =
    useState("PVP");

  // WINNING COMBINATIONS
  const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6],
  ];

  // HANDLE CLICK
  function handleClick(index: number) {

    // STOP IF FILLED OR GAME ENDED
    if (
      board[index] !== "" ||
      winner ||
      (!xTurn && gameMode === "AI")
    ) {
      return;
    }

    const updatedBoard = [...board];

    updatedBoard[index] = xTurn ? "X" : "O";

    setBoard(updatedBoard);

    const gameEnded =
      checkWinner(updatedBoard);

    // AI MODE
    if (
      gameMode === "AI" &&
      !gameEnded
    ) {

      setXTurn(false);

      aiMove(updatedBoard);

    } else {

      setXTurn(!xTurn);

    }
  }

  // AI MOVE
  function aiMove(currentBoard: string[]) {

    let emptyCells = [];

    for (
      let i = 0;
      i < currentBoard.length;
      i++
    ) {

      if (currentBoard[i] === "") {
        emptyCells.push(i);
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    // RANDOM MOVE
    const randomIndex =
      emptyCells[
        Math.floor(
          Math.random() *
          emptyCells.length
        )
      ];

    const updatedBoard = [...currentBoard];

    updatedBoard[randomIndex] = "O";

    setTimeout(() => {

      setBoard(updatedBoard);

      checkWinner(updatedBoard);

      setXTurn(true);

    }, 500);
  }

  // CHECK WINNER
  function checkWinner(
    currentBoard: string[]
  ) {

    for (
      let combo of winningCombinations
    ) {

      const [a, b, c] = combo;

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {

        // WINNER
        setWinner(currentBoard[a]);

        // CELEBRATION
        setShowCelebration(true);

        // SCORE UPDATE
        if (currentBoard[a] === "X") {

          setXScore(prev => prev + 1);

        } else {

          setOScore(prev => prev + 1);

        }

        return true;
      }
    }

    // DRAW
    if (
      !currentBoard.includes("")
    ) {

      setWinner("DRAW");

      setDraws(prev => prev + 1);

      return true;
    }

    return false;
  }

  // RESET GAME
  function resetGame() {

    setBoard(Array(9).fill(""));

    setWinner("");

    setShowCelebration(false);

    setXTurn(true);
  }

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br
      from-[#050816]
      via-[#0B1120]
      to-purple-950
      flex
      flex-col
      items-center
      justify-center
      text-white
      px-5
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

      {/* CONFETTI */}
      {showCelebration &&
        winner !== "DRAW" && (
        <Confetti />
      )}

      {/* WIN POPUP */}
      {winner && (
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
            shadow-[0_0_60px_rgba(168,85,247,0.7)]
            animate-pulse
            max-w-md
            w-full
          ">

            {/* TROPHY */}
            <div className="
              text-8xl
              mb-6
            ">
              {winner === "DRAW"
                ? "🤝"
                : "🏆"
              }
            </div>

            {/* WIN TEXT */}
            <h2 className="
              text-5xl
              font-black
              mb-4
            ">

              {winner === "DRAW"
                ? "MATCH DRAW"
                : `${winner} WINS!`
              }

            </h2>

            <p className="
              text-xl
              text-gray-200
            ">

              {winner === "DRAW"
                ? "Both Players Played Well 🎮"
                : "Amazing Move Champion 🎮"
              }

            </p>

            {/* BUTTON */}
            <button
              onClick={resetGame}
              className="
                mt-8
                px-8
                py-4
                rounded-2xl
                bg-white
                text-black
                font-bold
                text-xl
                hover:scale-105
                transition
              "
            >

              Play Again

            </button>

          </div>

        </div>
      )}

      {/* TITLE */}
      <h1 className="
        text-6xl
        md:text-7xl
        font-black
        mb-5
        z-10
      ">

        Tic Tac Toe

      </h1>

      {/* GAME MODE */}
      <div className="
        flex
        gap-5
        mb-8
        z-10
        flex-wrap
        justify-center
      ">

        {/* PVP */}
        <button
          onClick={() => {
            resetGame();
            setGameMode("PVP");
          }}
          className={`
            px-8
            py-4
            rounded-2xl
            font-bold
            text-lg
            transition
            hover:scale-105

            ${gameMode === "PVP"
              ? "bg-purple-600"
              : "bg-white/10"
            }
          `}
        >

          Player vs Player

        </button>

        {/* AI */}
        <button
          onClick={() => {
            resetGame();
            setGameMode("AI");
          }}
          className={`
            px-8
            py-4
            rounded-2xl
            font-bold
            text-lg
            transition
            hover:scale-105

            ${gameMode === "AI"
              ? "bg-pink-600"
              : "bg-white/10"
            }
          `}
        >

          Play vs AI 🤖

        </button>

      </div>

      {/* SCOREBOARD */}
      <div className="
        flex
        gap-5
        mb-10
        flex-wrap
        justify-center
        z-10
      ">

        {/* X */}
        <div className="
          bg-pink-500/20
          border border-pink-500/30
          rounded-3xl
          px-8
          py-5
          text-center
          min-w-[140px]
          backdrop-blur-xl
        ">

          <h2 className="
            text-2xl
            font-black
            text-pink-400
          ">
            X
          </h2>

          <p className="
            text-4xl
            font-black
            mt-2
          ">
            {xScore}
          </p>

        </div>

        {/* DRAW */}
        <div className="
          bg-white/10
          border border-white/10
          rounded-3xl
          px-8
          py-5
          text-center
          min-w-[140px]
          backdrop-blur-xl
        ">

          <h2 className="
            text-2xl
            font-black
          ">
            Draw
          </h2>

          <p className="
            text-4xl
            font-black
            mt-2
          ">
            {draws}
          </p>

        </div>

        {/* O */}
        <div className="
          bg-blue-500/20
          border border-blue-500/30
          rounded-3xl
          px-8
          py-5
          text-center
          min-w-[140px]
          backdrop-blur-xl
        ">

          <h2 className="
            text-2xl
            font-black
            text-blue-400
          ">
            O
          </h2>

          <p className="
            text-4xl
            font-black
            mt-2
          ">
            {oScore}
          </p>

        </div>

      </div>

      {/* STATUS */}
      <p className="
        text-2xl
        text-gray-300
        mb-10
        z-10
      ">

        {winner
          ? winner === "DRAW"
            ? "Game Draw"
            : `Winner: ${winner}`
          : gameMode === "AI"
            ? xTurn
              ? "Your Turn (X)"
              : "AI Thinking..."
            : `Turn: ${xTurn ? "X" : "O"}`
        }

      </p>

      {/* BOARD */}
      <div className="
        grid
        grid-cols-3
        gap-5
        z-10
      ">

        {board.map((cell, index) => (

          <button
            key={index}
            onClick={() =>
              handleClick(index)
            }
            className="
              w-28
              h-28
              md:w-36
              md:h-36
              rounded-3xl
              bg-white/5
              border
              border-white/10
              backdrop-blur-xl
              text-5xl
              md:text-6xl
              font-black
              hover:bg-purple-600/20
              hover:scale-105
              transition
              duration-300
              shadow-[0_0_20px_rgba(168,85,247,0.2)]
            "
          >

            <span className={`
              ${cell === "X"
                ? "text-pink-400"
                : "text-blue-400"
              }
            `}>
              {cell}
            </span>

          </button>

        ))}

      </div>

      {/* RESET */}
      <button
        onClick={resetGame}
        className="
          mt-10
          px-10
          py-4
          rounded-2xl
          bg-gradient-to-r
          from-purple-600
          to-pink-500
          hover:scale-105
          transition
          duration-300
          text-xl
          font-bold
          shadow-[0_0_30px_rgba(168,85,247,0.5)]
          z-10
        "
      >

        Restart Game

      </button>

    </main>
  );
}