import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import AuthCard from "../AuthCard";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";

const LoginViews = () => {
  return (
    <AuthCard type="login">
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
    </AuthCard>
  );
};

export default LoginViews;
