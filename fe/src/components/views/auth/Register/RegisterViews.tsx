import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import AuthCard from "../AuthCard";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";

const RegisterViews = () => {
  return (
    <AuthCard type="register">
      <FieldGroup className="mb-12 flex flex-col gap-[14.5px]">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="name" className="pl-1">
            Nama
          </FieldLabel>
          <Input id="name" className="h-14" placeholder="Nama lengkapmu" />
        </Field>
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
          <PasswordInput id="password" placeholder="Minimal 8 karakter" />
        </Field>
        <Field className="gap-1.5">
          <FieldLabel htmlFor="confirm-password" className="pl-1">
            Konfirmasi password
          </FieldLabel>
          <PasswordInput id="confirm-password" placeholder="Ulangi password" />
        </Field>
      </FieldGroup>
    </AuthCard>
  );
};

export default RegisterViews;
