import { useParams, Link } from "react-router-dom";
import { mockFounders } from "../data/mockFounder";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers3,
  Target,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

const chipIcons = [Layers3, Target, UsersRound];

function FoundMembers() {
  const { id } = useParams();

  const founders = mockFounders.find((founder) => {
    return founder.id === Number(id);
  });

  return (
    <>
      {founders ? (
        <section
          aria-label={`${founders.name} details`}
          className="hall-reveal group/card relative isolate mt-6 grid overflow-hidden rounded-3xl border border-[#7b64b0]/45 bg-linear-to-br from-[#1b1a28] via-[#151622] to-[#11111e] shadow-[0_0_40px_rgba(124,77,205,0.15)] transition-[border-color,box-shadow] duration-500 hover:border-[#a27ceb]/70 hover:shadow-[0_0_60px_rgba(124,77,205,0.28)] md:grid-cols-[minmax(0,38%)_1fr]"
        >
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-[#7c4dcd]/10 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 size-64 rounded-full bg-[#a27ceb]/10 blur-[90px]" />

          {/* Soft light curves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 -z-10 size-full opacity-40 transition-opacity duration-700 group-hover/card:opacity-70"
          >
            <path
              d="M0 340 C 200 300, 420 380, 800 230"
              fill="none"
              stroke="#a27ceb"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <path
              d="M240 400 C 420 330, 620 330, 800 120"
              fill="none"
              stroke="#7c4dcd"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
          </svg>

          {/* Close */}
          <Link
            to="/theHall"
            aria-label="Close details"
            className="group/close absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full border border-white/10 bg-[#2c2b3b] text-[#f3f1f7] transition-all duration-300 hover:border-[#a27ceb]/60 hover:bg-[#7c4dcd]/25 hover:shadow-[0_0_18px_rgba(162,124,235,0.3)]"
          >
            <X
              size={18}
              className="transition-transform duration-300 group-hover/close:rotate-90"
            />
          </Link>

          {/* Photo */}
          <div className="relative min-h-72 overflow-hidden md:min-h-105">
            <img
              src={founders.image}
              alt={founders.name}
              className="absolute inset-0 size-full object-cover grayscale transition-transform duration-700 ease-out group-hover/card:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#151622] via-transparent to-transparent md:bg-linear-to-r md:from-transparent md:via-transparent md:to-[#1b1a28]" />
          </div>

          {/* Content */}
          <div className="flex min-w-0 flex-col px-6 py-7 sm:px-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#836cb0]">
              {founders.role}
            </span>

            <div className="mt-2 flex flex-wrap items-center gap-3 pr-12">
              <h2 className="text-3xl font-black tracking-tight text-white lg:text-4xl">
                {founders.name}
              </h2>

              <span className="rounded-full border border-[#665297] bg-[#332b5c] px-3 py-0.5 text-xs font-bold tracking-wider text-[#a27ceb] transition-all duration-300 hover:border-[#a27ceb] hover:shadow-[0_0_14px_rgba(162,124,235,0.4)]">
                {founders.badge}
              </span>
            </div>

            <p className="mt-1 text-[15px] text-[#c6c4d5]">
              {founders.subtitle}
            </p>

            <blockquote className="group/quote mt-6 flex items-start gap-3">
              <span
                aria-hidden="true"
                className="font-serif text-4xl leading-none text-[#9167ef] transition-transform duration-300 group-hover/quote:scale-125"
              >
                “
              </span>
              <p className="text-base italic leading-8 text-[#f3f1f7] sm:text-lg">
                {founders.quote}
              </p>
            </blockquote>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-[#dcdbe8]">
              {founders.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {founders.responsibilities.map((item, index) => {
                const Icon = chipIcons[index % chipIcons.length];

                return (
                  <li
                    key={index}
                    className="group/chip inline-flex cursor-default items-center gap-2 rounded-full border border-white/10 bg-[#25242f] px-4 py-2 text-[13px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a27ceb]/60 hover:bg-[#7c4dcd]/15 hover:shadow-[0_6px_20px_rgba(124,77,205,0.2)]"
                  >
                    <Icon
                      size={16}
                      className="text-[#a27ceb] transition-transform duration-300 group-hover/chip:scale-110 group-hover/chip:-rotate-6"
                    />
                    {item}
                  </li>
                );
              })}
            </ul>

            {/* Footer */}
            <div className="mt-auto pt-7">
              <div className="h-px bg-white/10" />
              <p className="mt-4 flex items-center justify-center gap-4 text-sm italic text-[#dcdbe8]">
                <span className="h-px w-8 bg-[#b892e9]/70 transition-all duration-500 group-hover/card:w-14" />
                Built by a Generation, for a Generation.
                <span className="h-px w-8 bg-[#b892e9]/70 transition-all duration-500 group-hover/card:w-14" />
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="relative mt-6 flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#1d1e2a] to-[#181a27] px-6 py-12 text-center">
          <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#7c4dcd]/10 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-[#a27ceb]/10 blur-[70px]" />

          <div className="relative mb-5 grid size-16 place-items-center rounded-2xl border border-[#a27ceb]/30 bg-[#7c4dcd]/15 text-[#a27ceb]">
            <UserRound size={30} />
          </div>

          <h2 className="relative text-xl font-bold text-[#f3f1f7]">
            Founder Not Found
          </h2>

          <p className="relative mt-2 max-w-sm text-sm leading-7 text-[#c6c4d5]">
            We couldn't find the founder you're looking for. They may have been
            removed or the link might be incorrect.
          </p>

          <Link
            to="/theHall"
            className="group relative mt-6 inline-flex items-center gap-2 rounded-xl border border-[#a27ceb]/40 bg-[#7c4dcd]/20 px-5 py-3 text-sm font-semibold text-[#f3f1f7] transition-all duration-300 hover:-translate-y-1 hover:border-[#a27ceb] hover:bg-[#7c4dcd]/35 hover:shadow-[0_0_20px_rgba(162,124,235,0.25)]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Founders
            <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
    </>
  );
}

export default FoundMembers;