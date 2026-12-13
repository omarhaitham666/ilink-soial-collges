
import { NavLink, Outlet } from "react-router-dom";
import { mockContributors } from "../data/mockContributes";
import { ArrowUpRight, UsersRound, Sparkles } from "lucide-react";

function ContributesPage() {
  return (
    <>
      {mockContributors.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {mockContributors.map((item) => (
            <NavLink
              key={item.id}
              to={`/theHall/contributes/${item.id}`}
              className={({ isActive }) =>
                `group relative flex min-h-36 w-full items-center gap-3 overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#a27ceb] bg-[#1d1e2a] shadow-[0_0_20px_rgba(162,124,235,0.25)]"
                    : "border-white/10 bg-linear-to-br from-[#1d1e2a] to-[#181a27] hover:-translate-y-1 hover:border-[#a27ceb] hover:shadow-[0_0_0_2px_rgba(162,124,235,0.15),0_0_25px_rgba(124,77,205,0.25)]"
                }`
              }
            >
              <div className="h-36 w-[40%] shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-start gap-2 py-3 pr-3">
                <span className="h-0.5 w-8 rounded-full bg-[#a27ceb] transition-all duration-300 group-hover:w-12" />

                <h3 className="text-sm font-bold text-[#f3f1f7]">
                  {item.name}
                </h3>

                <p className="text-xs leading-relaxed text-[#c6c4d5]">
                  {item.role}
                </p>

                <span className="rounded-full border border-[#a27ceb]/50 bg-[#482e82]/30 px-2.5 py-1 text-[10px] font-bold text-[#dcdbe8]">
                  {item.badge}
                </span>
              </div>

              <ArrowUpRight
                size={16}
                className="absolute bottom-2 right-2 text-[#c6c4d5] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </NavLink>
          ))}
        </div>
      ) : (
        <div className="relative flex min-h-72 flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#1d1e2a] to-[#181a27] px-6 py-12 text-center">
          <div className="absolute -right-16 -top-16 size-48 rounded-full bg-purple-600/10 blur-[70px]" />
          <div className="absolute -bottom-16 -left-16 size-48 rounded-full bg-violet-500/10 blur-[70px]" />

          <div className="relative mb-5 grid size-16 place-items-center rounded-2xl border border-[#a27ceb]/30 bg-[#482e82]/20 text-[#c6a5ff]">
            <UsersRound size={30} />
            <Sparkles
              size={14}
              className="absolute -right-1 -top-1 text-purple-300"
            />
          </div>

          <h2 className="relative text-xl font-bold text-[#f3f1f7]">
            No Contributors Yet
          </h2>

          <p className="relative mt-2 max-w-sm text-sm leading-7 text-[#c6c4d5]">
            Every great community starts with people who believe in its vision.
            Our contributors will appear here soon.
          </p>

          <span className="relative mt-5 rounded-full border border-[#a27ceb]/30 bg-[#482e82]/20 px-4 py-2 text-xs font-semibold text-[#dcdbe8]">
            More contributors coming soon
          </span>
        </div>
      
      )}
      <Outlet />
    </>
  );
}

export default ContributesPage;
