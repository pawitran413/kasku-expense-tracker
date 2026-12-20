import {
  useDeleteCategory,
  useGetCategories,
  useUpdateCategory,
} from "@/hooks/useCategory";
import { useProfile } from "@/hooks/useProfile";
import { useGetAllSummary } from "@/hooks/useSummary";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router";

export interface SelectedCategory {
  id: number;
  name: string;
}

const useSettings = () => {
  const [openDeleteCategoryDialog, setOpenDeleteCategoryDialog] =
    useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory | null>(null);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { dataAllSummary: dataSummary } = useGetAllSummary();
  const { dataCategory } = useGetCategories();
  const { dataProfile } = useProfile();
  const { mutateDeleteCategory, isPendingDeleteCategory } = useDeleteCategory({
    onSuccessCallback: () => setOpenDeleteCategoryDialog(false),
    onErrorCallback: (error: string | null) => setError(error),
  });
  const { reset } = useUpdateCategory({
    initialData: selectedCategory,
    onSuccessCallback: () => setIsUpdateOpen(false),
  });

  const categoryWithCount = dataCategory
    ?.map((category) => {
      const matchedSummary = dataSummary?.find(
        (summary) => summary.categoryId === category.id,
      );

      return {
        ...category,
        count: matchedSummary ? matchedSummary.count : 0,
      };
    })
    .sort((a, b) => b.count - a.count);

  const handleDeleteCategory = (id: number) => {
    mutateDeleteCategory(id);
  };

  // const onUpdateCategory = () => {};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("colorCategory");
    queryClient.clear();
    navigate("/auth/login", { replace: true });
  };

  const handleOpenChange = (isOpen: boolean) => {
    setIsUpdateOpen(isOpen);
    if (!isOpen) {
      setSelectedCategory(null);
      reset();
    }
  };

  return {
    categoryWithCount,
    dataProfile,
    error,
    setError,
    handleLogout,

    isPendingDeleteCategory,
    handleDeleteCategory,

    openDeleteCategoryDialog,
    setOpenDeleteCategoryDialog,

    isUpdateOpen,
    setIsUpdateOpen,
    handleOpenChange,

    selectedCategory,
    setSelectedCategory,
  };
};

export default useSettings;
