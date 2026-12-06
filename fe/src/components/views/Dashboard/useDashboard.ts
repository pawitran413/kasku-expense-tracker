import useCategory from "@/hooks/useCategory";

const useDashboard = () => {
  const { data: dataCategory } = useCategory();

  return { dataCategory };
};

export default useDashboard;
