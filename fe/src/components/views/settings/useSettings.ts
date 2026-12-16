import { useDeleteCategory, useGetCategories } from "@/hooks/useCategory";
import useProfile from "@/hooks/useProfile";
import type { Summary } from "@/hooks/useSummary";
import instance from "@/lib/axios/instance";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router";

interface SelectedCategory {
  id: number;
  name: string;
}

const useSettings = () => {
  const [isOpenDeleteCategoryDialog, setIsOpenDeleteCategoryDialog] =
    useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory | null>(null);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { dataCategory } = useGetCategories();
  const { dataProfile } = useProfile();
  const { mutateDeleteCategory, isPendingDeleteCategory } = useDeleteCategory({
    onSuccessCallback: () => setIsOpenDeleteCategoryDialog(false),
    onErrorCallback: (error: string | null) => setError(error),
  });

  const { data: dataSummary } = useQuery({
    queryKey: ["transactions", "summary"],
    queryFn: async (): Promise<Summary[]> => {
      const res = await instance.get("/transactions/summary");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });

  const categoryWithCount = dataCategory?.map((category) => {
    const matchedSummary = dataSummary?.find(
      (summary) => summary.categoryId === category.id,
    );

    return {
      ...category,
      count: matchedSummary ? matchedSummary.count : 0,
    };
  });

  const handleDeleteCategory = (id: number) => {
    mutateDeleteCategory(id);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("colorCategory");
    queryClient.clear();
    navigate("/auth/login", { replace: true });
  };

  return {
    categoryWithCount,
    dataProfile,
    error,
    setError,
    handleLogout,

    isPendingDeleteCategory,
    handleDeleteCategory,

    isOpenDeleteCategoryDialog,
    setIsOpenDeleteCategoryDialog,

    selectedCategory,
    setSelectedCategory,
  };
};

export default useSettings;
