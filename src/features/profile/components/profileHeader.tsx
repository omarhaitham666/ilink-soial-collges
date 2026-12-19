
import { useState } from "react";
import { mockConnections, mockOverview, ProfileBaseData } from "../data/profileData";
import { Link } from "react-router-dom";
import { UsersRound, UserPlus, MapPin } from "lucide-react";

function ProfileHeader() {
  const [avatarError, setAvatarError] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const defaultAvatar =
    "https://placehold.co/400x400/1c192a/1c192a";

  const defaultCover =
    "https://placehold.co/1200x400/1c192a/1c192a";

  const avatarSrc =
    !avatarError && ProfileBaseData.avatar
      ? ProfileBaseData.avatar
      : defaultAvatar;

  const coverSrc =
    !coverError && ProfileBaseData.coverImage
      ? ProfileBaseData.coverImage
      : defaultCover;

  const isOnline = true;

  return (
    <section
      className="
        group/header relative isolate overflow-hidden
        -mx-4 w-[calc(100%+2rem)]
        bg-transparent
        motion-safe:animate-[fadeIn_.7s_ease-out_both]

        sm:mx-0 sm:w-full
        sm:rounded-2xl
        sm:border sm:border-[#30263d]
        sm:shadow-[0_12px_40px_rgba(0,0,0,0.25)]
        sm:transition-all sm:duration-500
        sm:hover:border-[#6b438d]/70
        sm:hover:shadow-[0_16px_55px_rgba(168,85,247,0.12)]
      "
    >
      {/* Cover Image */}
      <div className="group/cover relative h-44 overflow-hidden sm:h-44 lg:h-48 xl:h-52">
        <img
          src={coverSrc}
          alt="Profile cover"
          onError={() => setCoverError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover/cover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-[#12111b] via-[#09090f]/35 to-black/10" />

        <div className="absolute inset-0 bg-linear-to-r from-[#09090f]/30 via-transparent to-[#a855f7]/10" />

        <div className="absolute bottom-0 left-0 h-1 w-20 bg-linear-to-r from-[#a855f7] to-transparent opacity-70 transition-all duration-500 group-hover/header:w-40 sm:w-24" />
      </div>

      {/* Main Content */}
      <div className="relative px-4 pb-5 sm:px-7 sm:pb-6 lg:px-8">

        {/* Avatar & Actions */}
        <div className="flex items-end justify-between gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">

          {/* Avatar */}
          <div className="group/avatar relative z-10 -mt-14 w-fit shrink-0 sm:-mt-16">

            <div className="rounded-full border-4 border-[#12111b] bg-linear-to-br from-[#a855f7] to-[#30263d] p-0.75 shadow-[0_8px_30px_rgba(168,85,247,0.18)] transition-all duration-500 group-hover/avatar:scale-105 group-hover/avatar:shadow-[0_10px_35px_rgba(168,85,247,0.35)]">

              <img
                src={avatarSrc}
                alt={`${ProfileBaseData.name}'s profile`}
                onError={() => setAvatarError(true)}
                className="h-24 w-24 rounded-full border-2 border-[#12111b] object-cover sm:h-28 sm:w-28 lg:h-34 lg:w-34"
              />

            </div>

            {/* Online Indicator */}
            <span
              className={`absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[#12111b] sm:bottom-3 sm:right-3 ${
                isOnline
                  ? "bg-[#36c99a] shadow-[0_0_12px_rgba(54,201,154,0.5)]"
                  : "bg-[#71717a]"
              }`}
              aria-label={isOnline ? "Online" : "Offline"}
              title={isOnline ? "Online" : "Offline"}
            >
              {isOnline && (
                <span
                  aria-hidden="true"
                  className="absolute h-full w-full animate-ping rounded-full bg-[#36c99a] opacity-40"
                />
              )}
            </span>

          </div>

          {/* Action Buttons */}
          <div className="mb-1 flex items-center gap-2 sm:mb-0 sm:gap-2.5">

            {/* Edit Profile */}
            <button
              type="button"
              className="group/edit inline-flex items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-[#9333ea] via-[#a855f7] to-[#c084fc] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-[0_5px_20px_rgba(168,85,247,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(168,85,247,0.4)] active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c084fc] sm:rounded-xl sm:px-5 sm:py-2.5 sm:text-sm"
            >
         
              Edit Profile
            </button>

            {/* Mobile Add Friend Button */}
            <button
              type="button"
              aria-label="Add friend"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a855f7]/50 bg-[#1c192a] text-[#c084fc] transition-all duration-300 hover:border-[#a855f7] hover:bg-[#a855f7]/15 hover:shadow-[0_5px_18px_rgba(168,85,247,0.15)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c084fc] sm:hidden"
            >
              <UserPlus size={17} strokeWidth={1.8} />
            </button>

            {/* Desktop Share Button */}
            <button
              type="button"
              className="group/share hidden items-center justify-center gap-1.5 rounded-xl border border-[#30263d] bg-[#1c192a] px-5 py-2.5 text-sm font-semibold text-[#f5f3ff] transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/70 hover:bg-[#252033] hover:shadow-[0_8px_25px_rgba(168,85,247,0.12)] active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c084fc] sm:inline-flex"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 16V4m0 0L7 9m5-5 5 5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"
                />
              </svg>

              Share
            </button>

          </div>
        </div>

        {/* User Information */}
        <div className="mt-4 flex flex-col gap-4 sm:mt-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">

          <div className="min-w-0 flex-1 space-y-2.5">

       {/* Name & Username */}
<div className="flex flex-col items-start gap-1">

  <h1 className="text-[22px] font-extrabold tracking-tight text-[#f5f3ff] transition-colors duration-300 hover:text-[#c084fc] sm:text-3xl">
    {ProfileBaseData.name}
  </h1>

  <span className="text-sm font-medium text-[#a1a1aa] transition-colors duration-300 hover:text-[#c084fc]">
    @{ProfileBaseData.userName}
  </span>

</div>

            {/* Job Title */}
            {ProfileBaseData.jobTitle && (
              <div className="flex items-center gap-2">

                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a855f7] shadow-[0_0_10px_rgba(168,85,247,0.7)]" />

                <p className="text-[13px] font-bold tracking-wide text-[#c084fc] sm:text-sm">
                  {ProfileBaseData.jobTitle}
                </p>

              </div>
            )}

            {/* Bio */}
            {ProfileBaseData.bio && (
              <p className="max-w-3xl text-[13px] leading-[1.7] text-[#a1a1aa] sm:text-sm sm:leading-6 md:text-base md:leading-7">
                {ProfileBaseData.bio}
              </p>
            )}

          </div>


{/* Location */}
{mockOverview.location && (
  <div className="flex items-center gap-2 text-[#a1a1aa]">
    <MapPin
      size={15}
      strokeWidth={1.8}
      className="shrink-0 text-[#c084fc]"
    />

    <span className="text-xs font-medium sm:text-sm">
      {mockOverview.location}
    </span>
  </div>
)}

          {/* Desktop Connections Card */}
          <Link
            to="/profile/connections"
            className="group/connections hidden w-full shrink-0 items-center gap-3 rounded-2xl border border-[#30263d] bg-linear-to-br from-[#1c192a] to-[#12111b] px-4 py-1 transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/60 hover:shadow-[0_10px_30px_rgba(168,85,247,0.12)] cursor-pointer sm:flex sm:w-fit"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a855f7]/15 text-[#c084fc] transition-all duration-300 group-hover/connections:rotate-6 group-hover/connections:scale-110 group-hover/connections:bg-[#a855f7]/25">
              <UsersRound size={20} strokeWidth={1.7} />
            </div>

            <div>
              <p className="pt-2 text-xl font-extrabold tabular-nums text-[#f5f3ff] transition-colors duration-300 group-hover/connections:text-[#c084fc]">
                {mockConnections.length}
              </p>

              <span className="text-xs font-medium text-[#a1a1aa]">
                Connections
              </span>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default ProfileHeader;
