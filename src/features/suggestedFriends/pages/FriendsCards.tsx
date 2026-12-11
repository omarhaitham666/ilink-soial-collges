import { useState } from "react";
import type { SuggestedFriend } from "../types/friendsType";
import { mockSuggestedFriends } from "../data/mockFriends";
import {
  ArrowUpRight,
  Ellipsis,
  Search,
  Sparkles,
  UserPlus,
  UsersRound,
} from "lucide-react";

function FriendsCard() {
  const [freinds] = useState<SuggestedFriend[]>(mockSuggestedFriends);
const [input,setInput] = useState('')

const filteredData = freinds.filter((friend)=> {
 const Name = friend.name.toLocaleLowerCase().includes(input.toLocaleLowerCase())
 const UserName = friend.userName.toLocaleLowerCase().includes(input.toLocaleLowerCase())
 return Name || UserName
} )

  return (
    <>

 <section className="mb-5 rounded-2xl border border-[#30263d] bg-[#12111b] p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-[#71717a]"
          />

          <input
            type="search"
            placeholder="Search people by name, username..."
            className="w-full rounded-xl border border-[#30263d] bg-[#09090f] py-3 pr-4 pl-11 text-sm text-[#f5f3ff] outline-none transition-all placeholder:text-[#71717a] focus:border-[#a855f7]/60 focus:ring-2 focus:ring-[#a855f7]/10"
            onChange={(e)=> setInput(e.target.value) }
          />
        </div>

        {/* Filters */}
       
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

      {filteredData.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filteredData.map((friend) => (
            <div
              key={friend.id}
              className="group relative overflow-hidden rounded-2xl border border-[#30263d] bg-[#12111b] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/50 hover:shadow-[0_12px_35px_rgba(168,85,247,0.12)]"
            >
              {/* Card Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#a855f7]/20 bg-[#a855f7]/10 px-2.5 py-1 text-[9px] font-bold text-[#c084fc]">
                  Suggested for you
                </span>

                <button className="rounded-lg p-1.5 text-[#71717a] transition-colors hover:bg-[#1c192a] hover:text-white">
                  <Ellipsis size={18} />
                </button>
              </div>

              {/* User Info */}
              <div className="flex flex-col items-center py-5 text-center">
                <div className="relative mb-3">
                  <img
                    src={
                      friend.avatar ??
                      "https://ui-avatars.com/api/?name=User&background=302044&color=c084fc&size=256"
                    }
                    alt={friend.name}
                    className="h-18 w-18 rounded-full border-2 border-[#a855f7]/50 object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute right-0 bottom-1 h-3 w-3 rounded-full border-2 border-[#12111b] bg-emerald-500" />
                </div>

                <h3 className="max-w-full truncate text-sm font-bold text-[#f5f3ff] transition-colors group-hover:text-[#c084fc]">
                  {friend.name}
                </h3>

                <p className="mt-1 max-w-full truncate text-[11px] font-medium text-[#a855f7]">
                  {friend.userName}
                </p>

                <p className="mt-2 min-h-5 text-xs text-[#a1a1aa]">
                  {friend.jobTitle}
                </p>
              </div>

              {/* Mutual Connections */}
              <div className="mb-4 flex items-center justify-center gap-1.5 border-y border-[#30263d] py-3">
                <UsersRound size={14} className="shrink-0 text-[#c084fc]" />

                <span className="text-[10px] text-[#a1a1aa]">
                  <strong className="text-[#e9d5ff]">
                    {friend.mutualConnectionsCount}
                  </strong>{" "}
                  mutual connections
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#a855f7] px-2 py-2.5 text-[10px] font-bold text-white transition-all duration-300 hover:bg-[#9333ea] hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]">
                  <UserPlus size={13} />
                  Add Friend
                </button>

                <button className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-[#30263d] bg-[#1c192a] px-2 py-2.5 text-[10px] font-semibold text-[#e9d5ff] transition-all duration-300 hover:border-[#a855f7]/50 hover:bg-[#a855f7]/10">
                  View Profile
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="group relative flex min-h-95 flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#30263d] bg-[#12111b] px-5 py-10 text-center transition-all duration-500 hover:border-[#a855f7]/40">
          {/* Background Effects */}
          <div className="absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#a855f7]/10 blur-[70px] transition-all duration-700 group-hover:bg-[#a855f7]/20" />

          {/* Illustration */}
          <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-[#a855f7]/30 transition-transform duration-700 group-hover:rotate-45" />

            <div className="absolute inset-3 rounded-full bg-[#a855f7]/10 transition-all duration-500 group-hover:scale-110" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#a855f7]/30 bg-[#21192e] text-[#c084fc] shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-6">
              <UsersRound size={32} strokeWidth={1.5} />
            </div>

            <div className="absolute -top-1 -right-1 flex h-8 w-8 items-center justify-center rounded-xl border border-[#30263d] bg-[#1c192a] text-[#c084fc] transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1">
              <Sparkles size={16} />
            </div>

            <div className="absolute -bottom-1 -left-1 flex h-8 w-8 items-center justify-center rounded-xl border border-[#30263d] bg-[#1c192a] text-[#a855f7] transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-1">
              <UserPlus size={16} />
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-md space-y-3">
            <h3 className="text-xl font-extrabold tracking-tight text-[#f5f3ff] transition-colors duration-300 group-hover:text-[#c084fc]">
              No Suggestions Yet
            </h3>

            <p className="text-sm leading-7 text-[#a1a1aa]">
              We couldn't find any people to recommend right now. Check back
              later and discover new people to connect with.
            </p>
          </div>

          {/* Decorative Bottom */}
          <div className="mt-6 flex items-center gap-2 rounded-full border border-[#a855f7]/20 bg-[#a855f7]/5 px-4 py-2 text-xs font-medium text-[#c084fc] transition-all duration-300 group-hover:border-[#a855f7]/40 group-hover:bg-[#a855f7]/10">
            <Sparkles size={14} />
            Your network is waiting to grow
          </div>
        </div>
      )}
    </>
  );
}

export default FriendsCard;