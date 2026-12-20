import * as z from "zod";
import { useForm } from "react-hook-form";
import instance from "@/lib/axios/instance";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useLocation, useNavigate } from "react-router";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Email tidak valid")),
  password: z.string().min(1, "Password wajib diisi").max(128),
});
type LoginFormValues = z.infer<typeof loginSchema>;

const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const res = await instance.post("/auth/login", values);
      const token = res.data?.token;
      if (!token || typeof token !== "string") {
        setError("root", {
          message: "Token tidak ditemukan.",
        });
        return;
      }

      localStorage.setItem("token", token);
      navigate(from, { replace: true });
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.error || "Gagal terhubung ke server.";
        setError("root", { message });
      } else {
        setError("root", { message: "Terjadi kesalahan" });
      }
    }
  };

  return { control, errors, handleSubmit, isSubmitting, onSubmit };
};

export default useLogin;
