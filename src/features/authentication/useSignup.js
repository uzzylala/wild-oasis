import { useMutation } from "@tanstack/react-query";
import { signup } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { mutate: mutateSignUp, isPending: isSignUp } = useMutation({
    mutationFn: signup,
    onSuccess: (user) => {
      console.log(user);
      toast.success(
        "User successfully created. Check email address to verify account",
      );
    },
  });
  return { mutateSignUp, isSignUp };
}
