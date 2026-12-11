import FriendsCard from "./pages/FriendsCards";
import SuggestedHeader from "./pages/SuggestedHeader";

function SuggestedPage() {
  return (
    <main className=" space-y-6 py-5 ">
      {/* Header */}
      <SuggestedHeader />

      {/* Search & Filters */}

      {/* Suggested Friends */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold px-3 text-[#f5f3ff]">
            People You May Know
          </h2>

          <span className="text-xs text-[#a1a1aa]">
            Discover new connections
          </span>
        </div>

        <FriendsCard />
      </section>
    </main>
  );
}

export default SuggestedPage;