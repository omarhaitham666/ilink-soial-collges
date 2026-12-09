import { Search, SlidersHorizontal, X, UsersRound } from "lucide-react";

function FriendsSearch() {
  return (
    <section className="mb-5 rounded-2xl border border-[#30263d] bg-[#12111b] p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-[#71717a]"
          />

          <input
            type="text"
            placeholder="Search people by name, username or profession..."
            className="w-full rounded-xl border border-[#30263d] bg-[#09090f] py-3 pr-4 pl-11 text-sm text-[#f5f3ff] outline-none transition-all placeholder:text-[#71717a] focus:border-[#a855f7]/60 focus:ring-2 focus:ring-[#a855f7]/10"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-[#30263d] bg-[#1c192a] px-3 py-2.5 text-xs font-semibold text-[#c084fc]">
            <SlidersHorizontal size={15} />
            Filters
          </div>

          <select
            className="min-w-36 cursor-pointer rounded-xl border border-[#30263d] bg-[#1c192a] px-3 py-2.5 text-xs text-[#e9d5ff] outline-none transition-colors focus:border-[#a855f7]/60"
            defaultValue="all"
          >
            <option value="all">All Professions</option>
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
            <option value="designer">UI/UX Designer</option>
            <option value="mobile">Mobile Developer</option>
            <option value="data">Data Analyst</option>
          </select>

          <select
            className="min-w-36 cursor-pointer rounded-xl border border-[#30263d] bg-[#1c192a] px-3 py-2.5 text-xs text-[#e9d5ff] outline-none transition-colors focus:border-[#a855f7]/60"
            defaultValue="relevant"
          >
            <option value="relevant">Most Relevant</option>
            <option value="mutual">Most Mutual Friends</option>
            <option value="recent">Recently Joined</option>
          </select>

          <button
            type="button"
            className="flex items-center gap-1.5 rounded-xl border border-[#30263d] px-3 py-2.5 text-xs font-semibold text-[#a1a1aa] transition-all hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-400"
          >
            <X size={14} />
            Clear
          </button>
        </div>
      </div>

      {/* Results Info */}
      <div className="mt-4 flex items-center justify-between border-t border-[#30263d] pt-3">
        <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
          <UsersRound size={15} className="text-[#c084fc]" />
          <span>People you may know</span>
        </div>

        <span className="text-[11px] text-[#71717a]">
          Suggested connections
        </span>
      </div>
    </section>
  );
}

export default FriendsSearch;