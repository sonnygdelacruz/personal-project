import { api } from "@/libAxios/axios";
import { useAuthStore, type Expense } from "@/store/authState";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useExpense = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await api.delete(`/expenses/${id}`);
      return res.data;
    },
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData(
        ["expenses", user?.userId],
        (oldExpenses: Expense[] | undefined) =>
          oldExpenses
            ? oldExpenses.filter((e: Expense) => e.id !== deletedId)
            : []
      );
      toast.success("Sumakses ke eh!");
    },
    onError: (error) => {
      console.error("❌ Error deleting expense:", error);
      toast.error("Erur");
    },
  });

  return {
    deleteExpenseMutation,
  };
};
