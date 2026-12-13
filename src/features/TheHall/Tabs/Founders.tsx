
import { mockFounders } from "../data/mockFounder";
import { NavLink, Outlet } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function FoundersPage() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {mockFounders.map((item) => (
          <NavLink
            key={item.id}
            to={`/theHall/founder/${item.id}`}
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
              <h3 className="text-md font-bold text-[#f3f1f7]">
                {item.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#c6c4d5]">
                {item.subtitle}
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

      <Outlet />
    </>
  );
}

export default FoundersPage;
