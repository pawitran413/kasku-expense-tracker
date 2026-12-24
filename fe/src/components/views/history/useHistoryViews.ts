import { useState } from "react";

export interface TransactionItem {
  id: number;
  note?: string;
  category?: string;
  categoryId?: number;
  date?: string;
  amount?: string;
}

const useHistoryViews = () => {
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [isOpenUpdateDialog, setIsOpenUpdateDialog] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionItem | null>(null);

  return {
    isOpenDeleteDialog,
    setIsOpenDeleteDialog,

    isOpenUpdateDialog,
    setIsOpenUpdateDialog,

    selectedTransaction,
    setSelectedTransaction,
  };
};

export default useHistoryViews;
