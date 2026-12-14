import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import instance from "@/lib/axios/instance";
import { isAxiosError } from "axios";
import { useLocation, useNavigate } from "react-router";

const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Nama harus diisi").max(100),
    email: z.string().trim().toLowerCase().pipe(z.email("Email tidak valid")),
    password: z.string().min(8, "Minimal 8 karakter").max(128),
    confirmPassword: z.string().min(1, "Wajib diisi"),
  })
  .refine((user) => user.password === user.confirmPassword, {
    message: "Password tidak sama",
    path: ["confirmPassword"],
  });

type registerFormValues = z.infer<typeof registerSchema>;

const useRegister = () => {
  const {
    control,
    formState: { isSubmitting, errors },
    handleSubmit,
    setError,
  } = useForm<registerFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const onSubmit = async (values: registerFormValues) => {
    const payload = {
      name: values.name,
      email: values.email,
      password: values.password,
    };

    try {
      await instance.post("/auth/register", payload);
      const loginRes = await instance.post("/auth/login", {
        email: values.email,
        password: values.password,
      });
      const token = loginRes.data?.token;
      if (!token || typeof token !== "string") {
        throw new Error("Token tidak ditemukan");
      }
      localStorage.setItem("token", token);
      navigate(from, { replace: true });
    } catch (error) {
      if (isAxiosError(error)) {
        const serverFields = error.response?.data.error;
        const fieldName =
          serverFields === "Email sudah terdaftar" ? "email" : "root";
        if (fieldName) setError(fieldName, { message: serverFields });
      } else {
        console.error(error);
      }
    }
  };

  return { control, errors, isSubmitting, handleSubmit, onSubmit };
};

export default useRegister;
