import { NavLink } from "react-router";
import HistoryIcon from "../icons/HistoryIcon";
import DashboardIcon from "../icons/DashboardIcon";

const Navbar = () => {
  return (
    <div className="bg-tabs fixed bottom-4.5 z-50 flex inset-x-4.5 mx-auto max-w-[354px] gap-1.5 rounded-full p-1.5 md:sticky md:top-8 md:w-50 md:flex-col md:self-start md:rounded-[36px] md:p-2.5 md:inset-x-auto md:mx-0">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-medium transition-all md:h-13.5 md:flex-none md:justify-start md:pl-5 ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text hover:bg-card bg-transparent"}`
        }
      >
        <DashboardIcon />
        Dashboard
      </NavLink>
      <NavLink
        to="/history"
        className={({ isActive }) =>
          `flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-medium transition-all md:h-13.5 md:flex-none md:justify-start md:pl-5 ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text hover:bg-card bg-transparent"}`
        }
      >
        <HistoryIcon />
        Riwayat
      </NavLink>
    </div>
  );
};

export default Navbar;

// <Tabs
//   orientation="vertical"
//   className="bg-tabs fixed inset-x-4 bottom-4.5 z-10 mx-auto w-auto max-w-88.5 rounded-full md:sticky md:self-start md:top-8 md:mx-0 md:w-50 md:rounded-[37px]"
// >
//   <TabsList className="w-full gap-1.5 bg-transparent p-1.5 md:p-2.5">
//     <TabsTrigger value="dashboard" className="rounded-full p-0">
//       <Link
//         to="/dashboard"
//         className="flex h-11.5 w-full items-center gap-2 pl-5 text-left text-[15px] font-medium md:h-13 md:w-45"
//       >
//         <span
//           aria-hidden="true"
//           className="inline-block size-4 bg-current mask-[url('/dashboard.svg')] mask-contain mask-center mask-no-repeat"
//         />
//         Dashboard
//       </Link>
//     </TabsTrigger>
//     <TabsTrigger value="history" className="rounded-full p-0">
//       <Link
//         to="/history"
//         className="flex h-11.5 w-full items-center gap-2 pl-5 text-left text-[15px] font-medium md:h-13 md:w-45"
//       >
//         <span
//           aria-hidden="true"
//           className="inline-block size-4 bg-current mask-[url('/history.svg')] mask-contain mask-center mask-no-repeat"
//         />
//         Riwayat
//       </Link>
//     </TabsTrigger>
//   </TabsList>
// </Tabs>
