import { create } from "zustand";
import z, { nullable, number } from "zod";

type User = {
  id: number;
  userId: number;
  username: string;
  password: string;
  profilepic?: string;
};

type AuthState = {
  user: User | null;
  userId: number;
  username: string;
  password: string;
  setUser: (user: User) => void;
  setUsername: (username: string) => void;
  setPassword: (password: string) => void;
};

export type Expense = {
  id: number;
  category: string;
  amount: number;
  date: Date;
};

type ExpenseState = {
  expense: Expense | null;
  id: number;
  category: string;
  amount: number;
  date: string | Date;
  setExpesnses: (expeneses: Expense) => void;
};

export const useExpenseStore = create<ExpenseState>((set) => ({
  expense: null,
  id: 0,
  category: "",
  amount: 0,
  date: "",
  setExpesnses: (expense) => set({ expense }),
}));

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  userId: 0,
  username: "",
  password: "",
  setUser: (user) => set({ user }),
  setUsername: (username) => set({ username }),
  setPassword: (password) => set({ password }),
}));
