import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { RadioGroup } from "@base-ui/react/radio-group";

const DashboardPage = () => {
  const categories = [
    {
      label: "Makan",
      value: "makan",
      dotClass: "bg-accent-coral",
      activeClass:
        "has-data-checked:bg-accent-coral dark:has-data-checked:bg-accent-coral",
    },
    {
      label: "Transport",
      value: "transport",
      dotClass: "bg-accent-yellow",
      activeClass: "dark:has-data-checked:bg-accent-yellow",
    },
    {
      label: "Belanja",
      value: "belanja",
      dotClass: "bg-accent-green",
      activeClass: "dark:has-data-checked:bg-accent-green",
    },
    {
      label: "Tagihan",
      value: "tagihan",
      dotClass: "bg-accent-lilac",
      activeClass: "dark:has-data-checked:bg-accent-lilac",
    },
    {
      label: "Hiburan",
      value: "hiburan",
      dotClass: "bg-accent-pink",
      activeClass: "dark:has-data-checked:bg-accent-pink",
    },
    {
      label: "Lainnya",
      value: "lainnya",
      dotClass: "bg-accent-grey",
      activeClass: "dark:has-data-checked:bg-accent-grey",
    },
  ];

  return (
    <Card className="bg-shell w-250 rounded-none border-0 px-4.5 pt-5.5 pb-25 md:rounded-[36px] md:px-9.5 md:py-8.5">
      <CardHeader className="m-0 flex items-center justify-between p-0">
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
      </CardHeader>
      <CardContent className="px-0">
        <div className="mb-6.5">
          <p className="text-muted text-base leading-[17.6px]">Halo, Pwt</p>
          <h1 className="mt-1 text-[32px] leading-[35.2px] font-medium tracking-[-0.8px] md:text-[40px] md:leading-none">
            Catat pengeluaranmu hari ini
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Card className="bg-accent-green relative gap-1 rounded-[24px] p-5 md:px-7 md:py-6.5">
              <CardHeader className="p-0">
                <p className="text-xs text-[#2f4a36]">
                  Pengeluaran November 2026
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-ink mb-3.5 text-[38px] font-semibold tracking-[-1.44px] md:text-[48px]">
                  Rp1.035.000
                </p>
                <div className="bg-ink/16 h-2.5 max-w-75 rounded-full">
                  <div className="bg-ink h-2.5 w-35/100 rounded-full"></div>
                </div>
                <div className="mt-2 flex w-full max-w-75 justify-between">
                  <p className="text-xs text-[#2f4a36]">35% dari anggaran</p>
                  <p className="text-xs text-[#2f4a36]">Sisa Rp1.965.000</p>
                </div>
              </CardContent>
              <img
                src="decor.svg"
                alt="decoration-icon"
                className="absolute top-3 right-3 z-30 w-25 rounded-none transition-all hover:scale-105 hover:rotate-6 lg:top-5 lg:right-7 lg:w-38"
              />
            </Card>
            <div className="grid grid-cols-2 gap-2.5">
              <Card className="flex flex-col gap-1 rounded-[18px] px-3.5 pt-3.75 pb-3">
                <CardHeader className="p-0">
                  <p className="text-muted text-xs">Hari ini</p>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-xl font-medium">Rp0</p>
                </CardContent>
              </Card>
              <Card className="flex flex-col gap-1 rounded-[18px] px-3.5 pt-3.75 pb-3">
                <CardHeader className="p-0">
                  <p className="text-muted text-xs">Rata rata per hari</p>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-xl font-medium">Rp41.400</p>
                </CardContent>
              </Card>
            </div>
            <Card className="flex flex-col gap-3.5 rounded-[24px] px-3.5">
              <CardHeader className="p-0">
                <p className="text-base font-medium">Kategori terbesar</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 p-0">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-accent-lilac h-2.5 w-2.5 rounded-full"></div>
                      <p className="text-sm">Tagihan</p>
                    </div>
                    <p className="text-sm">Rp420.000</p>
                  </div>
                  <div className="bg-card-secondary h-2 w-full rounded-full">
                    <div className="bg-accent-lilac h-2 w-full rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-accent-green h-2.5 w-2.5 rounded-full"></div>
                      <p className="text-sm">Belanja</p>
                    </div>
                    <p className="text-sm">Rp314.000</p>
                  </div>
                  <div className="bg-card-secondary h-2 w-full rounded-full">
                    <div className="bg-accent-green h-2 w-3/4 rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="bg-accent-coral h-2.5 w-2.5 rounded-full"></div>
                    <p className="text-sm">Makan</p>
                  </div>
                  <div className="bg-card-secondary h-2 w-full rounded-full">
                    <div className="bg-accent-coral h-2 w-44/100 rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="bg-accent-yellow h-2.5 w-2.5 rounded-full"></div>
                    <p className="text-sm">Transport</p>
                  </div>
                  <div className="bg-card-secondary h-2 w-full rounded-full">
                    <div className="bg-accent-yellow h-2 w-1/5 rounded-full"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="flex flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
            <CardHeader className="p-0">
              <p className="text-base font-medium">Tambah Transaksi</p>
            </CardHeader>
            <CardContent className="p-0">
              <form action="" className="flex flex-col gap-3.5">
                <Field className="flex flex-col gap-1.5">
                  <FieldLabel
                    className="text-muted text-sm font-normal"
                    htmlFor="amount"
                  >
                    Jumlah
                  </FieldLabel>
                  <InputGroup className="h-15.5 rounded-[16px] border-transparent px-2.5">
                    <InputGroupInput
                      placeholder="0"
                      className="[appearance:textfield] text-[26px] font-medium [&::-webkit-inner-spin-button]:appearance-none"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={500}
                      id="amount"
                    />
                    <InputGroupAddon className="text-muted text-lg">
                      Rp
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
                <Field className="flex flex-col gap-1.5">
                  <FieldLabel className="text-muted text-sm font-normal">
                    Kategori
                  </FieldLabel>
                  <RadioGroup className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <FieldLabel
                        key={category.value}
                        htmlFor={category.value}
                        className={`bg-card-secondary has-data-checked:text-ink gap-2 border-none ${category.activeClass}`}
                      >
                        <Field
                          orientation="horizontal"
                          className="w-fit px-3.5 py-2"
                        >
                          <div
                            className={`group-has-data-checked/field-label:bg-ink h-2.5 w-2.5 self-center rounded-full ${category.dotClass}`}
                          ></div>
                          <FieldContent>
                            <FieldTitle className="text-sm font-medium">
                              {category.label}
                            </FieldTitle>
                          </FieldContent>
                          <RadioGroupItem
                            value={category.value}
                            id={category.value}
                            className="sr-only"
                          />
                        </Field>
                      </FieldLabel>
                    ))}
                  </RadioGroup>
                </Field>
                <Field className="flex flex-col gap-1.5">
                  <FieldLabel className="text-muted text-sm font-normal">
                    Tanggal
                  </FieldLabel>
                  <Input
                    placeholder="0"
                    className="h-12.5 rounded-[16px] border-transparent px-3.5 text-base font-normal [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                    type="datetime-local"
                  />
                </Field>
                <Field className="flex flex-col gap-1.5">
                  <FieldLabel
                    className="text-muted text-sm font-normal"
                    htmlFor="notes"
                  >
                    Catatan (opsional)
                  </FieldLabel>
                  <Input
                    id="notes"
                    placeholder="Misal: Makan siang"
                    className="h-12.5 rounded-[16px] border-transparent px-3.5 text-base font-normal"
                  />
                </Field>
                <Button
                  type="submit"
                  className="bg-accent-green text-ink mt-5 h-14.5 justify-between rounded-full pr-2 pl-6 text-base font-medium"
                >
                  Simpan transaksi
                  <span className="bg-ink text-accent-green flex h-11 w-11 items-center justify-center rounded-full stroke-3">
                    <img src="Arrow.svg" alt="arrow-icon" />
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardPage;
