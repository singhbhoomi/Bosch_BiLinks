import { Search } from "lucide-react";

export default function Topbar({
  search,
  setSearch,
}) {

  return (

    <div className="flex justify-between items-center mb-12">

      {/* SEARCH BOX */}

      <div className="relative w-full lg:w-[500px] group">

        {/* Glow Effect */}

        <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-3xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>

        {/* Search Icon */}

        <Search
          className="absolute top-1/2 left-5 -translate-y-1/2 text-cyan-400"
          size={22}
        />

        {/* Input */}

        <input
          type="text"
          placeholder="Search department or links..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="relative w-full pl-14 pr-5 py-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl outline-none text-white placeholder:text-gray-500 focus:border-cyan-400 transition-all duration-300 text-lg shadow-lg shadow-cyan-500/5"
        />

        {/* Search Hint */}

        {search && (

          <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">

            Searching...

          </div>
        )}
      </div>
    </div>
  );
}