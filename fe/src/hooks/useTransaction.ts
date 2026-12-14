import instance from "@/lib/axios/instance";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

export interface Transaction {
  id: number;
  amount: string;
  categoryId: number;
  categoryName: string;
  date: string;
  note: string;
}

interface TransactionResponse {
  data: Transaction[];
  limit: number;
  page: number;
  total: number;
}

const useTransaction = () => {
  const now = new Date();
  const year = now.getFullYear();
  const [month, setMonth] = useState(now.getMonth());
  const [filterCategory, setFilterCategory] = useState("semua");

  const from = new Date(year, month, 1).toISOString();
  const to = new Date(year, month + 1, 1).toISOString();

  const { data } = useQuery({
    queryKey: ["transactions", { year, month }],
    queryFn: async (): Promise<TransactionResponse> => {
      const res = await instance.get("/transactions", { params: { from, to } });
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });

  const dataTransactions = useMemo(
    () =>
      data
        ? [...data.data].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
          )
        : [],
    [data],
  );

  const filteredTransactions = useMemo(
    () =>
      filterCategory === "semua"
        ? dataTransactions
        : dataTransactions?.filter(
            (t) => String(t.categoryId) === filterCategory,
          ),
    [dataTransactions, filterCategory],
  );

  const totalTransaction = data?.total;

  return {
    dataTransactions,
    filterCategory,
    filteredTransactions,
    from,
    month,
    setFilterCategory,
    setMonth,
    totalTransaction,
    year,
  };
};

export default useTransaction;
