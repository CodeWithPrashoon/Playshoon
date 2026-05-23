export default function Navbar() {
  return (
    <nav className="
      flex
      items-center
      justify-end
      px-10
      py-5
      border-b
      border-white/10
      backdrop-blur-xl
      bg-white/5
      sticky
      top-0
      z-40
    ">

      <div className="
        hidden
        md:flex
        gap-10
        text-lg
        font-medium
      ">

        <a href="#" className="hover:text-purple-400 transition">
          Home
        </a>

        <a href="#" className="hover:text-purple-400 transition">
          Games
        </a>

        <a href="#" className="hover:text-purple-400 transition">
          Community
        </a>

        <a href="#" className="hover:text-purple-400 transition">
          Leaderboard
        </a>

      </div>

    </nav>
  );
}