"use client";

import { useState } from "react";

import {
  FaHome,
  FaGamepad,
  FaUsers,
  FaTrophy,
  FaComments,
  FaCog,
  FaBars,
} from "react-icons/fa";

export default function Sidebar() {

  const [open, setOpen] = useState(false);

  return (
    <>

      {/* TOP LEFT LOGO */}
      <div className="
        fixed
        top-5
        left-24
        z-[101]
      ">

        <h1 className="text-4xl font-black">

          <span className="text-white">
            Play
          </span>

          <span className="
            text-purple-500
            drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]
          ">
            Shoon
          </span>

        </h1>

        <p className="text-gray-400 text-sm">
          Play. Compete. Conquer.
        </p>

      </div>

      {/* HAMBURGER */}
      <button
        onClick={() => setOpen(!open)}
        className="
          fixed
          top-5
          left-5
          z-[102]
          bg-gradient-to-r
          from-purple-600
          to-pink-500
          hover:scale-105
          transition
          duration-300
          p-4
          rounded-2xl
          text-white
          text-2xl
          shadow-[0_0_25px_rgba(168,85,247,0.6)]
        "
      >
        <FaBars />
      </button>

      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`
          fixed
          inset-0
          bg-black/50
          backdrop-blur-sm
          z-40
          transition
          duration-500

          ${open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
          }
        `}
      />

      {/* SIDEBAR */}
      <aside
        className={`
          fixed
          top-0
          left-0
          h-screen
          w-[320px]
          bg-gradient-to-b
          from-[#0B1120]
          via-[#111827]
          to-[#0B1120]
          border-r
          border-white/10
          backdrop-blur-2xl
          p-6
          z-50
          flex
          flex-col
          justify-between
          transition-transform
          duration-500
          shadow-[0_0_50px_rgba(168,85,247,0.15)]

          ${open
            ? "translate-x-0"
            : "-translate-x-full"
          }
        `}
      >

        {/* MENU AREA */}
        <div className="mt-28">

          <nav className="flex flex-col gap-5">

            <SidebarItem
              icon={<FaHome />}
              text="Home"
            />

            <SidebarItem
              icon={<FaGamepad />}
              text="Games"
            />

            <SidebarItem
              icon={<FaUsers />}
              text="Friends"
            />

            <SidebarItem
              icon={<FaTrophy />}
              text="Tournaments"
            />

            <SidebarItem
              icon={<FaComments />}
              text="Chat"
            />

            <SidebarItem
              icon={<FaCog />}
              text="Settings"
            />

          </nav>

        </div>

        {/* PROFILE */}
        <div className="
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-5
          backdrop-blur-xl
        ">

          <div className="flex items-center gap-4">

            {/* AVATAR */}
            <div className="
              w-16
              h-16
              rounded-full
              bg-gradient-to-r
              from-purple-500
              to-blue-500
              shadow-[0_0_20px_rgba(168,85,247,0.6)]
            "></div>

            {/* INFO */}
            <div>

              <h3 className="font-bold text-2xl">
                Prashoon
              </h3>

              <p className="text-gray-400">
                Level 28 Gamer
              </p>

            </div>

          </div>

          {/* XP BAR */}
          <div className="mt-5">

            <div className="
              w-full
              h-3
              bg-gray-700
              rounded-full
              overflow-hidden
            ">

              <div className="
                w-[70%]
                h-full
                bg-gradient-to-r
                from-purple-500
                to-pink-500
              "></div>

            </div>

            <p className="text-gray-400 text-sm mt-2">
              70% XP Completed
            </p>

          </div>

        </div>

      </aside>

    </>
  );
}

function SidebarItem({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <button
      className="
        flex
        items-center
        gap-4
        px-6
        py-5
        rounded-3xl
        bg-white/5
        hover:bg-gradient-to-r
        hover:from-purple-600
        hover:to-pink-500
        transition
        duration-300
        text-xl
        font-medium
        hover:translate-x-2
        border
        border-white/5
      "
    >

      <span className="text-2xl">
        {icon}
      </span>

      {text}

    </button>
  );
}