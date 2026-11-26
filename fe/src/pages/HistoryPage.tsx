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

const HistoryPage = () => {
  const categoryFilter = [
    { name: "Semua", count: "11" },
    { name: "Makan", count: "4" },
    { name: "Transport", count: "3" },
    { name: "Belanja", count: "2" },
    { name: "Tagihan", count: "1" },
    { name: "Hiburan", count: "1" },
  ];
  const transactions = [
    {
      date: "10 Nov",
      name: "Bensin",
      category: "Transport",
      amount: "Rp20.000",
    },
    {
      date: "10 Nov",
      name: "Bensin",
      category: "Transport",
      amount: "Rp20.000",
    },
    {
      date: "10 Nov",
      name: "Bensin",
      category: "Transport",
      amount: "Rp20.000",
    },
    {
      date: "10 Nov",
      name: "Bensin",
      category: "Transport",
      amount: "Rp20.000",
    },
  ];

  return (
    <Card className="w-full max-w-250 px-4.5 py-5.5 md:px-9.5 md:py-8.5 rounded-none md:rounded-[36px] border-0 bg-shell gap-6.5">
      <CardHeader className="flex flex-col gap-6.5 px-0">
        <div className="w-full flex items-center justify-between m-0 p-0">
          <div className="flex items-center gap-3">
            <div className="rounded-full w-6 h-6 bg-accent-green flex items-center justify-center">
              <div className="rounded-full w-5 h-5 bg-shell flex justify-center items-center">
                <div className="rounded-full w-2 h-2 bg-accent-green"></div>
              </div>
            </div>
            <span className="text-muted">KasKu</span>
          </div>
          <div className="bg-accent-yellow w-8.5 h-8.5 rounded-full flex items-center justify-center text-ink">
            A
          </div>
        </div>
        <div>
          <p className="text-muted text-base leading-[17.6px]">Riwayat</p>
          <h1 className="text-4xl mt-1 md:text-[40px] tracking-[-0.8px] font-medium">
            Daftar transaksi
          </h1>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4.5 px-0">
        <section className="flex flex-col lg:flex-row w-full gap-6 items-center">
          <div className="flex w-full gap-2">
            <Button className="flex justify-center items-center h-11 w-11 shrink-0 bg-card rounded-full hover:bg-card/70 cursor-pointer">
              <img src="sign.svg" alt="after" className="rotate-180 mr-1" />
            </Button>
            <div className="flex items-center px-4.5 h-11 w-full bg-card rounded-full">
              November 2026 (bulan ini)
            </div>
            <Button className="flex justify-center items-center h-11 w-11 shrink-0 bg-card rounded-full hover:bg-card/70 cursor-pointer">
              <img src="sign.svg" alt="after" />
            </Button>
          </div>
          <div className="flex w-full gap-2.5">
            <div className="flex flex-col w-full bg-accent-coral rounded-[18px] py-3 px-3.5">
              <p className="text-[#5a3425] font-normal text-[13px]">
                Total bulan ini
              </p>
              <p className="text-ink font-medium text-lg">Rp1.035.000</p>
            </div>
            <div className="flex flex-col w-full bg-card rounded-[18px] py-3 px-3.5">
              <p className="text-muted font-normal text-[13px]">
                Jumlah transaksi
              </p>
              <p className="font-medium text-lg">11</p>
            </div>
          </div>
        </section>
        <section>
          <RadioGroup
            defaultValue={categoryFilter[0].name}
            className="flex gap-2 overflow-x-auto scrollbar-none"
          >
            {categoryFilter.map((category) => (
              <FieldLabel
                key={category.name}
                htmlFor={category.name}
                className="relative bg-card-secondary py-2 px-3.5 rounded-full font-normal flex gap-1.75 shrink-0 border-none dark:has-data-checked:bg-accent-coral"
              >
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>
                      <span className="text-sm group-has-data-checked/field-label:text-ink">
                        {category.name}
                      </span>
                      <span className="flex items-center pt-1 text-[11px] px-1.75 bg-[#444444] rounded-full text-muted group-has-data-checked/field-label:bg-ink/14 group-has-data-checked/field-label:text-ink">
                        {category.count}
                      </span>
                    </FieldTitle>
                  </FieldContent>
                  <RadioGroupItem
                    value={category.name}
                    id={category.name}
                    className="sr-only"
                  />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </section>
        <section className="bg-card px-3.5 py-2.5 rounded-[24px]">
          <Table>
            <TableHeader className="[&_tr]:hover:bg-transparent">
              <TableRow className="border-neutral-700 [&_th]:text-[13px] [&_th]:text-muted [&_th]:font-normal">
                <TableHead className="w-27.5">Tanggal</TableHead>
                <TableHead>Transaksi</TableHead>
                <TableHead className="text-right">Jumlah</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="[&_tr]:hover:bg-transparent [&_td]:py-3.75">
              {transactions.map((t) => (
                <TableRow className="border-neutral-700">
                  <TableCell className="text-sm text-muted font-normal">
                    {t.date}
                  </TableCell>
                  <TableCell>
                    <p className="text-[15px] font-medium">{t.name}</p>
                    <p className="flex  items-center gap-1.5 text-xs text-muted font-normal">
                      <div className="h-2 w-2 bg-accent-yellow rounded-full"></div>
                      {t.category}
                    </p>
                  </TableCell>
                  <TableCell className="text-[15px] font-medium text-right">
                    {t.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      </CardContent>
    </Card>
  );
};

export default HistoryPage;
