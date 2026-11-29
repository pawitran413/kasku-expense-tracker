import type { ReactNode } from "react";

interface PropTypes {
  children: ReactNode;
}

const AppShell = (props: PropTypes) => {
  const { children } = props;

  return (
    <div className="flex min-h-screen w-full items-center justify-center gap-5 md:px-8 md:py-8">
      {children}
    </div>
  );
};

export default AppShell;
