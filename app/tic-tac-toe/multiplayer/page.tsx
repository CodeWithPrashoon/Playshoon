"use client";

import { useEffect, useState } from "react";

import io from "socket.io-client";

import Confetti from "react-confetti";

const socket = io("http://localhost:5000");

export default function MultiplayerGame() {

  const [roomId, setRoomId] =
    useState("");

  const [joined, setJoined] =
    useState(false);

  const [playerRole, setPlayerRole] =
    useState("");

  const [board, setBoard] = useState(
    Array(9).fill("")
  );

  const [turn, setTurn] =
    useState("X");

  const [winner, setWinner] =
    useState("");

  const [showCelebration, setShowCelebration] =
    useState(false);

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

  // CREATE ROOM
  function createRoom() {

    if (!roomId) return;

    socket.emit("create-room", roomId);

    setJoined(true);
  }

  // JOIN ROOM
  function joinRoom() {

    if (!roomId) return;

    socket.emit("join-room", roomId);

    setJoined(true);
  }

  // HANDLE MOVE
  function handleMove(index: number) {

    if (
      board[index] !== "" ||
      turn !== playerRole ||
      winner
    ) {
      return;
    }

    socket.emit("make-move", {
      roomId,
      index,
      player: playerRole,
    });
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

        setWinner(currentBoard[a]);

        setShowCelebration(true);

        return;
      }
    }

    // DRAW
    if (
      !currentBoard.includes("")
    ) {

      setWinner("DRAW");
    }
  }

  // RESET GAME
  function resetGame() {

    window.location.reload();
  }

  // SOCKET EVENTS
  useEffect(() => {

    socket.on(
      "player-role",
      (role) => {

        setPlayerRole(role);
      }
    );

    socket.on(
      "start-game",
      (boardData) => {

        setBoard(boardData);
      }
    );

    socket.on(
      "update-board",
      (updatedBoard) => {

        setBoard(updatedBoard);

        checkWinner(updatedBoard);

        setTurn(prev =>
          prev === "X"
            ? "O"
            : "X"
        );
      }
    );

    return () => {

      socket.off("player-role");

      socket.off("start-game");

      socket.off("update-board");
    };

  }, []);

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

            {/* TEXT */}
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
                : "Champion Victory 🎮"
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
        text-5xl
        md:text-7xl
        font-black
        mb-10
        z-10
        text-center
      ">

        Multiplayer Tic Tac Toe

      </h1>

      {/* ROOM JOIN */}
      {!joined && (

        <div className="
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-3xl
          p-10
          flex
          flex-col
          gap-5
          w-full
          max-w-md
          z-10
        ">

          <input
            type="text"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) =>
              setRoomId(e.target.value)
            }
            className="
              px-5
              py-4
              rounded-2xl
              bg-black/30
              border border-white/10
              outline-none
              text-lg
            "
          />

          <button
            onClick={createRoom}
            className="
              py-4
              rounded-2xl
              bg-purple-600
              hover:bg-purple-700
              transition
              text-xl
              font-bold
            "
          >

            Create Room

          </button>

          <button
            onClick={joinRoom}
            className="
              py-4
              rounded-2xl
              bg-pink-600
              hover:bg-pink-700
              transition
              text-xl
              font-bold
            "
          >

            Join Room

          </button>

        </div>
      )}

      {/* GAME */}
      {joined && (

        <>

          {/* INFO */}
          <div className="
            mb-8
            text-center
            z-10
          ">

            <h2 className="
              text-3xl
              font-black
            ">

              You are:
              {" "}

              <span className="
                text-purple-400
              ">
                {playerRole}
              </span>

            </h2>

            <p className="
              text-gray-400
              mt-2
              text-xl
            ">

              {winner
                ? winner === "DRAW"
                  ? "Game Draw"
                  : `${winner} Won The Match`
                : `Current Turn: ${turn}`
              }

            </p>

          </div>

          {/* BOARD */}
          <div className="
            grid
            grid-cols-3
            gap-5
            z-10
          ">

            {board.map(
              (cell, index) => (

              <button
                key={index}
                onClick={() =>
                  handleMove(index)
                }
                className="
                  w-28
                  h-28
                  md:w-36
                  md:h-36
                  rounded-3xl
                  bg-white/5
                  border border-white/10
                  text-6xl
                  font-black
                  hover:bg-purple-600/20
                  hover:scale-105
                  transition
                  duration-300
                  backdrop-blur-xl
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

        </>
      )}

    </main>
  );
}