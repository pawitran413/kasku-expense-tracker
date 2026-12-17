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
import type { SelectedCategory } from "../useSettings";

interface PropTypes {
  openDeleteCategoryDialog: boolean;
  setIsOpenDeleteCategoryDialog: Dispatch<SetStateAction<boolean>>;
  selectedCategory: SelectedCategory | null;
  error: string | null;
  setError: Dispatch<SetStateAction<string | null>>;
  handleDeleteCategory: (id: number) => void;
  isPendingDeleteCategory: boolean;
}

const DeleteCategoryDialog = ({
  openDeleteCategoryDialog,
  setIsOpenDeleteCategoryDialog,
  selectedCategory,
  error,
  setError,
  handleDeleteCategory,
  isPendingDeleteCategory,
}: PropTypes) => {
  return (
    <AlertDialog
      open={openDeleteCategoryDialog}
      onOpenChange={setIsOpenDeleteCategoryDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Yakin menghapus?</AlertDialogTitle>
          <AlertDialogDescription>
            Kategori <span className="font-bold">{selectedCategory?.name}</span>
            <br />
            {error && (
              <span className="text-accent-coral text-center text-sm">
                {error}
              </span>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setError("")}>
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              if (selectedCategory) handleDeleteCategory(selectedCategory.id);
            }}
            disabled={isPendingDeleteCategory}
          >
            {isPendingDeleteCategory ? "Menghapus..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteCategoryDialog;
