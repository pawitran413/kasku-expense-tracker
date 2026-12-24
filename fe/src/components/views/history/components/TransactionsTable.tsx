import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import { type Transaction } from "@/hooks/useTransaction";
import type { TransactionItem } from "../useHistoryViews";

interface ColoredTransaction extends Transaction {
  categoryColor: string;
}

interface PropTypes {
  dataTransactions: Transaction[];
  coloredTransaction: ColoredTransaction[];
  setIsOpenDeleteDialog: Dispatch<SetStateAction<boolean>>;
  setIsOpenUpdateDialog: Dispatch<SetStateAction<boolean>>;
  setSelectedTransaction: Dispatch<SetStateAction<TransactionItem | null>>;
}

const TransactionsTable = ({
  dataTransactions,
  coloredTransaction,
  setIsOpenDeleteDialog,
  setIsOpenUpdateDialog,
  setSelectedTransaction,
}: PropTypes) => {
  return (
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
        {coloredTransaction?.map((t) => (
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
                  className={`${t.categoryColor} h-2 w-2 rounded-full`}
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
                <DropdownMenuTrigger className="flex cursor-pointer items-center">
                  <EllipsisVertical size={15} />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() => {
                        setSelectedTransaction({
                          id: t.id,
                          date: t.date,
                          note: t.note,
                          categoryId: t.categoryId,
                          amount: t.amount,
                        });
                        setIsOpenUpdateDialog(true);
                      }}
                    >
                      Edit
                    </DropdownMenuItem>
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
            <TableCell colSpan={4} className="text-center">
              Belum ada transaksi
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default TransactionsTable;
