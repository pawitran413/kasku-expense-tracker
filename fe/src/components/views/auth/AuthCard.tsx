import AppShell from "@/components/layouts/AppShell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { NavLink, Outlet, useLocation } from "react-router";

const AuthCard = () => {
  const { pathname } = useLocation();
  const isRegister = pathname === "/auth/register";

  const content = isRegister
    ? {
        formHeader: "Buat akun baru",
        formDescription: "Mulai catat pengeluaranmu dalam hitungan detik.",
      }
    : {
        formHeader: "Selamat datang kembali",
        formDescription: "Masuk untuk melanjutkan mencatat pengeluaranmu.",
      };

  return (
    <AppShell>
      <Card className="shadow-card bg-shell flex min-h-screen w-full max-w-250 grid-rows-[auto-1fr] gap-0 rounded-none p-0 md:grid md:min-h-fit md:grid-cols-2 md:rounded-[36px]">
        <CardHeader className="bg-shell flex flex-col justify-center rounded-none px-5 md:bg-[#1c1c1c] md:p-9">
          <div className="mt-6 flex items-center gap-2.5 md:mb-auto">
            <div className="bg-accent-green text-ink flex h-9.5 w-9.5 items-center justify-center rounded-full text-lg leading-6.75 font-semibold tracking-[0.44px]">
              K
            </div>
            <span className="text-[22px] leading-8.25 font-semibold tracking-[-0.44px]">
              KasKu
            </span>
          </div>
          <h2 className="hidden text-[40px] leading-11.5 font-medium tracking-[-0.8px] md:flex">
            Catat pengeluaran, tenang tiap hari.
          </h2>
          <p className="text-muted mb-auto hidden w-full max-w-85 text-[15px] leading-[22.5px] font-normal md:flex">
            Pantau anggaran bulananmu dengan tampilan yang lembut dan ramah di
            mata.
          </p>
        </CardHeader>
        <CardContent className="bg-shell p-5 md:px-13 md:py-14">
          <div className="bg-card mb-7 flex w-full gap-1 rounded-full p-1">
            <NavLink
              to="/auth/login"
              className={({ isActive }) =>
                `flex h-11 flex-1 items-center justify-center rounded-full text-[15px] leading-[22.5px] font-medium ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text"}`
              }
            >
              Masuk
            </NavLink>
            <NavLink
              to="/auth/register"
              className={({ isActive }) =>
                `flex h-11 flex-1 items-center justify-center rounded-full text-[15px] leading-[22.5px] font-medium ${isActive ? "bg-accent-coral text-ink" : "text-muted hover:text-text"}`
              }
            >
              Daftar
            </NavLink>
          </div>
          <h1 className="mb-1.5 text-[32px] leading-[36.8px] font-medium tracking-[-0.64px]">
            {content.formHeader}
          </h1>
          <p className="text-muted mb-5.75 text-sm leading-5.25 font-normal">
            {content.formDescription}
          </p>

          <Outlet />
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default AuthCard;
