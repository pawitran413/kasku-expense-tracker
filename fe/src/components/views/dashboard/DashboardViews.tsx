import AppShell from "@/components/layouts/AppShell";
import Navbar from "@/components/layouts/Navbar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import FormAddTransaction from "./FormAddTransaction/FormAddTransaction";
import useDashboard from "./useDashboard";
import { Link } from "react-router";

const DashboardViews = () => {
  const {
    average,
    budgetPercentage,
    dataProfile,
    dataSummaryDashboard,
    hasBudget,
    remainingBudget,
    todaySpent,
    totalThisMonthDashboard,
  } = useDashboard();

  return (
    <AppShell>
      <Navbar />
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
            {dataProfile?.name.slice(0, 1).toLocaleUpperCase() ?? ""}
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="mb-6.5">
            <p className="text-muted text-base leading-[17.6px]">{`Halo, ${dataProfile?.name ?? ""}`}</p>
            <h1 className="mt-1 text-[32px] leading-[35.2px] font-medium tracking-[-0.8px] md:text-[40px] md:leading-none">
              Catat pengeluaranmu hari ini
            </h1>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <Card className="bg-accent-green relative gap-1 rounded-[24px] p-5 md:px-7 md:py-6.5">
                <CardHeader className="p-0">
                  <p className="text-xs text-[#2f4a36]">
                    Pengeluaran{" "}
                    {new Intl.DateTimeFormat("id-ID", {
                      month: "long",
                      year: "numeric",
                    }).format(new Date(Date.now()))}
                  </p>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-ink mb-3.5 text-[38px] font-semibold tracking-[-1.44px] md:text-[48px]">
                    Rp
                    {new Intl.NumberFormat("id-ID").format(
                      totalThisMonthDashboard,
                    )}
                  </p>
                  {hasBudget ? (
                    <>
                      <div className="bg-ink/16 h-2.5 max-w-75 overflow-hidden rounded-full">
                        <div
                          style={{
                            width: `${Math.min(budgetPercentage, 100)}%`,
                          }}
                          className="bg-ink h-2.5 rounded-full transition-all"
                        />
                      </div>
                      <div className="mt-2 flex w-full max-w-75 justify-between">
                        <p className="text-xs text-[#2f4a36]">{`${budgetPercentage}% dari anggaran`}</p>
                        <p className="text-xs text-[#2f4a36]">
                          {remainingBudget >= 0
                            ? `Sisa Rp${new Intl.NumberFormat("id-ID").format(remainingBudget)}`
                            : `Melebihi Rp${new Intl.NumberFormat("id-ID").format(Math.abs(remainingBudget))}`}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="bg-ink/8 mt-2 flex max-w-75 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5">
                      <p className="text-xs text-[#2f4a36]">
                        Anggaran bulanan belum diatur
                      </p>
                      <Link
                        to="/settings"
                        className="text-ink shrink-0 text-xs font-semibold underline underline-offset-2 hover:opacity-80"
                      >
                        Atur sekarang
                      </Link>
                    </div>
                  )}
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
                    <p className="text-xl font-medium">{`Rp${new Intl.NumberFormat("id-ID").format(Number(todaySpent))}`}</p>
                  </CardContent>
                </Card>
                <Card className="flex flex-col gap-1 rounded-[18px] px-3.5 pt-3.75 pb-3">
                  <CardHeader className="p-0">
                    <p className="text-muted text-xs">Rata rata per hari</p>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-xl font-medium">
                      Rp{new Intl.NumberFormat("id-ID").format(average)}
                    </p>
                  </CardContent>
                </Card>
              </div>
              <Card className="flex flex-col gap-3.5 rounded-[24px] px-3.5">
                <CardHeader className="p-0">
                  <p className="text-base font-medium">Kategori terbesar</p>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 p-0">
                  {dataSummaryDashboard.length === 0 ? (
                    <p className="text-muted text-center">
                      Belum ada transaksi bulan ini
                    </p>
                  ) : (
                    dataSummaryDashboard?.map((category) => {
                      const width = Math.round(
                        (Number(category.total) /
                          Number(dataSummaryDashboard[0].total)) *
                          100,
                      );

                      return (
                        <div
                          className="flex flex-col gap-1.5"
                          key={category.categoryId}
                        >
                          <div className="flex justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className={`${category.categoryColor} h-2.5 w-2.5 rounded-full`}
                              ></div>
                              <p className="text-sm">{category.categoryName}</p>
                            </div>
                            <p className="text-sm">
                              Rp
                              {new Intl.NumberFormat("id-ID").format(
                                Number(category.total),
                              )}
                            </p>
                          </div>
                          <div
                            className={`bg-card-secondary h-2 w-full rounded-full`}
                          >
                            <div
                              style={{ width: `${width}%` }}
                              className={`${category.categoryColor} h-2 rounded-full`}
                            ></div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </CardContent>
              </Card>
            </div>
            <FormAddTransaction />
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
};

export default DashboardViews;
