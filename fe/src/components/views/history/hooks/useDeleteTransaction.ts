import instance from "@/lib/axios/instance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";

const useDeleteTransaction = (
  setIsOpenDeleteDialog: Dispatch<SetStateAction<boolean>>,
) => {
  const queryClient = useQueryClient();

  const {
    mutate: mutateDeleteTransaction,
    isPending: isPendingDeleteTransaction,
  } = useMutation({
    mutationFn: async (id: number) => {
      const res = await instance.delete(`/transactions/${id}`);
      return res.data;
    },
    onSuccess: () => {
      setIsOpenDeleteDialog(false);
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });

  const onDeleteTransaction = (id: number) => {
    mutateDeleteTransaction(id);
  };

  return {
    isPendingDeleteTransaction,
    onDeleteTransaction,
  };
};

export default useDeleteTransaction;
