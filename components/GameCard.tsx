"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
};

export default function GameCard({
  title,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      transition={{ duration: 0.3 }}
      className="
      bg-[#111827]/80
      backdrop-blur-xl
      rounded-3xl
      overflow-hidden
      border border-white/10
      hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]
      transition
      duration-300
    "
    >

      {/* IMAGE AREA */}
      <div className="
      h-48
      bg-gradient-to-br
      from-purple-700
      to-blue-700
      flex
      items-center
      justify-center
      text-center
      p-5
    ">

        <h3 className="text-3xl font-black">
          {title}
        </h3>

      </div>

      {/* CONTENT */}
      <div className="p-5">

        <p className="text-gray-400">
          Multiplayer Gaming Experience
        </p>

        <button className="
        mt-5
        w-full
        bg-purple-600
        hover:bg-purple-700
        hover:scale-105
        active:scale-95
        transition
        duration-300
        py-3
        rounded-xl
        font-bold
      ">
          Play Now
        </button>

      </div>

    </motion.div>
  );
}