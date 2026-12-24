import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useUpdateTransaction } from "@/hooks/useTransaction";
import type { Dispatch, SetStateAction } from "react";
import { Controller } from "react-hook-form";
import type { TransactionItem } from "../useHistoryViews";
import { formatThousands, unformatThousands } from "@/lib/utils";

interface PropTypes {
  open: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  selectedTransaction: TransactionItem | null;
}

const UpdateTransactionDialog = ({
  open,
  onOpenChange,
  selectedTransaction,
}: PropTypes) => {
  const { control, dataCategory, handleSubmit, isDirty, isPending, onSubmit } =
    useUpdateTransaction({
      initialData: selectedTransaction,
      onSuccessCallback: () => onOpenChange(false),
    });
  // console.log("dataCategory", dataCategory);
  // console.log("selectedTransaction", selectedTransaction);
  // console.log("open: ", open);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update transaksi</DialogTitle>
        </DialogHeader>
        <form
          className="flex flex-col gap-3.5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            name="amount"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="amount">Jumlah</FieldLabel>
                <InputGroup className="h-15.5 px-2.5">
                  <InputGroupInput
                    {...field}
                    value={formatThousands(field.value)}
                    placeholder="0"
                    className="[appearance:textfield] text-[26px] font-medium placeholder:text-[26px] placeholder:font-medium [&::-webkit-inner-spin-button]:appearance-none"
                    type="text"
                    inputMode="numeric"
                    id="amount"
                    aria-invalid={fieldState.invalid}
                    onWheel={(e) => e.currentTarget.blur()}
                    autoComplete="off"
                    onChange={(e) => {
                      const rawNumber = unformatThousands(e.target.value);
                      field.onChange(rawNumber);
                    }}
                  />
                  <InputGroupAddon className="text-muted text-lg">
                    Rp
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="categoryId"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel>Kategori</FieldLabel>
                <RadioGroup
                  name={field.name}
                  value={String(field.value)}
                  onValueChange={field.onChange}
                  aria-invalid={fieldState.invalid}
                  className="flex flex-wrap items-center gap-2"
                >
                  {dataCategory?.map((category) => (
                    <FieldLabel
                      key={category.id}
                      htmlFor={`update-category-${category.id}`}
                      className={`bg-card-secondary has-data-checked:text-ink cursor-pointer gap-2 border-none ${category.activeClass}`}
                    >
                      <Field
                        orientation="horizontal"
                        className="w-fit px-3.5 py-2"
                      >
                        <div
                          className={`group-has-data-checked/field-label:bg-ink h-2.5 w-2.5 self-center rounded-full ${category.dotClass}`}
                        ></div>
                        <FieldContent>
                          <FieldTitle className="text-sm font-medium">
                            {category.name}
                          </FieldTitle>
                        </FieldContent>
                        <RadioGroupItem
                          value={String(category.id)}
                          id={`update-category-${category.id}`}
                          className="sr-only"
                        />
                      </Field>
                    </FieldLabel>
                  ))}
                  {dataCategory?.length === 0 && (
                    <p className="text-muted">Belum ada kategori tersimpan</p>
                  )}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="date"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="date">Tanggal</FieldLabel>
                <Input
                  {...field}
                  id="date"
                  placeholder="0"
                  className="h-12.5 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                  type="datetime-local"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="note"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="note">Catatan (opsional)</FieldLabel>
                <Input
                  {...field}
                  id="note"
                  placeholder="Misal: Makan siang"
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
            disabled={!isDirty || isPending}
          >
            {isPending ? "Menyimpan..." : "Simpan perubahan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateTransactionDialog;
