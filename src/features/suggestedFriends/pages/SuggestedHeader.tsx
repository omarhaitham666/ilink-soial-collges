
import {
  ArrowUpRight,
  UsersRound,
  Sparkles,
  UserRoundPlus,
  Network,
} from "lucide-react";

function SuggestedHeader() {
  const floatingItems = [
    { Icon: UsersRound, position: "left-5 top-3", size: "h-11 w-11", duration: "5s" },
    { Icon: UserRoundPlus, position: "right-5 top-5", size: "h-10 w-10", duration: "4s" },
    { Icon: Sparkles, position: "bottom-4 left-10", size: "h-10 w-10", duration: "6s" },
    { Icon: ArrowUpRight, position: "bottom-3 right-7", size: "h-9 w-9", duration: "4.5s" },
  ];

  return (
    <section className="group relative isolate overflow-hidden rounded-3xl border border-[#30263d] bg-[#12111b] transition-all duration-500 hover:border-[#a855f7]/50 hover:shadow-[0_15px_45px_rgba(168,85,247,0.1)]">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_50%,rgba(168,85,247,0.16),transparent_55%)] transition-all duration-700 group-hover:scale-110" />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#c084fc_1px,transparent_1px),linear-gradient(90deg,#c084fc_1px,transparent_1px)] bg-size-[35px_35px] opacity-[0.035]" />

      <div className="grid items-center gap-5 px-6 py-5 md:grid-cols-[1fr_0.7fr] md:px-8 md:py-6">

        {/* Content */}
        <div className="relative z-10 space-y-4">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#a855f7]/20 bg-[#a855f7]/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#c084fc] transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/50 hover:bg-[#a855f7]/20">
            <Sparkles size={13} className="animate-pulse" />
            NETWORK DISCOVERY
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[#f5f3ff] transition-all duration-500 group-hover:translate-x-1 lg:text-3xl">
              Meet people.
              <br />
              Build meaningful
              <span className="block bg-linear-to-r from-[#c084fc] via-[#a855f7] to-[#7c3aed] bg-clip-text text-transparent transition-all duration-500 group-hover:tracking-wide">
                Connections.
              </span>
            </h1>

            <p className="max-w-lg text-xs leading-6 text-[#a1a1aa] transition-colors duration-500 group-hover:text-[#ddd6e8]">
              Discover like-minded professionals, explore new opportunities,
              and grow your network with people who inspire you.
            </p>
          </div>

          <div className="flex items-center gap-3 border-t border-[#30263d] pt-3">
            <div className="flex -space-x-2">
              {["#7c3aed", "#9333ea", "#6d28d9", "#a855f7"].map((color) => (
                <div
                  key={color}
                  style={{ backgroundColor: color }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#12111b] text-white transition-all duration-300 hover:z-10 hover:-translate-y-2 hover:scale-125 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                >
                  <UsersRound size={14} />
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#e9d5ff]">
                Your network starts here
              </p>
              <p className="text-[10px] text-[#71717a]">
                Find your next connection
              </p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto flex h-44 w-full max-w-xs items-center justify-center">

          <div className="absolute h-40 w-40 animate-pulse rounded-full bg-[#a855f7]/15 blur-[65px] transition-all duration-700 group-hover:scale-125" />

          <div className="absolute h-44 w-44 animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-[#a855f7]/25 group-hover:[animation-duration:8s]" />

          <div className="absolute h-32 w-32 animate-[spin_20s_linear_infinite_reverse] rounded-full border border-[#a855f7]/20" />

          <div className="relative z-10 flex h-20 w-20 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-3xl border border-[#a855f7]/30 bg-linear-to-br from-[#302044] to-[#171323] text-[#c084fc] shadow-[0_0_35px_rgba(168,85,247,0.2)] transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-[0_0_50px_rgba(168,85,247,0.4)]">
            <Network size={34} strokeWidth={1.5} />
          </div>

          {floatingItems.map(({ Icon, position, size, duration }, index) => (
            <div
              key={index}
              style={{ animationDuration: duration }}
              className={`absolute ${position} ${size} flex animate-[float_5s_ease-in-out_infinite] items-center justify-center rounded-xl border border-[#a855f7]/30 bg-[#21192e] text-[#c084fc] shadow-xl transition-all duration-500 hover:scale-125 hover:rotate-12 hover:border-[#c084fc] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]`}
            >
              <Icon size={20} />
            </div>
          ))}

          <span className="absolute right-1/4 top-0 h-2 w-2 animate-ping rounded-full bg-[#c084fc]" />
          <span className="absolute bottom-3 left-1/4 h-1.5 w-1.5 animate-pulse rounded-full bg-[#a855f7]" />
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-transparent via-[#a855f7] to-transparent transition-all duration-1000 group-hover:w-full" />
    </section>
  );
}

export default SuggestedHeader;
