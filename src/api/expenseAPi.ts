import { api } from "@/libAxios/axios";

export const getExpense = async (userId: number) => {
  const res = await api.get(`/expenses?userId?${userId}`);
  return res.data;
};

export const deleteExpense = async (id: number) => {
  const res = await api.delete(`/expenses/${id}`);
  return res.data;
};
