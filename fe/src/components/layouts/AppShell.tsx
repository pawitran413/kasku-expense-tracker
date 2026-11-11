import type { ReactNode } from "react";

interface PropTypes {
  children: ReactNode;
}

const AppShell = (props: PropTypes) => {
  const { children } = props;

  return (
    <div className="h-screen w-screen flex justify-center items-center">
      {children}
    </div>
  );
};

export default AppShell;
