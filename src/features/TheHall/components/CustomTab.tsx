
import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface HallTabProps {
  to: string;
  label: string;
  translation: string;
  icon: LucideIcon;
  end?: boolean;
}

function HallTab({
  to,
  label,
  translation,
  icon: Icon,
  end = false,
}: HallTabProps) {
  const baseClass =
    "group relative isolate inline-flex min-h-9 items-center justify-center gap-2.5 overflow-hidden rounded-2xl border px-5 text-[13px] font-semibold transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0";

  const activeClass =
    "border-[#7b64b0]/90 bg-[radial-gradient(130px_46px_at_0%_0%,rgba(150,115,215,0.6),transparent_75%),linear-gradient(90deg,#482e82_0%,#4a3086_25%,#432d79_60%,#3c286c_100%)] text-white shadow-[0_0_20px_rgba(124,77,205,0.25)] hover:border-[#a27ceb] hover:shadow-[0_8px_30px_rgba(162,124,235,0.3)]";

  const inactiveClass =
    "border-white/10 bg-linear-to-br from-[#1d1e2a] to-[#181a27] text-[#f3f1f7] shadow-sm hover:border-[#a27ceb]/60 hover:bg-[#7c4dcd]/10 hover:text-white hover:shadow-[0_8px_25px_rgba(124,77,205,0.15)]";

  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `${baseClass} ${isActive ? activeClass : inactiveClass}`
      }
    >
      <span className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <Icon
        size={18}
        className="text-[#dcdbe8] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
      />

      <span>{label}</span>

      <span className="text-xs text-[#c6c4d5] transition-colors duration-300 group-hover:text-[#dcdbe8]">
        {translation}
      </span>
    </NavLink>
  );
}

export default HallTab;
