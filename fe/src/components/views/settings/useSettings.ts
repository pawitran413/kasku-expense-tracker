import { useDeleteCategory, useGetCategories } from "@/hooks/useCategory";
import useProfile from "@/hooks/useProfile";
import { useQueryClient } from "@tanstack/react-query";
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
  const { data: dataCategory } = useGetCategories();
  const { dataProfile } = useProfile();
  const { mutateDeleteCategory, isPendingDeleteCategory } = useDeleteCategory(
    () => setIsOpenDeleteCategoryDialog(false),
  );
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleDeleteCategory = (id: number) => {
    mutateDeleteCategory(id);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    queryClient.clear();
    navigate("/auth/login", { replace: true });
  };

  return {
    dataCategory,
    dataProfile,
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
