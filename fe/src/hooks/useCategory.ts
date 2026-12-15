import instance from "@/lib/axios/instance";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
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

export const useGetCategories = () => {
  return useQuery({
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
};

export const useCreateCategory = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  const {
    control: controlCategory,
    handleSubmit: handleSubmitCategory,
    reset,
  } = useForm({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: "" },
  });

  const { mutate: mutateAddCategory, isPending: isPendingMutateAddCategory } =
    useMutation({
      mutationFn: async (payload: { name: string }) => {
        const res = await instance.post("/categories", payload);
        return res.data;
      },
      onSuccess: () => {
        reset();
        queryClient.invalidateQueries({ queryKey: ["category"] });
        onSuccessCallback?.();
      },
    });

  const onSubmitCategory = (payload: { name: string }) => {
    mutateAddCategory(payload);
  };

  return {
    controlCategory,
    handleSubmitCategory,
    isPendingMutateAddCategory,
    onSubmitCategory,
  };
};

export const useDeleteCategory = ({
  onSuccessCallback,
  onErrorCallback,
}: {
  onSuccessCallback?: () => void;
  onErrorCallback?: (error: string | null) => void;
}) => {
  const queryClient = useQueryClient();

  const { mutate: mutateDeleteCategory, isPending: isPendingDeleteCategory } =
    useMutation({
      mutationFn: async (id: number) => {
        const res = await instance.delete(`/categories/${id}`);
        return res.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["category"] });
        onSuccessCallback?.();
      },
      onError: (error) => {
        if (error instanceof AxiosError) {
          const errMessage = error.response?.data.error;
          onErrorCallback?.(errMessage);
        }
      },
    });

  return {
    mutateDeleteCategory,
    isPendingDeleteCategory,
  };
};
