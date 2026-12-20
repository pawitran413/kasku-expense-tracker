import { Controller } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useCreateCategory } from "@/hooks/useCategory";

interface PropTypes {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddCategoryDialog = ({ open, onOpenChange }: PropTypes) => {
  const {
    controlCategory,
    handleSubmitCategory,
    isPendingMutateAddCategory,
    onSubmitCategory,
  } = useCreateCategory(() => onOpenChange(false));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah kategori baru</DialogTitle>
        </DialogHeader>
        <form
          className="flex flex-col"
          onSubmit={handleSubmitCategory(onSubmitCategory)}
        >
          <Controller
            name="name"
            control={controlCategory}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="category">Nama kategori</FieldLabel>
                <Input
                  {...field}
                  id="category"
                  placeholder="Masukkan nama kategori"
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
            disabled={isPendingMutateAddCategory}
          >
            {isPendingMutateAddCategory ? "Menyimpan..." : "Simpan kategori"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCategoryDialog;
