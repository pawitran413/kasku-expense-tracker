import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUpdateCategory } from "@/hooks/useCategory";
import { Controller } from "react-hook-form";
import type { SelectedCategory } from "../useSettings";
import type { Dispatch, SetStateAction } from "react";

interface PropTypes {
  handleOpenChange: (isOpen: boolean) => void;
  isUpdateOpen: boolean;
  selectedCategory: SelectedCategory | null;
  setIsUpdateOpen: Dispatch<SetStateAction<boolean>>;
}

const UpdateCategoryDialog = ({
  isUpdateOpen,
  handleOpenChange,
  selectedCategory,
  setIsUpdateOpen,
}: PropTypes) => {
  const {
    controlUpdateCategory,
    isDirty,
    isPendingUpdateCategory,
    handleUpdateCategory,
    onUpdateCategory,
  } = useUpdateCategory({
    initialData: selectedCategory,
    onSuccessCallback: () => setIsUpdateOpen(false),
  });

  return (
    <Dialog open={isUpdateOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update kategori</DialogTitle>
        </DialogHeader>
        <form
          className="flex flex-col"
          onSubmit={handleUpdateCategory(onUpdateCategory)}
        >
          <Controller
            name="name"
            control={controlUpdateCategory}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="category">Nama kategori</FieldLabel>
                <Input
                  {...field}
                  id="category"
                  className="h-12.5"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button
            type="submit"
            className="mt-5"
            disabled={!isDirty || isPendingUpdateCategory}
          >
            {isPendingUpdateCategory ? "Menyimpan..." : "Simpan perubahan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCategoryDialog;
