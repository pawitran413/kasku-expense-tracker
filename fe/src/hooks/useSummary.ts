import instance from "@/lib/axios/instance";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

export interface Summary {
  categoryId: number;
  categoryName: string;
  count: number;
  total: string;
}

const useSummary = (year: number, month: number, filterCategory: string) => {
  const from = new Date(year, month, 1).toISOString();
  const to = new Date(year, month + 1, 1).toISOString();

  const { data } = useQuery({
    queryKey: ["transactions", "summary", { year, month }],
    queryFn: async (): Promise<Summary[]> => {
      const res = await instance.get(`/transactions/summary`, {
        params: { from, to },
      });
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });

  const dataSummary = useMemo(() => {
    if (!data) return [];
    return [...data].sort((a, b) => b.count - a.count);
  }, [data]);

  const activeSummary = dataSummary?.filter(
    (summary) => String(summary.categoryId) === filterCategory,
  );

  const totalThisMonth =
    filterCategory === "semua"
      ? (dataSummary?.reduce((acc, item) => acc + Number(item.total), 0) ?? 0)
      : (activeSummary?.reduce((acc, item) => acc + Number(item.total), 0) ??
        0);

  const totalTransactionPerCategory = activeSummary[0]?.count ?? 0;

  return { dataSummary, totalThisMonth, totalTransactionPerCategory };
};

export const useGetAllSummary = () => {
  const { data: dataAllSummary } = useQuery({
    queryKey: ["transactions", "summary"],
    queryFn: async (): Promise<Summary[]> => {
      const res = await instance.get("/transactions/summary");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { dataAllSummary };
};

export default useSummary;
