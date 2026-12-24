import instance from "@/lib/axios/instance";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useGetCategories } from "./useCategory";
import type { TransactionItem } from "@/components/views/history/useHistoryViews";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export interface Transaction {
  id: number;
  amount: string;
  categoryId: number;
  categoryName: string;
  date: string;
  note: string;
}

interface TransactionResponse {
  data: Transaction[];
  limit: number;
  page: number;
  total: number;
}

const useTransaction = () => {
  const now = new Date();
  const year = now.getFullYear();
  const [month, setMonth] = useState(now.getMonth());
  const [filterCategory, setFilterCategory] = useState("semua");

  const from = new Date(year, month, 1).toISOString();
  const to = new Date(year, month + 1, 1).toISOString();

  const { data } = useQuery({
    queryKey: ["transactions", { year, month }],
    queryFn: async (): Promise<TransactionResponse> => {
      const res = await instance.get("/transactions", { params: { from, to } });
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });

  const dataTransactions = useMemo(
    () =>
      data
        ? [...data.data].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
          )
        : [],
    [data],
  );

  const filteredTransactions = useMemo(
    () =>
      filterCategory === "semua"
        ? dataTransactions
        : dataTransactions?.filter(
            (t) => String(t.categoryId) === filterCategory,
          ),
    [dataTransactions, filterCategory],
  );

  const savedColorCategory = localStorage.getItem("colorCategory");

  const coloredTransaction = useMemo(() => {
    const parsedColorCategory: { id: number; color: string }[] =
      savedColorCategory ? JSON.parse(savedColorCategory) : [];

    return filteredTransactions.map((transaction) => {
      const matchedCategory = parsedColorCategory.find(
        (category) => category.id === transaction.categoryId,
      );

      return {
        ...transaction,
        categoryColor: matchedCategory?.color ?? "bg-gray-400",
      };
    });
  }, [filteredTransactions, savedColorCategory]);

  const totalTransaction = data?.total;

  return {
    dataTransactions,
    filterCategory,
    coloredTransaction,
    from,
    month,
    setFilterCategory,
    setMonth,
    totalTransaction,
    year,
  };
};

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

const updateSchema = createSchema.partial();

type createSchemaValues = z.infer<typeof createSchema>;
type updateSchemaValues = z.infer<typeof updateSchema>;

type UpdateTransactionInput = z.input<typeof updateSchema>;
type UpdateTransactionOutput = z.output<typeof updateSchema>;

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(createSchema),
    defaultValues: {
      categoryId: "",
      amount: "",
      note: "",
      date: new Date(
        new Date().getTime() - new Date().getTimezoneOffset() * 60000,
      )
        .toISOString()
        .slice(0, 16),
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload: createSchemaValues) => {
      const res = await instance.post("/transactions", payload);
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

export const useUpdateTransaction = ({
  initialData,
  onSuccessCallback,
}: {
  initialData: TransactionItem | null;
  onSuccessCallback: () => void;
}) => {
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    formState: { isDirty, dirtyFields },
  } = useForm<UpdateTransactionInput, unknown, UpdateTransactionOutput>({
    resolver: zodResolver(updateSchema),
    values: {
      amount: initialData?.amount?.split(".")[0].replace(/\D/g, ""),
      categoryId: String(initialData?.categoryId),
      date: initialData?.date
        ? new Date(
            new Date(initialData.date).getTime() -
              new Date(initialData.date).getTimezoneOffset() * 60000,
          )
            .toISOString()
            .slice(0, 16)
        : "",
      note: initialData?.note,
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload: updateSchemaValues) => {
      const res = await instance.patch(
        `/transactions/${initialData?.id}`,
        payload,
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      onSuccessCallback();
    },
  });

  const onSubmit = (validatedData: UpdateTransactionOutput) => {
    const changedPayload = Object.fromEntries(
      Object.keys(dirtyFields)
        .filter((key) => dirtyFields[key as keyof UpdateTransactionInput])
        .map((key) => {
          const typedKey = key as keyof UpdateTransactionOutput;

          if (typedKey === "date") {
            return [
              typedKey,
              validatedData.date
                ? new Date(validatedData.date).toISOString()
                : undefined,
            ];
          }
          return [typedKey, validatedData[typedKey]];
        }),
    ) as UpdateTransactionOutput;

    if (Object.keys(changedPayload).length === 0) {
      return;
    }

    mutate(changedPayload);
  };

  const { dataCategory } = useGetCategories();

  return {
    control,
    dataCategory,
    handleSubmit,
    isDirty,
    isPending,
    onSubmit,
  };
};

export default useTransaction;
