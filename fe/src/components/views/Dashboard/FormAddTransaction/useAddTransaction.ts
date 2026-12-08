import instance from "@/lib/axios/instance";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import * as z from "zod";

const idSchema = z
  .union([z.string().min(1, "Wajib memilih kategori"), z.number()])
  .transform(Number)
  .pipe(
    z
      .int("ID kategori tidak valid")
      .min(1, "Wajib memilih kategori")
      .max(2147483647, "ID kategori tidak valid"),
  );

const amountSchema = z
  .union([z.string(), z.number()])
  .transform(String)
  .pipe(
    z
      .string()
      .min(1, "Nominal wajib diisi")
      .regex(
        /^\d{1,12}(\.\d{1,2})?$/,
        "Nominal tidak valid (maksimal 2 desimal)",
      )
      .refine((v) => Number(v) > 0, "Nominal harus lebih dari 0"),
  );

const noteSchema = z.string().trim().max(500, "Catatan maksimal 500 karakter");

const createSchema = z.object({
  categoryId: idSchema,
  amount: amountSchema,
  note: noteSchema.optional(),
  date: z.string().optional(),
});

type createSchemaValues = z.infer<typeof createSchema>;

const useAddTransaction = () => {
  const queryClient = useQueryClient();
  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(createSchema),
    defaultValues: {
      categoryId: "",
      amount: "",
      note: "",
      date: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload: createSchemaValues) => {
      const res = await instance.post("/transactions", payload);
      console.log("mutateFn: ", res.data);
      return res.data;
    },
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });

  const onSubmit = async (values: createSchemaValues) => {
    const parsedDate = values.date ? new Date(values.date) : undefined;
    const payload = {
      ...values,
      note: values.note || undefined,
      date:
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toISOString()
          : undefined,
    };

    mutate(payload);
  };

  return { control, handleSubmit, isPending, onSubmit };
};

export default useAddTransaction;
