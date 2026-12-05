import instance from "@/lib/axios/instance";
import { useQuery } from "@tanstack/react-query";

interface CategoryResponse {
  id: number;
  name: string;
  type: string;
  createdAt: string;
}

const useDashboard = () => {
  const accentColorVariant = [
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

  const { data: dataCategory } = useQuery({
    queryKey: ["category"],
    queryFn: async (): Promise<CategoryResponse[]> => {
      const res = await instance.get("/categories");
      return res.data;
    },
    staleTime: 1000 * 60 * 1,
    select: (categories) =>
      categories.map((item, index) => {
        const variant = accentColorVariant[index % accentColorVariant.length];
        return {
          ...item,
          ...variant,
        };
      }),
  });

  return { dataCategory };
};

export default useDashboard;
