import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import AuthCard from "../AuthCard";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

const LoginViews = () => {
  return (
    <AuthCard type="login">
      <form action="">
        <FieldGroup className="mb-12 flex flex-col gap-[14.5px]">
          <Field className="gap-1.5">
            <FieldLabel htmlFor="email" className="pl-1">
              Email
            </FieldLabel>
            <Input id="email" className="h-14" placeholder="nama@email.com" />
          </Field>
          <Field className="gap-1.5">
            <FieldLabel htmlFor="password" className="pl-1">
              Passoword
            </FieldLabel>
            <PasswordInput id="password" placeholder="Masukkan password" />
          </Field>
        </FieldGroup>
        <Button variant="default" className="w-full">
          Masuk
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
