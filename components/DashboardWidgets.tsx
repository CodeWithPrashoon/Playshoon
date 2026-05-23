export default function DashboardWidgets() {
  return (
    <section className="
      px-6
      md:px-10
      pb-20
      grid
      grid-cols-1
      lg:grid-cols-3
      gap-8
    ">

      {/* ONLINE FRIENDS */}
      <div className="
        bg-white/5
        border border-white/10
        backdrop-blur-xl
        rounded-3xl
        p-6
      ">

        <h2 className="text-3xl font-black mb-6">
          Online Friends
        </h2>

        <div className="space-y-5">

          <Friend
            name="Aman"
            game="Playing Ludo"
          />

          <Friend
            name="Rahul"
            game="In Chess Match"
          />

          <Friend
            name="Deepika"
            game="Playing UNO"
          />

        </div>

      </div>

      {/* DAILY REWARD */}
      <div className="
        bg-gradient-to-br
        from-purple-700
        to-pink-600
        rounded-3xl
        p-6
        shadow-[0_0_40px_rgba(168,85,247,0.4)]
      ">

        <h2 className="text-3xl font-black">
          Daily Reward
        </h2>

        <p className="mt-4 text-lg text-gray-200">
          Claim your daily coins &
          XP rewards now!
        </p>

        <div className="mt-8">

          <div className="
            text-6xl
            font-black
          ">
            +500
          </div>

          <p className="text-xl mt-2">
            Coins Reward
          </p>

        </div>

        <button className="
          mt-8
          w-full
          py-4
          rounded-2xl
          bg-white
          text-black
          font-bold
          text-lg
          hover:scale-105
          transition
        ">
          Claim Reward
        </button>

      </div>

      {/* LEADERBOARD */}
      <div className="
        bg-white/5
        border border-white/10
        backdrop-blur-xl
        rounded-3xl
        p-6
      ">

        <h2 className="text-3xl font-black mb-6">
          Top Players
        </h2>

        <div className="space-y-5">

          <Player
            rank="1"
            name="Prashoon"
            score="9820"
          />

          <Player
            rank="2"
            name="Aman"
            score="8750"
          />

          <Player
            rank="3"
            name="Rahul"
            score="8220"
          />

        </div>

      </div>

    </section>
  );
}

function Friend({
  name,
  game,
}: {
  name: string;
  game: string;
}) {
  return (
    <div className="
      flex
      items-center
      justify-between
      bg-white/5
      rounded-2xl
      p-4
    ">

      <div className="flex items-center gap-4">

        <div className="
          w-12
          h-12
          rounded-full
          bg-gradient-to-r
          from-green-400
          to-blue-500
        "></div>

        <div>

          <h3 className="font-bold text-lg">
            {name}
          </h3>

          <p className="text-gray-400 text-sm">
            {game}
          </p>

        </div>

      </div>

      <div className="
        w-3
        h-3
        rounded-full
        bg-green-400
      "></div>

    </div>
  );
}

function Player({
  rank,
  name,
  score,
}: {
  rank: string;
  name: string;
  score: string;
}) {
  return (
    <div className="
      flex
      items-center
      justify-between
      bg-white/5
      rounded-2xl
      p-4
    ">

      <div className="flex items-center gap-4">

        <div className="
          w-12
          h-12
          rounded-full
          bg-gradient-to-r
          from-purple-500
          to-pink-500
          flex
          items-center
          justify-center
          font-black
          text-xl
        ">
          {rank}
        </div>

        <div>

          <h3 className="font-bold text-lg">
            {name}
          </h3>

          <p className="text-gray-400 text-sm">
            XP Score
          </p>

        </div>

      </div>

      <div className="
        text-xl
        font-black
        text-purple-400
      ">
        {score}
      </div>

    </div>
  );
}