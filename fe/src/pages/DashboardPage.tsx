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
      activeClass:
        "dark:has-data-checked:bg-accent-yellow",
    },
    {
      label: "Belanja",
      value: "belanja",
      dotClass: "bg-accent-green",
      activeClass:
        "dark:has-data-checked:bg-accent-green",
    },
    {
      label: "Tagihan",
      value: "tagihan",
      dotClass: "bg-accent-lilac",
      activeClass:
        "dark:has-data-checked:bg-accent-lilac",
    },
    {
      label: "Hiburan",
      value: "hiburan",
      dotClass: "bg-accent-pink",
      activeClass:
        "dark:has-data-checked:bg-accent-pink",
    },
    {
      label: "Lainnya",
      value: "lainnya",
      dotClass: "bg-accent-grey",
      activeClass:
        "dark:has-data-checked:bg-accent-grey",
    },
  ];

  return (
    <Card className="w-250 px-4.5 py-5.5 md:px-9.5 md:py-8.5 rounded-none md:rounded-[36px] border-0 bg-shell">
      <CardHeader className="flex items-center justify-between m-0 p-0">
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
      </CardHeader>
      <CardContent className="px-0">
        <div className="mb-6.5">
          <p className="text-muted text-base leading-[17.6px]">Halo, Pwt</p>
          <h1 className="text-4xl mt-1 md:text-[40px] tracking-[-0.8px] font-medium">
            Catat pengeluaranmu hari ini
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-5">
            <Card className="rounded-[24px] bg-accent-green px-7 py-6.5 gap-1">
              <CardHeader className="p-0">
                <p className="text-[#2f4a36] text-xs">
                  Pengeluaran November 2026
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-ink font-semibold text-[48px] pb-3.5 tracking-[-1.44px]">
                  Rp1.035.000
                </p>
                <div className="bg-ink/16 h-2.5 max-w-75 rounded-full my-1">
                  <div className="bg-ink h-2.5 w-35/100 rounded-full"></div>
                </div>
                <div className="flex w-3/5 pt-1">
                  <p className="text-[#2f4a36] text-xs">35% dari anggaran</p>
                  <p className="text-[#2f4a36] text-xs">Sisa Rp1.965.000</p>
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-2 gap-2.5">
              <Card className="flex flex-col px-3.5 pt-3.75 pb-3 rounded-[18px] gap-1">
                <CardHeader className="p-0">
                  <p className="text-muted text-xs">Hari ini</p>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-xl font-medium">Rp0</p>
                </CardContent>
              </Card>
              <Card className="flex flex-col px-3.5 pt-3.75 pb-3 rounded-[18px] gap-1">
                <CardHeader className="p-0">
                  <p className="text-muted text-xs">Rata rata per hari</p>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-xl font-medium">Rp41.400</p>
                </CardContent>
              </Card>
            </div>
            <Card className="flex flex-col gap-3.5 px-3.5 rounded-[24px]">
              <CardHeader className="p-0">
                <p className="text-base font-medium">Kategori terbesar</p>
              </CardHeader>
              <CardContent className="flex flex-col p-0 gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="flex gap-2 items-center">
                      <div className="w-2.5 h-2.5 bg-accent-lilac rounded-full"></div>
                      <p className="text-sm">Tagihan</p>
                    </div>
                    <p className="text-sm">Rp420.000</p>
                  </div>
                  <div className="bg-card-secondary w-full h-2 rounded-full">
                    <div className="bg-accent-lilac w-full h-2 rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <div className="flex gap-2 items-center">
                      <div className="w-2.5 h-2.5 bg-accent-green rounded-full"></div>
                      <p className="text-sm">Belanja</p>
                    </div>
                    <p className="text-sm">Rp314.000</p>
                  </div>
                  <div className="bg-card-secondary w-full h-2 rounded-full">
                    <div className="bg-accent-green w-3/4 h-2 rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex gap-2 items-center">
                    <div className="w-2.5 h-2.5 bg-accent-coral rounded-full"></div>
                    <p className="text-sm">Makan</p>
                  </div>
                  <div className="bg-card-secondary w-full h-2 rounded-full">
                    <div className="bg-accent-coral w-44/100 h-2 rounded-full"></div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex gap-2 items-center">
                    <div className="w-2.5 h-2.5 bg-accent-yellow rounded-full"></div>
                    <p className="text-sm">Transport</p>
                  </div>
                  <div className="bg-card-secondary w-full h-2 rounded-full">
                    <div className="bg-accent-yellow w-1/5 h-2 rounded-full"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="rounded-[24px] p-5.5 flex flex-col gap-2.5">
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
                  <InputGroup className="px-2.5 h-15.5 border-transparent rounded-[16px]">
                    <InputGroupInput
                      placeholder="0"
                      className="text-[26px] font-medium [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={500}
                      id="amount"
                    />
                    <InputGroupAddon className="text-lg text-muted">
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
                        className={`border-none bg-card-secondary gap-2 has-data-checked:text-ink ${category.activeClass}`}
                      >
                        <Field
                          orientation="horizontal"
                          className="w-fit px-3.5 py-2"
                        >
                          <div
                            className={`h-2.5 w-2.5 rounded-full self-center group-has-data-checked/field-label:bg-ink ${category.dotClass}`}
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
                    className="px-3.5 h-12.5 text-base font-normal border-transparent rounded-[16px] [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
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
                    className="px-3.5 h-12.5 text-base font-normal border-transparent rounded-[16px]"
                  />
                </Field>
                <Button
                  type="submit"
                  className="h-14.5 rounded-full bg-accent-green text-ink mt-5 pl-6 pr-2 font-medium text-base justify-between"
                >
                  Simpan transaksi
                  <span className="flex justify-center items-center h-11 w-11 rounded-full bg-ink text-accent-green stroke-3">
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
