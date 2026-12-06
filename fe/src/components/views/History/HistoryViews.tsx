import AppShell from "@/components/layouts/AppShell";
import Navbar from "@/components/layouts/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useCategory from "@/hooks/useCategory";
import useTransaction from "@/hooks/useTransaction";

const HistoryViews = () => {
  const { data: categoryFilter } = useCategory();
  const { data: dataTransactions } = useTransaction();

  return (
    <AppShell>
      <Navbar />
      <Card className="bg-shell w-full max-w-250 gap-6.5 rounded-none border-0 px-4.5 pt-5.5 pb-25 md:rounded-[36px] md:px-9.5 md:py-8.5">
        <CardHeader className="flex flex-col gap-6.5 px-0">
          <div className="m-0 flex w-full items-center justify-between p-0">
            <div className="flex items-center gap-3">
              <div className="bg-accent-green flex h-6 w-6 items-center justify-center rounded-full">
                <div className="bg-shell flex h-5 w-5 items-center justify-center rounded-full">
                  <div className="bg-accent-green h-2 w-2 rounded-full"></div>
                </div>
              </div>
              <span className="text-muted">KasKu</span>
            </div>
            <div className="bg-accent-yellow text-ink flex h-8.5 w-8.5 items-center justify-center rounded-full">
              A
            </div>
          </div>
          <div>
            <p className="text-muted text-base leading-[17.6px]">Riwayat</p>
            <h1 className="mt-1 text-4xl font-medium tracking-[-0.8px] md:text-[40px]">
              Daftar transaksi
            </h1>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4.5 px-0">
          <section className="flex w-full flex-col items-center gap-6 lg:flex-row">
            <div className="flex w-full gap-2">
              <Button className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full">
                <img src="sign.svg" alt="before" className="mr-1 rotate-180" />
              </Button>
              <div className="bg-card flex h-11 w-full items-center rounded-full px-4.5">
                November 2026 (bulan ini)
              </div>
              <Button className="bg-card hover:bg-card/70 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full">
                <img src="sign.svg" alt="after" className="mx-auto" />
              </Button>
            </div>
            <div className="flex w-full gap-2.5">
              <div className="bg-accent-coral flex w-full flex-col rounded-[18px] px-3.5 py-3">
                <p className="text-[13px] font-normal text-[#5a3425]">
                  Total bulan ini
                </p>
                <p className="text-ink text-lg font-medium">Rp1.035.000</p>
              </div>
              <div className="bg-card flex w-full flex-col rounded-[18px] px-3.5 py-3">
                <p className="text-muted text-[13px] font-normal">
                  Jumlah transaksi
                </p>
                <p className="text-lg font-medium">11</p>
              </div>
            </div>
          </section>
          <section>
            <RadioGroup
              className="flex scrollbar-none gap-2 overflow-x-auto"
              defaultValue="semua"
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
                        1
                      </span>
                    </FieldTitle>
                  </FieldContent>
                  <RadioGroupItem
                    value="semua"
                    id="semua"
                    className="sr-only"
                  />
                </Field>
              </FieldLabel>
              {categoryFilter?.map((category) => (
                <FieldLabel
                  key={category.name}
                  htmlFor={category.name.toLowerCase()}
                  className="bg-card-secondary dark:has-data-checked:bg-accent-coral relative flex shrink-0 gap-1.75 rounded-full border-none px-3.5 py-2 font-normal"
                >
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>
                        <span className="group-has-data-checked/field-label:text-ink text-sm">
                          {category.name}
                        </span>
                        <span className="text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink flex items-center rounded-full bg-[#444444] px-1.75 pt-1 text-[11px]">
                          1
                        </span>
                      </FieldTitle>
                    </FieldContent>
                    <RadioGroupItem
                      value={String(category.id)}
                      id={category.name.toLowerCase()}
                      className="sr-only"
                    />
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </section>
          <section className="bg-card rounded-[24px] px-3.5 py-2.5">
            <Table>
              <TableHeader className="[&_tr]:hover:bg-transparent">
                <TableRow className="[&_th]:text-muted border-neutral-700 [&_th]:text-[13px] [&_th]:font-normal">
                  <TableHead className="w-27.5">Tanggal</TableHead>
                  <TableHead>Transaksi</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="[&_td]:py-3.75 [&_tr]:hover:bg-transparent">
                {dataTransactions?.map((t) => (
                  <TableRow className="border-neutral-700" key={t.id}>
                    <TableCell className="text-muted text-sm font-normal">
                      {new Intl.DateTimeFormat("id-ID", {
                        day: "numeric",
                        month: "short",
                      }).format(new Date(t.date))}
                    </TableCell>
                    <TableCell>
                      <p className="text-[15px] font-medium">{t.note}</p>
                      <p className="text-muted flex items-center gap-1.5 text-xs font-normal">
                        <span className="bg-accent-yellow h-2 w-2 rounded-full"></span>
                        {t.categoryName}
                      </p>
                    </TableCell>
                    <TableCell className="text-right text-[15px] font-medium">
                      Rp
                      {new Intl.NumberFormat("id-ID").format(Number(t.amount))}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default HistoryViews;
