"use client";

import { useEffect, useState } from "react";

const BOARD_SIZE = 20;

const INITIAL_SNAKE = [
  { x: 10, y: 10 },
];

const INITIAL_FOOD = {
  x: 5,
  y: 5,
};

export default function SnakeGame() {

  const [snake, setSnake] =
    useState(INITIAL_SNAKE);

  const [food, setFood] =
    useState(INITIAL_FOOD);

  const [direction, setDirection] =
    useState("RIGHT");

  const [gameOver, setGameOver] =
    useState(false);

  const [score, setScore] =
    useState(0);

  // MOVE SNAKE
  useEffect(() => {

    if (gameOver) return;

    const interval = setInterval(() => {

      moveSnake();

    }, 150);

    return () => clearInterval(interval);

  }, [snake, direction, gameOver]);

  // KEYBOARD CONTROLS
  useEffect(() => {

    const handleKeyDown = (
      e: KeyboardEvent
    ) => {

      switch (e.key) {

        case "ArrowUp":
          if (direction !== "DOWN")
            setDirection("UP");
          break;

        case "ArrowDown":
          if (direction !== "UP")
            setDirection("DOWN");
          break;

        case "ArrowLeft":
          if (direction !== "RIGHT")
            setDirection("LEFT");
          break;

        case "ArrowRight":
          if (direction !== "LEFT")
            setDirection("RIGHT");
          break;
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, [direction]);

  // MOVE FUNCTION
  function moveSnake() {

    const newSnake = [...snake];

    const head = {
      ...newSnake[0],
    };

    switch (direction) {

      case "UP":
        head.y -= 1;
        break;

      case "DOWN":
        head.y += 1;
        break;

      case "LEFT":
        head.x -= 1;
        break;

      case "RIGHT":
        head.x += 1;
        break;
    }

    // WALL COLLISION
    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= BOARD_SIZE ||
      head.y >= BOARD_SIZE
    ) {

      setGameOver(true);

      return;
    }

    // SELF COLLISION
    for (let segment of newSnake) {

      if (
        segment.x === head.x &&
        segment.y === head.y
      ) {

        setGameOver(true);

        return;
      }
    }

    newSnake.unshift(head);

    // EAT FOOD
    if (
      head.x === food.x &&
      head.y === food.y
    ) {

      setScore(prev => prev + 1);

      generateFood();

    } else {

      newSnake.pop();
    }

    setSnake(newSnake);
  }

  // FOOD GENERATOR
  function generateFood() {

    setFood({
      x: Math.floor(
        Math.random() * BOARD_SIZE
      ),

      y: Math.floor(
        Math.random() * BOARD_SIZE
      ),
    });
  }

  // RESET
  function resetGame() {

    setSnake(INITIAL_SNAKE);

    setFood(INITIAL_FOOD);

    setDirection("RIGHT");

    setGameOver(false);

    setScore(0);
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
      p-5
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
      <h1 className="
        text-6xl
        md:text-7xl
        font-black
        mb-5
        relative
        z-10
      ">

        Snake Game

      </h1>

      {/* SCORE */}
      <div className="
        text-2xl
        font-bold
        mb-8
        text-green-400
        relative
        z-10
      ">

        Score: {score}

      </div>

      {/* BOARD */}
      <div className="
        grid
        relative
        z-10
        border-4
        border-purple-500
        rounded-3xl
        overflow-hidden
        shadow-[0_0_40px_rgba(168,85,247,0.3)]
      "
      style={{
        gridTemplateColumns:
          `repeat(${BOARD_SIZE}, 20px)`
      }}
      >

        {Array.from({
          length: BOARD_SIZE *
            BOARD_SIZE
        }).map((_, index) => {

          const x =
            index % BOARD_SIZE;

          const y =
            Math.floor(
              index / BOARD_SIZE
            );

          const isSnake =
            snake.some(
              segment =>
                segment.x === x &&
                segment.y === y
            );

          const isFood =
            food.x === x &&
            food.y === y;

          return (

            <div
              key={index}
              className={`
                w-5
                h-5
                border
                border-black/20

                ${isSnake
                  ? `
                    bg-gradient-to-r
                    from-purple-500
                    to-pink-500
                  `
                  : ""
                }

                ${isFood
                  ? "bg-green-400"
                  : ""
                }
              `}
            ></div>
          );
        })}

      </div>

      {/* GAME OVER */}
      {gameOver && (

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
            max-w-md
            w-full
          ">

            <div className="
              text-8xl
              mb-6
            ">

              🐍

            </div>

            <h2 className="
              text-5xl
              font-black
              mb-4
            ">

              Game Over

            </h2>

            <p className="
              text-2xl
              text-gray-200
            ">

              Final Score:
              {" "}
              {score}

            </p>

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

    </main>
  );
}