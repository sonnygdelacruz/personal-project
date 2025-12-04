import { loginUser } from "@/api/userApi";
import { useAuthStore } from "@/store/authState";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const useLogin = () => {
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const loginUserMutation = useMutation({
    mutationFn: ({
      username,
      password,
    }: {
      username: string;
      password: string;
    }) => loginUser(username, password),
    onSuccess: (user) => {
      if (user) {
        setUser(user);
        toast.success(`Login Success! Welcome ${user.username}`);
        navigate("/home");
      } else {
        toast.error("Error username or password!");
      }
    },
    onError: () => {
      toast.error("Sever error. Please try again!");
    },
  });

  return {
    loginUserMutation,
  };
};
