import { api } from "@/libAxios/axios";

export const getUser = async () => {
  const res = await api.get("/user");
  return res.data;
};

export const loginUser = async (username: string, password: string) => {
  const res = await api.get("/user");
  const user = res.data;
  return user.find(
    (u: any) => u.username === username && u.password === password
  );
};
