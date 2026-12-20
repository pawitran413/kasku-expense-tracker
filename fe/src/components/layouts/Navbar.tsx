import { NavLink } from "react-router";
import HistoryIcon from "../icons/HistoryIcon";
import DashboardIcon from "../icons/DashboardIcon";
import { Settings } from "lucide-react";

const Navbar = () => {
  return (
    <div className="bg-tabs fixed inset-x-4.5 bottom-4.5 z-50 mx-auto flex max-w-88.5 gap-1.5 rounded-full p-1.5 md:sticky md:inset-x-auto md:top-8 md:mx-0 md:w-50 md:flex-col md:self-start md:rounded-[36px] md:p-2.5">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-medium transition-all md:h-13.5 md:flex-none md:justify-start md:pl-5 ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text hover:bg-card bg-transparent"}`
        }
      >
        <DashboardIcon />
        <span className="hidden md:block">Dashboard</span>
      </NavLink>
      <NavLink
        to="/history"
        className={({ isActive }) =>
          `flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-medium transition-all md:h-13.5 md:flex-none md:justify-start md:pl-5 ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text hover:bg-card bg-transparent"}`
        }
      >
        <HistoryIcon />
        <span className="hidden md:block">Riwayat</span>
      </NavLink>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-medium transition-all md:h-13.5 md:flex-none md:justify-start md:pl-5 ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text hover:bg-card bg-transparent"}`
        }
      >
        <Settings size={15} />
        <span className="hidden md:block">Pengaturan</span>
      </NavLink>
    </div>
  );
};

export default Navbar;
