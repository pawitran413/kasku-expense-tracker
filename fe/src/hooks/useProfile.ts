import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import instance from "@/lib/axios/instance";

export interface Profile {
  id: number;
  email: string;
  name: string;
  monthlyBudget: string | null;
}

const UpdateSchema = z
  .object({
    monthlyBudget: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === null) return null;
        const str = String(val).trim();
        return str === "" ? null : str;
      })
      .pipe(
        z
          .string()
          .regex(
            /^\d{1,12}(\.\d{1,2})?$/,
            "Nominal tidak valid (tidak negatif & maksimal 2 desimal)",
          )
          .nullable(),
      ),
  })
  .strict();

export const useProfile = () => {
  const { data: dataProfile } = useQuery({
    queryKey: ["profile"],
    queryFn: async (): Promise<Profile> => {
      const res = await instance.get("/auth/me");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { dataProfile };
};

export const useUpdateMonthlyBudget = ({
  initialData,
}: {
  initialData: string | null;
}) => {
  const queryClient = useQueryClient();

  const formatThousands = (val: string | number | null | undefined): string => {
    if (!val) return "";

    const cleanDigits = String(val).split(".")[0].replace(/\D/g, "");
    if (!cleanDigits) return "";
    return new Intl.NumberFormat("id-ID").format(Number(cleanDigits));
  };

  const unformatThousands = (val: string): string => {
    return val.replace(/\D/g, "");
  };

  const {
    control: controlMonthlyBudget,
    handleSubmit: handleSubmitMonthlyBudget,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(UpdateSchema),
    values: { monthlyBudget: initialData ?? "" },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (monthlyBudget: string | null) => {
      const res = await instance.patch("/auth/me", { monthlyBudget });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const onSubmitMonthlyBudget = ({
    monthlyBudget,
  }: {
    monthlyBudget: string | null;
  }) => {
    mutate(monthlyBudget);
  };

  return {
    controlMonthlyBudget,
    handleSubmitMonthlyBudget,
    isDirty,
    isPending,
    onSubmitMonthlyBudget,

    formatThousands,
    unformatThousands,
  };
};
