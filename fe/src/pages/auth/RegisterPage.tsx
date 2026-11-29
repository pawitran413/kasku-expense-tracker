import RegisterViews from "@/components/views/auth/Register/RegisterViews";

const RegisterPage = () => {
  return (
    // <AppShell>
    //   <Card className="shadow-card grid w-full max-w-250 grid-cols-2 gap-0 rounded-[36px] p-0">
    //     <CardHeader className="relative flex flex-col justify-center rounded-none bg-[#1c1c1c] p-9">
    //       <div className="static flex items-center gap-2.5">
    //         <div className="bg-accent-green text-ink flex h-9.5 w-9.5 items-center justify-center rounded-full text-lg leading-6.75 font-semibold tracking-[0.44px]">
    //           K
    //         </div>
    //         <span className="text-[22px] leading-8.25 font-semibold tracking-[-0.44px]">
    //           KasKu
    //         </span>
    //       </div>
    //       <h2 className="text-[40px] leading-11.5 font-medium tracking-[-0.8px]">
    //         Catat pengeluaran, tenang tiap hari.
    //       </h2>
    //       <p className="text-muted w-full max-w-85 text-[15px] leading-[22.5px] font-normal">
    //         Pantau anggaran bulananmu dengan tampilan yang lembut dan ramah di
    //         mata.
    //       </p>
    //     </CardHeader>
    //     <CardContent className="bg-shell px-13 py-14">
    //       <NavigationMenu className="bg-card w-full rounded-full p-1">
    //         <NavigationMenuList className="flex gap-1">
    //           <NavigationMenuItem className="flex flex-1">
    //             <NavigationMenuLink
    //               className="flex h-11 flex-1 items-center justify-center rounded-full"
    //               render={
    //                 <Link
    //                   to="/auth/login"
    //                   className="text-[15px] leading-[22.5px] font-medium"
    //                 >
    //                   Masuk
    //                 </Link>
    //               }
    //             />
    //           </NavigationMenuItem>
    //           <NavigationMenuItem className="flex flex-1">
    //             <NavigationMenuLink
    //               className="bg-accent-coral flex h-11 flex-1 items-center justify-center rounded-full"
    //               render={
    //                 <Link
    //                   to="/auth/register"
    //                   className="text-ink text-[15px] leading-[22.5px] font-medium"
    //                 >
    //                   Daftar
    //                 </Link>
    //               }
    //             />
    //           </NavigationMenuItem>
    //         </NavigationMenuList>
    //       </NavigationMenu>
    //       <h1>Selamat datang kembali</h1>
    //       <p>Masuk untuk melanjutkan mencatat pengeluaranmu.</p>
    //     </CardContent>
    //   </Card>
    // </AppShell>
    <RegisterViews></RegisterViews>
  );
};

export default RegisterPage;
