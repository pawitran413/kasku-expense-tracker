import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
import useAddTransaction from "./useAddTransaction";
import { Controller } from "react-hook-form";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateCategory, useGetCategories } from "@/hooks/useCategory";

const FormAddTransaction = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: dataCategory } = useGetCategories();
  const {
    controlCategory,
    handleSubmitCategory,
    isPendingMutateAddCategory,
    onSubmitCategory,
  } = useCreateCategory(() => setIsModalOpen(false));
  const { control, handleSubmit, isPending, onSubmit } = useAddTransaction();

  console.log("isModalOpen", isModalOpen);

  return (
    <>
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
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

      <Card className="flex flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
        <CardHeader className="p-0">
          <p className="text-base font-medium">Tambah Transaksi</p>
        </CardHeader>
        <CardContent className="p-0">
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
                      placeholder="0"
                      className="[appearance:textfield] text-[26px] font-medium placeholder:text-[26px] placeholder:font-medium [&::-webkit-inner-spin-button]:appearance-none"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={100}
                      id="amount"
                      aria-invalid={fieldState.invalid}
                      onWheel={(e) => e.currentTarget.blur()}
                      autoComplete="off"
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
                    value={field.value}
                    onValueChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                    className="flex flex-wrap items-center gap-2"
                  >
                    {dataCategory?.map((category) => (
                      <FieldLabel
                        key={category.id}
                        htmlFor={category.name.toLowerCase()}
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
                            value={category.id}
                            id={category.name.toLowerCase()}
                            className="sr-only"
                          />
                        </Field>
                      </FieldLabel>
                    ))}
                    {dataCategory?.length === 0 && (
                      <p className="text-muted">Belum ada kategori tersimpan</p>
                    )}
                    <button
                      className="bg-card-secondary text-muted cursor-pointer rounded-full border-none px-3.5 py-2 text-sm font-medium"
                      type="button"
                      onClick={() => setIsModalOpen((prev) => !prev)}
                    >
                      + Tambah Kategori
                    </button>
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

            <Button type="submit" className="mt-5">
              {isPending ? "Menyimpan..." : "Simpan transaksi"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default FormAddTransaction;
