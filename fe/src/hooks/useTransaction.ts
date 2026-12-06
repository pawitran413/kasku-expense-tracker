import instance from "@/lib/axios/instance";
import { useQuery } from "@tanstack/react-query";

interface Transaction {
  id: number;
  amount: string;
  categoryId: number;
  categoryName: string;
  date: string;
  note: string;
}

const useTransaction = () => {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async (): Promise<Transaction[]> => {
      const res = await instance.get("/transactions");
      return res.data.data;
    },
    staleTime: 1000 * 60 * 1,
  });
};

export default useTransaction;
