import type { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { Link } from "react-router";

interface PropTypes {
  children: ReactNode;
}

const AppShell = (props: PropTypes) => {
  const { children } = props;

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center">
      <Tabs defaultValue="dashboard" className="fixed top-4">
        <TabsList variant="line">
          <Link to="/dashboard">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          </Link>
          <Link to="/history">
            <TabsTrigger value="history">History</TabsTrigger>
          </Link>
        </TabsList>
      </Tabs>
      {children}
    </div>
  );
};

export default AppShell;
