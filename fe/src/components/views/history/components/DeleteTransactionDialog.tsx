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
import type { Dispatch, SetStateAction } from "react";
import type { TransactionItem } from "../useHistoryViews";
// import type { TransactionItem } from "../HistoryViews";

interface PropTypes {
  isOpenDeleteDialog: boolean;
  isPendingDeleteTransaction: boolean;
  onDeleteTransaction: (id: number) => void;
  selectedTransaction: TransactionItem | null;
  setIsOpenDeleteDialog: Dispatch<SetStateAction<boolean>>;
}

const DeleteTransactionDialog = ({
  isOpenDeleteDialog,
  isPendingDeleteTransaction,
  onDeleteTransaction,
  selectedTransaction,
  setIsOpenDeleteDialog,
}: PropTypes) => {
  return (
    <AlertDialog open={isOpenDeleteDialog} onOpenChange={setIsOpenDeleteDialog}>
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
                      {selectedTransaction.date
                        ? new Intl.DateTimeFormat("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }).format(new Date(selectedTransaction.date))
                        : "-"}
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
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              if (selectedTransaction)
                onDeleteTransaction(selectedTransaction.id);
            }}
            disabled={isPendingDeleteTransaction}
          >
            {isPendingDeleteTransaction ? "..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTransactionDialog;
