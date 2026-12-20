import {
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Summary } from "@/hooks/useSummary";
import type { Dispatch, SetStateAction } from "react";

interface PropTypes {
  dataSummary: Summary[];
  filterCategory: string;
  from: string;
  setFilterCategory: Dispatch<SetStateAction<string>>;
  setMonth: Dispatch<SetStateAction<number>>;
  totalThisMonth: number;
  totalTransaction?: number;
  totalTransactionPerCategory: number;
}

const HistoryControls = ({
  dataSummary,
  filterCategory,
  from,
  setFilterCategory,
  setMonth,
  totalThisMonth,
  totalTransaction,
  totalTransactionPerCategory,
}: PropTypes) => {
  return (
    <>
      <section className="flex w-full flex-col items-center gap-6 lg:flex-row">
        <div className="flex w-full gap-2">
          <button
            type="button"
            onClick={() => {
              setFilterCategory("semua");
              setMonth((prev) => prev - 1);
            }}
            className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
          >
            <img src="sign.svg" alt="before" className="mr-1 rotate-180" />
          </button>
          <div className="bg-card flex h-11 w-full items-center rounded-full px-4.5">
            {new Intl.DateTimeFormat("id-ID", {
              month: "long",
              year: "numeric",
            }).format(new Date(from))}
          </div>
          <button
            onClick={() => {
              setFilterCategory("semua");
              setMonth((prev) => prev + 1);
            }}
            className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
          >
            <img src="sign.svg" alt="after" className="mx-auto" />
          </button>
        </div>
        <div className="flex w-full gap-2.5">
          <div className="bg-accent-coral flex w-full flex-col rounded-[18px] px-3.5 py-3">
            <p className="text-[13px] font-normal text-[#5a3425]">
              Total bulan ini
            </p>
            <p className="text-ink text-lg font-medium">
              Rp{new Intl.NumberFormat("id-ID").format(totalThisMonth)}
            </p>
          </div>
          <div className="bg-card flex w-full flex-col rounded-[18px] px-3.5 py-3">
            <p className="text-muted text-[13px] font-normal">
              Jumlah transaksi
            </p>
            <p className="text-lg font-medium">
              {filterCategory === "semua"
                ? totalTransaction
                : totalTransactionPerCategory}
            </p>
          </div>
        </div>
      </section>
      <section>
        <RadioGroup
          className="flex scrollbar-none gap-2 overflow-x-auto"
          value={filterCategory}
          onValueChange={setFilterCategory}
        >
          <FieldLabel
            key="semua"
            htmlFor="semua"
            className="bg-card-secondary dark:has-data-checked:bg-accent-coral relative flex shrink-0 gap-1.75 rounded-full border-none px-3.5 py-2 font-normal"
          >
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>
                  <span className="group-has-data-checked/field-label:text-ink text-sm">
                    Semua
                  </span>
                  <span className="text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink flex items-center rounded-full bg-[#444444] px-1.75 pt-1 text-[11px]">
                    {totalTransaction}
                  </span>
                </FieldTitle>
              </FieldContent>
              <RadioGroupItem value="semua" id="semua" className="sr-only" />
            </Field>
          </FieldLabel>
          {dataSummary?.map((category) => (
            <FieldLabel
              key={category.categoryId}
              htmlFor={category.categoryName.toLowerCase()}
              className="bg-card-secondary dark:has-data-checked:bg-accent-coral relative flex shrink-0 gap-1.75 rounded-full border-none px-3.5 py-2 font-normal"
            >
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>
                    <span className="group-has-data-checked/field-label:text-ink text-sm">
                      {category.categoryName}
                    </span>
                    <span className="text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink flex items-center rounded-full bg-[#444444] px-1.75 pt-1 text-[11px]">
                      {category.count}
                    </span>
                  </FieldTitle>
                </FieldContent>
                <RadioGroupItem
                  value={String(category.categoryId)}
                  id={category.categoryName.toLowerCase()}
                  className="sr-only"
                />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </section>
    </>
  );
};

export default HistoryControls;
