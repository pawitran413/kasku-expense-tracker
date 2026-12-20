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

interface UpdateCategory {
  id: number;
  name: string;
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
    dotClass: "bg-accent-green",
    activeClass: "dark:has-data-checked:bg-accent-green",
  },
  {
    dotClass: "bg-accent-yellow",
    activeClass: "dark:has-data-checked:bg-accent-yellow",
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
    dotClass: "bg-accent-teal",
    activeClass: "dark:has-data-checked:bg-accent-teal",
  },
  {
    dotClass: "bg-accent-amber",
    activeClass: "dark:has-data-checked:bg-accent-amber",
  },
  {
    dotClass: "bg-accent-magenta",
    activeClass: "dark:has-data-checked:bg-accent-magenta",
  },
  {
    dotClass: "bg-accent-sky",
    activeClass: "dark:has-data-checked:bg-accent-sky",
  },
  {
    dotClass: "bg-accent-clay",
    activeClass: "dark:has-data-checked:bg-accent-clay",
  },
];

export const useGetCategories = () => {
  const { data: dataCategory } = useQuery({
    queryKey: ["category"],
    queryFn: async (): Promise<CategoryResponse[]> => {
      const res = await instance.get("/categories");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    select: (categories) =>
      categories
        .sort((a, b) => a.id - b.id)
        .map((item, index) => {
          const variant = accentColorVariant[index % accentColorVariant.length];
          return {
            ...item,
            ...variant,
          };
        }),
  });

  const colorCategory = dataCategory?.map((cat) => {
    return { id: cat.id, color: cat.dotClass };
  });
  if (colorCategory)
    localStorage.setItem("colorCategory", JSON.stringify(colorCategory));

  return { dataCategory };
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

export const useUpdateCategory = ({
  initialData,
  onSuccessCallback,
}: {
  initialData: UpdateCategory | null;
  onSuccessCallback?: () => void;
}) => {
  const queryClient = useQueryClient();

  const {
    control: controlUpdateCategory,
    handleSubmit: handleUpdateCategory,
    reset,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(nameSchema),
    values: { name: initialData?.name ?? "" },
  });

  const { mutate: mutateUpdateCategory, isPending: isPendingUpdateCategory } =
    useMutation({
      mutationFn: async (payload: { id: number; name: string }) => {
        if (payload) {
          const res = await instance.patch(`/categories/${payload.id}`, {
            name: payload.name,
          });
          return res.data;
        }
      },
      onSuccess: () => {
        reset();
        onSuccessCallback?.();
        queryClient.invalidateQueries({ queryKey: ["category"] });
      },
    });

  const onUpdateCategory = (payload: { name: string }) => {
    if (!initialData) return;

    mutateUpdateCategory({ id: initialData?.id, name: payload.name });
  };

  return {
    controlUpdateCategory,
    handleUpdateCategory,
    isDirty,
    isPendingUpdateCategory,
    onUpdateCategory,
    reset,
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
