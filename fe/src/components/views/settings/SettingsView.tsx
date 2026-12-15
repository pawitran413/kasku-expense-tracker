import AppShell from "@/components/layouts/AppShell";
import Navbar from "@/components/layouts/Navbar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Pencil, Trash } from "lucide-react";
import useSettings from "./useSettings";

const SettingsView = () => {
  const {
    categoryWithCount,
    dataProfile,
    error,
    setError,
    handleLogout,
    handleDeleteCategory,
    isPendingDeleteCategory,

    isOpenDeleteCategoryDialog,
    setIsOpenDeleteCategoryDialog,

    selectedCategory,
    setSelectedCategory,
  } = useSettings();

  return (
    <AppShell>
      <Navbar />
      <Card className="bg-shell min-h-screen w-full max-w-250 gap-6.5 rounded-none border-0 px-4.5 pt-5.5 pb-25 md:self-start md:rounded-[36px] md:px-9.5 md:py-8.5 lg:min-h-fit">
        <CardHeader className="flex flex-col gap-6.5 px-0">
          <div className="m-0 flex w-full items-center justify-between p-0">
            <div className="flex items-center gap-3">
              <div className="bg-accent-green flex h-6 w-6 items-center justify-center rounded-full">
                <div className="bg-shell flex h-5 w-5 items-center justify-center rounded-full">
                  <div className="bg-accent-green h-2 w-2 rounded-full"></div>
                </div>
              </div>
              <span className="text-muted">KasKu</span>
            </div>
            <div className="bg-accent-yellow text-ink flex h-8.5 w-8.5 items-center justify-center rounded-full">
              {dataProfile?.name.slice(0, 1).toLocaleUpperCase() ?? ""}
            </div>
          </div>
          <div>
            <p className="text-muted text-base leading-[17.6px]">Pengaturan</p>
            <h1 className="mt-1 text-4xl font-medium tracking-[-0.8px] md:text-[40px]">
              Kelola KasKu
            </h1>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4.5 px-0 lg:flex-row">
          <Card className="flex h-fit flex-1 flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
            <CardHeader className="p-0">
              <CardTitle>Kategori</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-white/10 p-0">
              {categoryWithCount?.length === 0 && (
                <p className="text-muted">Belum ada kategori tersimpan</p>
              )}
              {categoryWithCount?.map((category) => (
                <div
                  className="flex items-center justify-between"
                  key={category.id}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-3.5 w-3.5 rounded-full ${category.dotClass}`}
                    ></div>
                    <div>
                      <p className="text-[15px] font-medium">{category.name}</p>
                      <p className="text-muted text-[13px] font-normal">
                        {category.count > 0
                          ? `${category.count} transaksi`
                          : "Belum dipakai"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 py-2.5">
                    <button className="bg-card-secondary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full">
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setIsOpenDeleteCategoryDialog(true);
                        setSelectedCategory({
                          id: category.id,
                          name: category.name,
                        });
                      }}
                      className="bg-card-secondary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                    >
                      <Trash size={18} className="text-accent-coral" />
                    </button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <section className="flex flex-1 flex-col gap-4.5">
            <Card className="flex flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
              <CardHeader className="p-0">
                <CardTitle>Anggaran bulanan</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <form className="flex flex-col gap-5">
                  <Field className="flex flex-col gap-1.5">
                    <FieldLabel htmlFor="note">
                      Batas pengeluaran per bulan
                    </FieldLabel>
                    <InputGroup className="h-12.5 px-2.5">
                      <InputGroupInput
                        placeholder="0"
                        className="[appearance:textfield] text-[24px] font-medium placeholder:text-[24px] placeholder:font-medium [&::-webkit-inner-spin-button]:appearance-none"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={100}
                        id="amount"
                        onWheel={(e) => e.currentTarget.blur()}
                        autoComplete="off"
                      />
                      <InputGroupAddon className="text-muted text-lg">
                        Rp
                      </InputGroupAddon>
                    </InputGroup>
                  </Field>

                  <Button type="submit">Simpan anggaran</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="flex flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
              <CardHeader className="p-0">
                <CardTitle>Akun</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex items-center gap-3">
                  <div className="bg-accent-yellow text-ink flex h-8.5 w-8.5 items-center justify-center rounded-full">
                    {dataProfile?.name.slice(0, 1).toLocaleUpperCase() ?? ""}
                  </div>
                  <div>
                    <p className="text-[15px] font-medium">
                      {dataProfile?.name}
                    </p>
                    <p className="text-muted text-[13px] font-normal">
                      {dataProfile?.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleLogout()}
                  className="text-accent-coral mt-3 w-full cursor-pointer rounded-full border border-white/15 py-2.75 text-sm font-normal"
                >
                  Keluar
                </button>
              </CardContent>
            </Card>
          </section>
        </CardContent>
      </Card>

      <AlertDialog
        open={isOpenDeleteCategoryDialog}
        onOpenChange={setIsOpenDeleteCategoryDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Yakin menghapus?</AlertDialogTitle>
            <AlertDialogDescription>
              Kategori{" "}
              <span className="font-bold">{selectedCategory?.name}</span><br />
              {error && (
                <span className="text-accent-coral text-center text-sm">{error}</span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setError("")}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (selectedCategory) handleDeleteCategory(selectedCategory.id);
              }}
              disabled={isPendingDeleteCategory}
            >
              {isPendingDeleteCategory ? "Menghapus..." : "Hapus"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
};

export default SettingsView;
