import { Link } from 'react-router-dom'
import { Search, UsersRound, UserRound, UserMinus, UserPlus } from 'lucide-react'
import { mockConnections } from '../data/profileData'
import { useState } from 'react'
import type { connections } from '../types/profileTypes'

function Connections() {

    const [connections,setConnections] = useState<connections[]>(mockConnections)

const [input,setInput] = useState<string>("")

const filteredData = connections.filter((data)=> {
    return data.name.toLowerCase().includes(input.toLowerCase())
} )

const deleteFromConnections = (id:number)=>{

setConnections((prev)=> prev.filter((card)=>{
    return card.id !== id
})  )

}

  return (
    <main className="min-h-screen space-y-7 pb-10 animate-[fadeIn_0.5s_ease-out]">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="animate-[slideUp_0.5s_ease-out]">
          <div className="mb-2 flex items-center gap-2 text-[#a855f7]">
            <UsersRound size={19} className="transition-transform duration-300 hover:rotate-12 hover:scale-110" />
            <span className="text-sm font-semibold tracking-wide">
              Your Network
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-[#f5f3ff] sm:text-3xl">
            Connections
          </h1>

          <p className="mt-1 text-sm text-[#a1a1aa]">
            Manage and connect with people in your network.
          </p>
        </div>

      
      </div>

      {/* Search */}
      <div className="group relative animate-[slideUp_0.6s_ease-out]">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#71717a] transition-colors duration-300 group-focus-within:text-[#c084fc]"
        />

        <input
          type="search"
          placeholder="Search connections..."
          className="w-full rounded-xl border border-[#30263d] bg-[#12111b] py-3 pl-11 pr-4 text-sm text-[#f5f3ff] outline-none transition-all duration-300 placeholder:text-[#71717a] hover:border-[#a855f7]/30 focus:border-[#a855f7]/60 focus:bg-[#161321] focus:ring-2 focus:ring-[#a855f7]/10"
          onChange={(e)=> setInput(e.target.value) }
        />
      </div>

      {/* Connections List */}
      <section className="space-y-4 animate-[slideUp_0.7s_ease-out]">

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#f5f3ff]">
            All Connections
          </h2>

          <span className="rounded-lg bg-[#a855f7]/10 px-3 py-1 text-xs font-semibold text-[#c084fc]">
            {filteredData.length} people
          </span>
        </div>

      {filteredData.length > 0 ? filteredData.map((card) => ( <div className="group flex flex-col gap-4 rounded-2xl border border-[#30263d] bg-[#12111b] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/40 hover:bg-[#161321] hover:shadow-[0_10px_30px_rgba(168,85,247,0.08)] sm:flex-row sm:items-center sm:justify-between" key={card.id}>

          <div className="flex min-w-0 items-center gap-3">
            <div className="relative shrink-0">
              <img
                src={card.avatar}
                alt="Ahmed Hassan"
                className="h-14 w-14 rounded-full border-2 border-[#30263d] object-cover transition-all duration-300 group-hover:border-[#a855f7]/70 group-hover:scale-105"
              />

              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#12111b] bg-emerald-500 transition-transform duration-300 group-hover:scale-110" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-[#f5f3ff] transition-colors duration-300 group-hover:text-[#c084fc]">
                {card.name}
              </h3>

              <p className="mt-1 truncate text-xs text-[#a1a1aa] transition-colors duration-300 group-hover:text-[#c4b5fd]">
                {card.userName}
              </p>

              <p className="mt-1 text-xs text-[#71717a]">
                {card.jobTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:shrink-0">
            <Link
              to="/profile"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#30263d] bg-[#1c192a] px-4 py-2.5 text-xs font-semibold text-[#e4d8ff] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a855f7]/50 hover:bg-[#a855f7]/10 hover:text-[#c084fc] hover:shadow-[0_4px_15px_rgba(168,85,247,0.12)] active:scale-95 sm:flex-none"
            >
              <UserRound size={15} className="transition-transform duration-300 group-hover:scale-110" />
              View Profile
            </Link>

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-xs font-semibold text-red-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/40 hover:bg-red-500/15 hover:shadow-[0_4px_15px_rgba(239,68,68,0.08)] active:scale-95"
              onClick={()=> deleteFromConnections(card.id) }
            >
              <UserMinus size={16} className="transition-transform duration-300 group-hover:-rotate-12" />
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>

        </div>) ) : (<div className="relative flex min-h-87.5 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#30263d] bg-linear-to-br from-[#12111b] via-[#151222] to-[#12111b] px-5 py-12 text-center animate-[fadeIn_0.5s_ease-out]">

  {/* Background Glow */}
  <div className="pointer-events-none absolute -top-20 h-48 w-48 rounded-full bg-[#a855f7]/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[#a855f7]/5 blur-3xl" />

  {/* Icon */}
  <div className="relative mb-6">
    <div className="absolute inset-0 rounded-3xl bg-[#a855f7]/20 blur-xl transition-all duration-500 group-hover:bg-[#a855f7]/30" />

    <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[#a855f7]/20 bg-[#a855f7]/10 text-[#c084fc] shadow-[0_0_30px_rgba(168,85,247,0.08)] transition-all duration-500 hover:rotate-6 hover:scale-110">
      <UsersRound size={36} strokeWidth={1.5} />
    </div>

    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-[#30263d] bg-[#1c192a] text-[#c084fc] shadow-lg">
      <UserPlus size={15} />
    </span>
  </div>

  {/* Content */}
  <div className="relative max-w-md space-y-2">
    <h3 className="text-xl font-extrabold text-[#f5f3ff] sm:text-2xl">
      Your Network Starts Here
    </h3>

    <p className="text-sm leading-6 text-[#a1a1aa]">
      You haven't connected with anyone yet. Start building your network
      and connect with people who share your interests.
    </p>
  </div>

  {/* Action */}
  <Link
    to="/suggestions"
    className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-[#a855f7] px-5 py-3 text-sm font-bold text-white shadow-[0_5px_20px_rgba(168,85,247,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#9333ea] hover:shadow-[0_8px_25px_rgba(168,85,247,0.3)] active:scale-95"
  >
    <UserPlus size={17} />
    Discover People
  </Link>

</div>) }
       

      </section>
    </main>
  )
}

export default Connections