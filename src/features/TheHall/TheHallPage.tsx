
import { Outlet } from "react-router-dom";
import HallHeader from "./pages/HallHeader";
import HallNavigation from "./pages/HallNavigation";

function TheHallPage() {
  return (
    <>
      <HallHeader />
      <HallNavigation />
      <Outlet />
    </>
  );
}

export default TheHallPage;
