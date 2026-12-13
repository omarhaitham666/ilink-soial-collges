import { Sparkles } from "lucide-react";

function HallHeader() {
  return (
    <header className="hall-hero group relative isolate h-52.5 overflow-hidden rounded-3xl border border-white/10 sm:h-55 lg:h-52.5">

      {/* Background Image */}
      <div className="hall-hero-image -z-30" />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 -z-20 bg-linear-to-r from-[#131320] via-[#131320]/85 via-30% to-transparent to-65% lg:via-[#131320]/60 lg:to-50%" />

      <div className="absolute inset-0 -z-20 bg-linear-to-t from-[#0a0a14]/45 via-transparent to-[#0a0a14]/10" />

      {/* Ambient Lighting */}
      <div className="hall-glow pointer-events-none absolute -left-24 -top-28 -z-10 size-64 rounded-full bg-[#7c4dcd]/15 blur-[90px]" />

      <div className="pointer-events-none absolute -right-20 -bottom-32 -z-10 size-64 rounded-full bg-[#a27ceb]/15 blur-[90px]" />

      {/* Content */}
      <div className="relative flex h-full max-w-130 flex-col  items-start justify-center px-6 sm:px-9 lg:px-10">

        {/* Eyebrow */}
        <div className="hall-reveal mb-2.5 flex w-fit items-center gap-2 rounded-full border border-[#a27ceb]/25 bg-[#7c4dcd]/10 px-3 py-1 backdrop-blur-xl transition-colors duration-300 hover:border-[#a27ceb]/45 hover:bg-[#7c4dcd]/15">
          <Sparkles
            size={12}
            className="text-[#a27ceb] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
          />

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#dcdbe8]">
            The iLink Community
          </span>
        </div>

        {/* Heading & Description */}
        <div className="hall-reveal hall-reveal-delay-1">
          <h1 className="flex flex-wrap items-baseline gap-x-2 text-[30px] font-black tracking-tight text-white sm:text-[34px]">
            <span>
              The{" "}
              <span className="text-white">
                Hall
              </span>
            </span>

            <span className="text-xl font-semibold text-[#c6c4d5] sm:text-2xl">
              / القاعة
            </span>
          </h1>

          <p className="mt-2 max-w-105 text-xs leading-[1.8] text-[#dcdbe8] sm:text-[13px]">
            The people building the iLink vision — from the first idea to a
            growing community of creators, builders, and changemakers.
          </p>
        </div>

      
      </div>

      {/* Decorative Accents */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#af69ed]/70 to-transparent" />

      <div className="pointer-events-none absolute bottom-0 right-[15%] h-px w-32 bg-[#af69ed] opacity-70 blur-sm" />

    </header>
  );
}

export default HallHeader;