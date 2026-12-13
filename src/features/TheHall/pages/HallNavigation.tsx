import { UserRound, UsersRound, Layers3 } from "lucide-react";
import HallTab from "../components/CustomTab";

function HallNavigation() {
  return (
    <nav
      aria-label="Hall categories"
      className="flex flex-wrap items-center gap-3 px-2 py-5"
    >
      <HallTab
        to="/theHall"
        label="Founders"
        translation="المؤسسون"
        icon={UserRound}
        end
      />

      <HallTab
        to="/theHall/teamCore"
        label="Core Team"
        translation="الفريق الأساسي"
        icon={UsersRound}
      />

      <HallTab
        to="/theHall/contributes"
        label="Contributors"
        translation="المساهمون"
        icon={Layers3}
      />
    </nav>
  );
}

export default HallNavigation;
