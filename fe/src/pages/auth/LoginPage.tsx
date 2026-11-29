import LoginViews from "@/components/views/auth/Login/LoginViews";

const LoginPage = () => {
  return (
    // <AppShell>
    //   <Card className="grid w-full max-w-250 grid-cols-2 gap-0 rounded-[36px] p-0 shadow-card">
    //     <CardHeader className="flex flex-col justify-center rounded-none bg-[#1c1c1c] p-9">
    //       <div className="mb-auto flex items-center gap-2.5">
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
    //       <p className="text-muted mb-auto w-full max-w-85 text-[15px] leading-[22.5px] font-normal">
    //         Pantau anggaran bulananmu dengan tampilan yang lembut dan ramah di
    //         mata.
    //       </p>
    //     </CardHeader>
    //     <CardContent className="bg-shell px-13 py-14">
    //       <NavigationMenu className="bg-card mb-7 w-full rounded-full p-1">
    //         <NavigationMenuList className="flex gap-1">
    //           <NavigationMenuItem className="flex flex-1">
    //             <NavigationMenuLink
    //               className="bg-accent-coral flex h-11 flex-1 items-center justify-center rounded-full"
    //               render={
    //                 <Link
    //                   to="/auth/login"
    //                   className="text-ink text-[15px] leading-[22.5px] font-medium"
    //                 >
    //                   Masuk
    //                 </Link>
    //               }
    //             />
    //           </NavigationMenuItem>
    //           <NavigationMenuItem className="flex flex-1">
    //             <NavigationMenuLink
    //               className="flex h-11 flex-1 items-center justify-center rounded-full"
    //               render={
    //                 <Link
    //                   to="/auth/register"
    //                   className="text-[15px] leading-[22.5px] font-medium"
    //                 >
    //                   Daftar
    //                 </Link>
    //               }
    //             />
    //           </NavigationMenuItem>
    //         </NavigationMenuList>
    //       </NavigationMenu>
    //       <h1 className="mb-1.5 text-[32px] leading-[36.8px] font-medium tracking-[-0.64px]">
    //         Selamat datang kembali
    //       </h1>
    //       <p className="text-muted mb-5.75 text-sm leading-5.25 font-normal">
    //         Masuk untuk melanjutkan mencatat pengeluaranmu.
    //       </p>
    //       <form>
    //         <FieldGroup className="mb-12 flex flex-col gap-[14.5px]">
    //           <Field className="gap-1.5">
    //             <FieldLabel htmlFor="email" className="pl-1">
    //               Email
    //             </FieldLabel>
    //             <Input
    //               id="email"
    //               className="h-14"
    //               placeholder="nama@email.com"
    //             />
    //           </Field>
    //           <Field className="gap-1.5">
    //             <FieldLabel htmlFor="password" className="pl-1">
    //               Passoword
    //             </FieldLabel>
    //             <Input
    //               id="password"
    //               className="h-14"
    //               placeholder="Masukkan password"
    //             />
    //           </Field>
    //         </FieldGroup>
    //         <Button variant="default" className="w-full">
    //           Masuk
    //         </Button>
    //         <p className="tetx-sm text-muted mt-7 text-center leading-5.25 font-normal">
    //           Belum punya akun?
    //           <a
    //             href="/auth/register"
    //             className="text-accent-green ml-1.5 font-medium hover:underline"
    //           >
    //             Daftar
    //           </a>
    //         </p>
    //       </form>
    //     </CardContent>
    //   </Card>
    // </AppShell>
    <LoginViews></LoginViews>
  );
};

export default LoginPage;
