import AppShell from "@/components/layouts/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";

interface PropTypes {
  children: ReactNode;
  type: "login" | "register";
}

const AuthCard = (props: PropTypes) => {
  const { children, type } = props;
  const { pathname } = useLocation();

  const variants = {
    login: {
      formHeader: "Selamat datang kembali",
      formDescription: "Masuk untuk melanjutkan mencatat pengeluaranmu.",
    },
    register: {
      formHeader: "Buat akun baru",
      formDescription: "Mulai catat pengeluaranmu dalam hitungan detik.",
    },
  };

  const isActive = (path: string) => pathname === path;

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
          <NavigationMenu className="bg-card mb-7 w-full rounded-full p-1">
            <NavigationMenuList className="flex gap-1">
              <NavigationMenuItem className="flex flex-1">
                <NavigationMenuLink
                  active={isActive("/auth/login")}
                  className="data-active:bg-accent-coral flex h-11 flex-1 items-center justify-center rounded-full"
                  render={
                    <Link
                      to="/auth/login"
                      className="data-active:text-ink text-[15px] leading-[22.5px] font-medium"
                    >
                      Masuk
                    </Link>
                  }
                />
              </NavigationMenuItem>
              <NavigationMenuItem className="flex flex-1">
                <NavigationMenuLink
                  active={isActive("/auth/register")}
                  className="data-active:bg-accent-coral flex h-11 flex-1 items-center justify-center rounded-full"
                  render={
                    <Link
                      to="/auth/register"
                      className="data-active:text-ink text-[15px] leading-[22.5px] font-medium"
                    >
                      Daftar
                    </Link>
                  }
                />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <h1 className="mb-1.5 text-[32px] leading-[36.8px] font-medium tracking-[-0.64px]">
            {variants[type].formHeader}
          </h1>
          <p className="text-muted mb-5.75 text-sm leading-5.25 font-normal">
            {variants[type].formDescription}
          </p>
          <form>
            {children}
            <Button variant="default" className="w-full">
              {type === "login" ? "Masuk" : "Buat akun"}
            </Button>
            <p className="tetx-sm text-muted mt-7 text-center leading-5.25 font-normal">
              {type === "login" ? "Belum punya akun?" : "Sudah punya akun?"}
              <Link
                to={type === "login" ? "/auth/register" : "/auth/login"}
                className="text-accent-green ml-1.5 font-medium hover:underline"
              >
                {type === "login" ? "Daftar" : "Masuk"}
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default AuthCard;
