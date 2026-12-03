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
import useRegister from "./useRegister";
import { Controller } from "react-hook-form";

const RegisterViews = () => {
  const { control, errors, isSubmitting, handleSubmit, onSubmit } =
    useRegister();

  return (
    <AuthCard type="register">
      {errors.root && (
        <p role="alert" className="text-accent-coral mb-2">
          {errors.root?.message}
        </p>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="mb-12 flex flex-col gap-[14.5px]">
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="name" className="pl-1">
                  Nama
                </FieldLabel>
                <Input
                  {...field}
                  id="name"
                  className="h-14"
                  placeholder="Nama lengkapmu"
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email" className="pl-1">
                  Email
                </FieldLabel>
                <Input
                  {...field}
                  id="email"
                  className="h-14"
                  placeholder="nama@email.com"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  autoComplete="email"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password" className="pl-1">
                  Password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id="password"
                  placeholder="Minimal 8 karakter"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="confirm-password" className="pl-1">
                  Konfirmasi password
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id="confirm-password"
                  placeholder="Ulangi password"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          variant="default"
          className="w-full cursor-pointer"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Loading..." : "Buat akun"}
        </Button>
        <p className="text-muted mt-7 text-center text-sm leading-5.25 font-normal">
          Sudah punya akun?
          <Link
            to="/auth/login"
            className="text-accent-green ml-1.5 font-medium hover:underline"
          >
            Masuk
          </Link>
        </p>
      </form>
    </AuthCard>
  );
};

export default RegisterViews;
