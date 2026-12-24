import AppShell from "@/components/layouts/AppShell";
import Navbar from "@/components/layouts/Navbar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import useTransaction from "@/hooks/useTransaction";
import useSummary from "../../../hooks/useSummary";
import useDeleteTransaction from "./hooks/useDeleteTransaction";
import DeleteTransactionDialog from "./components/DeleteTransactionDialog";
import TransactionsTable from "./components/TransactionsTable";
import HistoryControls from "./components/HistoryControls";
import { useProfile } from "@/hooks/useProfile";
import UpdateTransactionDialog from "./components/UpdateTransactionDialog";
import useHistoryViews from "./useHistoryViews";

const HistoryViews = () => {
  const {
    dataTransactions,
    filterCategory,
    coloredTransaction,
    from,
    month,
    setFilterCategory,
    setMonth,
    totalTransaction,
    year,
  } = useTransaction();
  const { dataSummary, totalThisMonth, totalTransactionPerCategory } =
    useSummary(year, month, filterCategory);
  const {
    isOpenDeleteDialog,
    setIsOpenDeleteDialog,
    isOpenUpdateDialog,
    setIsOpenUpdateDialog,
    selectedTransaction,
    setSelectedTransaction,
  } = useHistoryViews();

  const { isPendingDeleteTransaction, onDeleteTransaction } =
    useDeleteTransaction(setIsOpenDeleteDialog);
  const { dataProfile } = useProfile();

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
              {dataProfile?.name.slice(0, 1).toLocaleUpperCase() ?? ""}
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
          <HistoryControls
            dataSummary={dataSummary}
            filterCategory={filterCategory}
            from={from}
            setFilterCategory={setFilterCategory}
            setMonth={setMonth}
            totalThisMonth={totalThisMonth}
            totalTransaction={totalTransaction}
            totalTransactionPerCategory={totalTransactionPerCategory}
          />

          <section className="bg-card rounded-[24px] px-3.5 py-2.5">
            <TransactionsTable
              dataTransactions={dataTransactions}
              coloredTransaction={coloredTransaction}
              setIsOpenDeleteDialog={setIsOpenDeleteDialog}
              setIsOpenUpdateDialog={setIsOpenUpdateDialog}
              setSelectedTransaction={setSelectedTransaction}
            />

            <DeleteTransactionDialog
              isOpenDeleteDialog={isOpenDeleteDialog}
              isPendingDeleteTransaction={isPendingDeleteTransaction}
              onDeleteTransaction={onDeleteTransaction}
              selectedTransaction={selectedTransaction}
              setIsOpenDeleteDialog={setIsOpenDeleteDialog}
            />
          </section>
        </CardContent>
      </Card>

      <UpdateTransactionDialog
        open={isOpenUpdateDialog}
        onOpenChange={setIsOpenUpdateDialog}
        selectedTransaction={selectedTransaction}
      />
    </AppShell>
  );
};

export default HistoryViews;
