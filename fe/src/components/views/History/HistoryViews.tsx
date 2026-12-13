import AppShell from "@/components/layouts/AppShell";
import Navbar from "@/components/layouts/Navbar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useTransaction from "@/hooks/useTransaction";
import useSummary from "../../../hooks/useSummary";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "lucide-react";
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
import { useState } from "react";
import useDeleteTransaction from "./useDeleteTransaction";

interface TransactionItem {
  id: number;
  note: string;
  category: string;
  date: string;
  amount: string;
}

const HistoryViews = () => {
  const {
    dataTransactions,
    filterCategory,
    filteredTransactions,
    from,
    month,
    setFilterCategory,
    setMonth,
    totalTransaction,
    year,
  } = useTransaction();
  const { dataSummary, totalThisMonth, totalTransactionPerCategory } =
    useSummary(year, month, filterCategory);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionItem | null>(null);
  const { isPendingDeleteTransaction, onDeleteTransaction } =
    useDeleteTransaction(setIsOpenDeleteDialog);

  return (
    <AppShell>
      <Navbar />
      <Card className="bg-shell min-h-screen w-full max-w-250 gap-6.5 rounded-none border-0 px-4.5 pt-5.5 pb-25 md:self-start md:rounded-[36px] md:px-9.5 md:py-8.5">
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
              A
            </div>
          </div>
          <div>
            <p className="text-muted text-base leading-[17.6px]">Riwayat</p>
            <h1 className="mt-1 text-4xl font-medium tracking-[-0.8px] md:text-[40px]">
              Daftar transaksi
            </h1>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4.5 px-0">
          <section className="flex w-full flex-col items-center gap-6 lg:flex-row">
            <div className="flex w-full gap-2">
              <button
                type="button"
                onClick={() => {
                  setFilterCategory("semua");
                  setMonth((prev) => prev - 1);
                }}
                className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <img src="sign.svg" alt="before" className="mr-1 rotate-180" />
              </button>
              <div className="bg-card flex h-11 w-full items-center rounded-full px-4.5">
                {new Intl.DateTimeFormat("id-ID", {
                  month: "long",
                  year: "numeric",
                }).format(new Date(from))}
              </div>
              <button
                onClick={() => {
                  setFilterCategory("semua");
                  setMonth((prev) => prev + 1);
                }}
                className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <img src="sign.svg" alt="after" className="mx-auto" />
              </button>
            </div>
            <div className="flex w-full gap-2.5">
              <div className="bg-accent-coral flex w-full flex-col rounded-[18px] px-3.5 py-3">
                <p className="text-[13px] font-normal text-[#5a3425]">
                  Total bulan ini
                </p>
                <p className="text-ink text-lg font-medium">
                  Rp{new Intl.NumberFormat("id-ID").format(totalThisMonth)}
                </p>
              </div>
              <div className="bg-card flex w-full flex-col rounded-[18px] px-3.5 py-3">
                <p className="text-muted text-[13px] font-normal">
                  Jumlah transaksi
                </p>
                <p className="text-lg font-medium">
                  {filterCategory === "semua"
                    ? totalTransaction
                    : totalTransactionPerCategory}
                </p>
              </div>
            </div>
          </section>
          <section>
            <RadioGroup
              className="flex scrollbar-none gap-2 overflow-x-auto"
              value={filterCategory}
              onValueChange={setFilterCategory}
            >
              <FieldLabel
                key="semua"
                htmlFor="semua"
                className="bg-card-secondary dark:has-data-checked:bg-accent-coral relative flex shrink-0 gap-1.75 rounded-full border-none px-3.5 py-2 font-normal"
              >
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>
                      <span className="group-has-data-checked/field-label:text-ink text-sm">
                        Semua
                      </span>
                      <span className="text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink flex items-center rounded-full bg-[#444444] px-1.75 pt-1 text-[11px]">
                        {totalTransaction}
                      </span>
                    </FieldTitle>
                  </FieldContent>
                  <RadioGroupItem
                    value="semua"
                    id="semua"
                    className="sr-only"
                  />
                </Field>
              </FieldLabel>
              {dataSummary?.map((category) => (
                <FieldLabel
                  key={category.categoryId}
                  htmlFor={category.categoryName.toLowerCase()}
                  className="bg-card-secondary dark:has-data-checked:bg-accent-coral relative flex shrink-0 gap-1.75 rounded-full border-none px-3.5 py-2 font-normal"
                >
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>
                        <span className="group-has-data-checked/field-label:text-ink text-sm">
                          {category.categoryName}
                        </span>
                        <span className="text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink flex items-center rounded-full bg-[#444444] px-1.75 pt-1 text-[11px]">
                          {category.count}
                        </span>
                      </FieldTitle>
                    </FieldContent>
                    <RadioGroupItem
                      value={String(category.categoryId)}
                      id={category.categoryName.toLowerCase()}
                      className="sr-only"
                    />
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </section>
          <section className="bg-card rounded-[24px] px-3.5 py-2.5">
            <Table>
              <TableHeader className="[&_tr]:hover:bg-transparent">
                <TableRow className="[&_th]:text-muted border-neutral-700 [&_th]:text-[13px] [&_th]:font-normal">
                  <TableHead className="w-27.5">Tanggal</TableHead>
                  <TableHead>Transaksi</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                  <TableHead className="w-1" />
                </TableRow>
              </TableHeader>
              <TableBody className="[&_td]:py-3.75 [&_tr]:hover:bg-transparent">
                {filteredTransactions?.map((t) => (
                  <TableRow className="border-neutral-700" key={t.id}>
                    <TableCell className="text-muted text-sm font-normal">
                      {new Intl.DateTimeFormat("id-ID", {
                        day: "numeric",
                        month: "short",
                      }).format(new Date(t.date))}
                    </TableCell>
                    <TableCell>
                      <p className="text-[15px] font-medium">{t.note}</p>
                      <p className="text-muted flex items-center gap-1.5 text-xs font-normal">
                        <span
                          className={`bg-accent-yellow h-2 w-2 rounded-full`}
                        ></span>
                        {t.categoryName}
                      </p>
                    </TableCell>
                    <TableCell className="text-right text-[15px] font-medium">
                      Rp
                      {new Intl.NumberFormat("id-ID").format(Number(t.amount))}
                    </TableCell>
                    <TableCell className="w-1 pl-2 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center">
                          <EllipsisVertical size={15} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuGroup>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => {
                                setSelectedTransaction({
                                  id: t.id,
                                  date: t.date,
                                  note: t.note,
                                  category: t.categoryName,
                                  amount: t.amount,
                                });
                                setIsOpenDeleteDialog(true);
                              }}
                            >
                              Hapus
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {dataTransactions.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center">
                      Belum ada transaksi
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            <AlertDialog
              open={isOpenDeleteDialog}
              onOpenChange={setIsOpenDeleteDialog}
            >
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Yakin menghapus?</AlertDialogTitle>
                  <AlertDialogDescription>
                    {selectedTransaction && (
                      <table className="w-full">
                        <tbody>
                          <tr>
                            <th>Tanggal:</th>
                            <td>
                              {new Intl.DateTimeFormat("id-ID", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }).format(new Date(selectedTransaction.date))}
                            </td>
                          </tr>
                          <tr>
                            <th>Note:</th>
                            <td>{selectedTransaction.note}</td>
                          </tr>
                          <tr>
                            <th className="pr-5">Kategori:</th>
                            <td>{selectedTransaction.category}</td>
                          </tr>
                          <tr>
                            <th>Jumlah:</th>
                            <td>
                              Rp
                              {new Intl.NumberFormat("id-ID").format(
                                Number(selectedTransaction.amount),
                              )}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="border-muted/40 rounded-full border px-4 py-1">
                    Batal
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      if (selectedTransaction)
                        onDeleteTransaction(selectedTransaction.id);
                    }}
                    className="bg-text text-ink rounded-full px-4 py-1"
                    disabled={isPendingDeleteTransaction}
                  >
                    {isPendingDeleteTransaction ? "..." : "Hapus"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </section>
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default HistoryViews;
