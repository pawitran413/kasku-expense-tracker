import instance from "@/lib/axios/instance";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

interface CategoryResponse {
  id: number;
  name: string;
  type: string;
  createdAt: string;
}

const nameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama kategori wajib diisi")
    .max(50, "Nama kategori maksimal 50 karakter"),
});

export const accentColorVariant = [
  {
    dotClass: "bg-accent-coral",
    activeClass:
      "has-data-checked:bg-accent-coral dark:has-data-checked:bg-accent-coral",
  },
  {
    dotClass: "bg-accent-yellow",
    activeClass: "dark:has-data-checked:bg-accent-yellow",
  },
  {
    dotClass: "bg-accent-green",
    activeClass: "dark:has-data-checked:bg-accent-green",
  },
  {
    dotClass: "bg-accent-lilac",
    activeClass: "dark:has-data-checked:bg-accent-lilac",
  },
  {
    dotClass: "bg-accent-pink",
    activeClass: "dark:has-data-checked:bg-accent-pink",
  },
  {
    dotClass: "bg-accent-grey",
    activeClass: "dark:has-data-checked:bg-accent-grey",
  },
];

const useCategory = (setIsModalOpen: Dispatch<SetStateAction<boolean>>) => {
  const queryClient = useQueryClient();
  const { data: dataCategory } = useQuery({
    queryKey: ["category"],
    queryFn: async (): Promise<CategoryResponse[]> => {
      const res = await instance.get("/categories");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    select: (categories) =>
      categories.map((item, index) => {
        const variant = accentColorVariant[index % accentColorVariant.length];
        return {
          ...item,
          ...variant,
        };
      }),
  });

  const {
    control: controlCategory,
    handleSubmit: handleSubmitCategory,
    reset,
  } = useForm({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: "" },
  });

  const { mutate: mutateAddCategory, isPending: isPendingMutateCategory } =
    useMutation({
      mutationFn: async (payload: { name: string }) => {
        const res = await instance.post("/categories", payload);
        return res.data;
      },
      onSuccess: () => {
        reset();
        setIsModalOpen(false);
        queryClient.invalidateQueries({ queryKey: ["category"] });
      },
    });

  const onSubmitCategory = (payload: { name: string }) => {
    mutateAddCategory(payload);
  };

  return {
    controlCategory,
    dataCategory,
    handleSubmitCategory,
    isPendingMutateCategory,
    onSubmitCategory,
  };
};

export default useCategory;
