import type { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Link } from "react-router";

interface PropTypes {
  children: ReactNode;
}

const AppShell = (props: PropTypes) => {
  const { children } = props;

  return (
    <div className="w-full flex justify-center items-start md:px-8 md:py-8 gap-5">
      <Tabs
        defaultValue="dashboard"
        orientation="vertical"
        className="fixed bg-tabs bottom-[18px] z-10 md:static w-auto max-w-[354px] md:w-50 rounded-full md:rounded-[37px] inset-x-4 mx-auto"
      >
        <TabsList className="w-full bg-transparent gap-1.5 p-1.5 md:p-2.5">
          <TabsTrigger value="dashboard" className="rounded-full p-0">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 h-11.5 md:h-13 w-full md:w-45 pl-5 text-left font-medium text-[15px]"
            >
              <span
                aria-hidden="true"
                className="size-4 inline-block bg-current mask-[url('/dashboard.svg')] mask-contain mask-no-repeat mask-center"
              />
              Dashboard
            </Link>
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-full p-0">
            <Link
              to="/history"
              className="flex items-center gap-2 h-11.5 md:h-13 w-full md:w-45 pl-5 text-left font-medium text-[15px]"
            >
              <span
                aria-hidden="true"
                className="size-4 inline-block bg-current mask-[url('/history.svg')] mask-contain mask-no-repeat mask-center"
              />
              Riwayat
            </Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {children}
    </div>
  );
};

export default AppShell;
