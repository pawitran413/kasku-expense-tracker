import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useUpdateMonthlyBudget, type Profile } from "@/hooks/useProfile";
import { Controller } from "react-hook-form";

interface PropTypes {
  dataProfile?: Profile;
}

const MonthlyBudgetCard = ({ dataProfile }: PropTypes) => {
  const {
    controlMonthlyBudget,
    handleSubmitMonthlyBudget,
    isDirty,
    isPending,
    onSubmitMonthlyBudget,

    formatThousands,
    unformatThousands,
  } = useUpdateMonthlyBudget({
    initialData: dataProfile?.monthlyBudget ?? null,
  });

  return (
    <Card className="flex flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
      <CardHeader className="p-0">
        <CardTitle>Anggaran bulanan</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <form
          className="flex flex-col gap-5"
          onSubmit={handleSubmitMonthlyBudget(onSubmitMonthlyBudget)}
        >
          <Controller
            name="monthlyBudget"
            control={controlMonthlyBudget}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="note">
                  Batas pengeluaran per bulan
                </FieldLabel>
                <InputGroup className="h-12.5 px-2.5">
                  <InputGroupInput
                    {...field}
                    value={formatThousands(field.value)}
                    placeholder="0"
                    className="[appearance:textfield] text-[24px] font-medium placeholder:text-[24px] placeholder:font-medium [&::-webkit-inner-spin-button]:appearance-none"
                    type="text"
                    inputMode="numeric"
                    min={0}
                    step={100}
                    id="amount"
                    onWheel={(e) => e.currentTarget.blur()}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const rawNumber = unformatThousands(e.target.value);
                      field.onChange(rawNumber);
                    }}
                  />
                  <InputGroupAddon className="text-muted text-lg">
                    Rp
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button type="submit" disabled={isPending || !isDirty}>
            {isPending ? "Menyimpan..." : "Simpan anggaran"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default MonthlyBudgetCard;
