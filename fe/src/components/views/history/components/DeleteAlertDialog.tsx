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
import type { TransactionItem } from "../HistoryViews";

interface PropTypes {
  isOpenDeleteDialog: boolean;
  isPendingDeleteTransaction: boolean;
  onDeleteTransaction: (id: number) => void;
  selectedTransaction: TransactionItem | null;
  setIsOpenDeleteDialog: Dispatch<SetStateAction<boolean>>;
}

const DeleteAlertDialog = ({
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
          <AlertDialogCancel className="border-muted/40 cursor-pointer rounded-full border px-4 py-1">
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              if (selectedTransaction)
                onDeleteTransaction(selectedTransaction.id);
            }}
            className="bg-text text-ink cursor-pointer rounded-full px-4 py-1"
            disabled={isPendingDeleteTransaction}
          >
            {isPendingDeleteTransaction ? "..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteAlertDialog;
