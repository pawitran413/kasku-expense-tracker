import { useProfile } from "@/hooks/useProfile";
import useSummary from "@/hooks/useSummary";
import useTransaction from "@/hooks/useTransaction";
import { useMemo } from "react";

const useDashboard = () => {
  const now = new Date();
  const today = now.getDate();
  const year = now.getFullYear();
  const month = now.getMonth();
  const budget = 300000;

  const { dataSummary, totalThisMonth: totalThisMonthDashboard } = useSummary(
    year,
    month,
    "semua",
  );
  const { dataTransactions } = useTransaction();
  const { dataProfile } = useProfile();

  const savedColorCategory = localStorage.getItem("colorCategory");
  const parsedColorCategory: { id: number; color: string }[] =
    savedColorCategory ? JSON.parse(savedColorCategory) : [];

  const dataSummaryDashboard = dataSummary
    .map((summary) => {
      const matchedCategory = parsedColorCategory.find(
        (cat) => cat.id === summary.categoryId,
      );
      return {
        ...summary,
        categoryColor: matchedCategory?.color ?? "bg-gray-400",
      };
    })
    .sort((a, b) => Number(b.total) - Number(a.total));

  const todaySpent = useMemo(() => {
    if (!dataTransactions) return 0;
    const todayLocalStr = new Date().toLocaleDateString("en-CA");

    return dataTransactions
      .filter((transaction) => {
        const txLocalStr = new Date(transaction.date).toLocaleDateString(
          "en-CA",
        );
        return txLocalStr === todayLocalStr;
      })
      .reduce((acc, item) => acc + Number(item.amount), 0);
  }, [dataTransactions]);

  const budgetPercentage = Math.round((totalThisMonthDashboard / budget) * 100);
  const remainingBudget = budget - totalThisMonthDashboard;

  const average = Math.round(totalThisMonthDashboard / today);

  return {
    average,
    budgetPercentage,
    dataSummaryDashboard,
    dataProfile,
    remainingBudget,
    todaySpent,
    totalThisMonthDashboard,
  };
};

export default useDashboard;
