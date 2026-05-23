"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="
      px-6
      md:px-10
      py-16
      relative
      z-10
    ">

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
          bg-gradient-to-r
          from-purple-900/90
          to-blue-900/90
          rounded-[40px]
          p-8
          md:p-14
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          shadow-[0_0_50px_rgba(168,85,247,0.4)]
          backdrop-blur-xl
          border border-white/10
          overflow-hidden
          relative
        "
      >

        {/* HERO TEXT */}
        <div className="max-w-2xl z-10">

          <h1 className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
          ">

            WELCOME TO

            <br />

            <span className="
              text-transparent
              bg-clip-text
              bg-gradient-to-r
              from-pink-400
              to-purple-500
            ">
              PLAYSHOON!
            </span>

          </h1>

          <p className="
            mt-6
            text-gray-300
            text-lg
            md:text-2xl
          ">
            Your ultimate destination
            for endless games &
            multiplayer fun.
          </p>

          {/* BUTTONS */}
          <div className="
            flex
            flex-wrap
            gap-5
            mt-10
          ">

            <button className="
              bg-purple-600
              hover:bg-purple-700
              hover:scale-105
              active:scale-95
              transition
              duration-300
              px-8
              py-4
              rounded-2xl
              text-lg
              font-bold
              glow
            ">
              Explore Games
            </button>

            <button className="
              border border-purple-500
              hover:bg-purple-600/20
              hover:scale-105
              active:scale-95
              transition
              duration-300
              px-8
              py-4
              rounded-2xl
              text-lg
              font-bold
            ">
              Create Room
            </button>

          </div>

        </div>

        {/* ICON */}
        <div className="
          hidden
          md:flex
          justify-center
          items-center
          relative
        ">

          <img
            src="https://cdn-icons-png.flaticon.com/512/686/686589.png"
            className="
              w-72
              floating
              opacity-90
            "
          />

        </div>

      </motion.div>

    </section>
  );
}