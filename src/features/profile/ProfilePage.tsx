import { Outlet, useLocation } from "react-router-dom";
import ProfileHeader from "./components/profileHeader";
import ProfileTabs from "./components/ProfileTabs";

export default function ProfilePage() {

const location = useLocation();
const isConnectionsPage = location.pathname.endsWith('/connections');

  return (
    <div >
      <div>
       {!isConnectionsPage && <ProfileHeader />}
      </div>

      <div className="il-profile-sections relative z-0 mt-3">
       {!isConnectionsPage &&  <ProfileTabs />}
      </div>

      <div className="il-profile-content relative z-0">
        <Outlet />
      </div>
    </div>
  );
}