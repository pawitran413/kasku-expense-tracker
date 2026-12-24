import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatThousands = (
  val: string | number | null | undefined,
): string => {
  if (!val) return "";

  const cleanDigits = String(val).split(".")[0].replace(/\D/g, "");
  if (!cleanDigits) return "";
  return new Intl.NumberFormat("id-ID").format(Number(cleanDigits));
};

export const unformatThousands = (val: string): string => {
  return val.replace(/\D/g, "");
};
