import { getExpense } from "@/api/expenseAPi";
import { useAuthStore } from "@/store/authState";
import { useQuery } from "@tanstack/react-query";

export const useUserQuery = () => {
  const user = useAuthStore((state) => state.user);

  const {
    data: expenses = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["expenses", user?.userId],
    queryFn: () => getExpense(user!.userId),
    enabled: !!user?.userId,
  });

  return {
    expenses,
    isLoading,
    error,
  };
};
