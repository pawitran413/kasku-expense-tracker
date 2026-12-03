import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import AuthCard from "../AuthCard";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import useLogin from "./useLogin";
import { Controller } from "react-hook-form";

const LoginViews = () => {
  const { control, errors, handleSubmit, isSubmitting, onSubmit } = useLogin();

  return (
    <AuthCard type="login">
      <form onSubmit={handleSubmit(onSubmit)}>
        {errors.root && (
          <p role="alert" className="text-accent-coral mb-2">
            {errors.root.message}
          </p>
        )}
        <FieldGroup className="mb-12 flex flex-col gap-[14.5px]">
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5">
                <FieldLabel htmlFor="email" className="pl-1">
                  Email
                </FieldLabel>
                <Input
                  {...field}
                  id="email"
                  className="h-14"
                  placeholder="nama@email.com"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.error && (
                  <FieldError
                    errors={[{ message: fieldState.error.message }]}
                  />
                )}
              </Field>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5">
                <FieldLabel htmlFor="password" className="pl-1">
                  Password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id="password"
                  placeholder="Masukkan password"
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[{ message: fieldState.error?.message }]} />
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          variant="default"
          className="w-full"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Loading..." : "Masuk"}
        </Button>
        <p className="tetx-sm text-muted mt-7 text-center leading-5.25 font-normal">
          Belum punya akun?
          <Link
            to="/auth/register"
            className="text-accent-green ml-1.5 font-medium hover:underline"
          >
            Daftar
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default LoginViews;
