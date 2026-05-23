"use client";

import { useEffect, useState } from "react";

export default function QuizBattle() {

  const questions = [

    {
      question:
        "Which language is used in React?",

      options: [
        "Python",
        "Java",
        "JavaScript",
        "C++",
      ],

      answer: "JavaScript",
    },

    {
      question:
        "Who created Next.js?",

      options: [
        "Google",
        "Meta",
        "Vercel",
        "Microsoft",
      ],

      answer: "Vercel",
    },

    {
      question:
        "Which hook manages state in React?",

      options: [
        "useData",
        "useState",
        "useEffect",
        "useFetch",
      ],

      answer: "useState",
    },

    {
      question:
        "Which company owns TypeScript?",

      options: [
        "Microsoft",
        "Google",
        "Apple",
        "Amazon",
      ],

      answer: "Microsoft",
    },

  ];

  const [currentQuestion,
    setCurrentQuestion] = useState(0);

  const [score, setScore] =
    useState(0);

  const [selectedAnswer,
    setSelectedAnswer] =
    useState("");

  const [showResult,
    setShowResult] =
    useState(false);

  const [timeLeft,
    setTimeLeft] =
    useState(15);

  // TIMER
  useEffect(() => {

    if (showResult) return;

    if (timeLeft === 0) {

      handleNext();

      return;
    }

    const timer = setTimeout(() => {

      setTimeLeft(prev => prev - 1);

    }, 1000);

    return () => clearTimeout(timer);

  }, [timeLeft, showResult]);

  // SELECT ANSWER
  function selectAnswer(
    option: string
  ) {

    setSelectedAnswer(option);

    if (
      option ===
      questions[currentQuestion]
        .answer
    ) {

      setScore(prev => prev + 1);
    }
  }

  // NEXT QUESTION
  function handleNext() {

    if (
      currentQuestion + 1 <
      questions.length
    ) {

      setCurrentQuestion(prev => prev + 1);

      setSelectedAnswer("");

      setTimeLeft(15);

    } else {

      setShowResult(true);
    }
  }

  // RESTART
  function restartQuiz() {

    setCurrentQuestion(0);

    setScore(0);

    setSelectedAnswer("");

    setShowResult(false);

    setTimeLeft(15);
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
      items-center
      justify-center
      px-5
      py-10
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

      {/* RESULT */}
      {showResult ? (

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

          <div className="
            text-8xl
            mb-6
          ">

            🏆

          </div>

          <h1 className="
            text-5xl
            font-black
            mb-5
          ">

            Quiz Finished

          </h1>

          <p className="
            text-3xl
            text-purple-300
            mb-8
          ">

            Score:
            {" "}
            {score}
            /
            {questions.length}

          </p>

          <button
            onClick={restartQuiz}
            className="
              px-10
              py-5
              rounded-3xl
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              text-2xl
              font-black
              hover:scale-105
              transition
            "
          >

            Play Again 🎮

          </button>

        </div>

      ) : (

        <div className="
          relative
          z-10
          w-full
          max-w-3xl
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-[40px]
          p-10
          shadow-[0_0_40px_rgba(168,85,247,0.2)]
        ">

          {/* TOP */}
          <div className="
            flex
            flex-wrap
            justify-between
            gap-5
            mb-10
          ">

            <div>

              <h1 className="
                text-4xl
                md:text-5xl
                font-black
              ">

                Quiz Battle

              </h1>

              <p className="
                text-gray-400
                mt-2
              ">

                Question
                {" "}
                {currentQuestion + 1}
                /
                {questions.length}

              </p>

            </div>

            {/* TIMER */}
            <div className="
              w-24
              h-24
              rounded-full
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              flex
              items-center
              justify-center
              text-3xl
              font-black
              shadow-[0_0_30px_rgba(168,85,247,0.4)]
            ">

              {timeLeft}

            </div>

          </div>

          {/* QUESTION */}
          <h2 className="
            text-3xl
            md:text-4xl
            font-black
            mb-10
          ">

            {
              questions[currentQuestion]
                .question
            }

          </h2>

          {/* OPTIONS */}
          <div className="
            flex
            flex-col
            gap-5
          ">

            {
              questions[currentQuestion]
                .options
                .map((option, index) => (

              <button
                key={index}
                onClick={() =>
                  selectAnswer(option)
                }
                disabled={
                  !!selectedAnswer
                }
                className={`
                  p-5
                  rounded-3xl
                  text-left
                  text-xl
                  font-bold
                  border
                  transition
                  duration-300

                  ${
                    selectedAnswer === option
                      ? option ===
                        questions[currentQuestion]
                          .answer
                        ? `
                          bg-green-500/20
                          border-green-500
                        `
                        : `
                          bg-red-500/20
                          border-red-500
                        `
                      : `
                        bg-white/5
                        border-white/10
                        hover:bg-purple-600/10
                      `
                  }
                `}
              >

                {option}

              </button>

            ))}

          </div>

          {/* NEXT BUTTON */}
          {selectedAnswer && (

            <button
              onClick={handleNext}
              className="
                mt-10
                w-full
                py-5
                rounded-3xl
                bg-gradient-to-r
                from-purple-600
                to-pink-500
                text-2xl
                font-black
                hover:scale-[1.02]
                transition
              "
            >

              Next Question 🚀

            </button>
          )}

        </div>
      )}

    </main>
  );
}