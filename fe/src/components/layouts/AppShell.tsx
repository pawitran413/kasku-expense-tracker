import type { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Link } from "react-router";

interface PropTypes {
  children: ReactNode;
}

const AppShell = (props: PropTypes) => {
  const { children } = props;

  return (
    <div className="flex w-full items-start justify-center gap-5 md:px-8 md:py-8">
      <Tabs
        defaultValue="dashboard"
        orientation="vertical"
        className="bg-tabs fixed inset-x-4 bottom-4.5 z-10 mx-auto w-auto max-w-88.5 rounded-full md:sticky md:top-8 md:mx-0 md:w-50 md:rounded-[37px]"
      >
        <TabsList className="w-full gap-1.5 bg-transparent p-1.5 md:p-2.5">
          <TabsTrigger value="dashboard" className="rounded-full p-0">
            <Link
              to="/dashboard"
              className="flex h-11.5 w-full items-center gap-2 pl-5 text-left text-[15px] font-medium md:h-13 md:w-45"
            >
              <span
                aria-hidden="true"
                className="inline-block size-4 bg-current mask-[url('/dashboard.svg')] mask-contain mask-center mask-no-repeat"
              />
              Dashboard
            </Link>
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-full p-0">
            <Link
              to="/history"
              className="flex h-11.5 w-full items-center gap-2 pl-5 text-left text-[15px] font-medium md:h-13 md:w-45"
            >
              <span
                aria-hidden="true"
                className="inline-block size-4 bg-current mask-[url('/history.svg')] mask-contain mask-center mask-no-repeat"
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
