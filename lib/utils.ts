import { CustomComboboxItemProps, EnvDataType, ErrorResult } from "@/types";
import clsx, { ClassValue } from "clsx";
import slug from "slug";
import { twMerge } from "tailwind-merge";

export const EnvValues: EnvDataType = {
  BaseApiUrl: process.env.BASEAPIURL!,
  SiteName: process.env.SITE_NAME!,
  SECRET_KEY: process.env.SECRET_KEY!,
  PaginationCount: Number(process.env.NEXT_PUBLIC_PAGINATION!),
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getErrResult = (error: ErrorResult): string => {
  if (!error) {
    return "Error Null Geldi";
  }

  if ("error" in error) {
    return error["error"];
  } else {
    const elem = Object.keys(error)[0];
    return error[elem];
  }
};

export function getArrayData<T extends object>(
  data: T[] | null,
  idKey: keyof T,
  valueKey: keyof T,
): CustomComboboxItemProps[] {
  return (
    data?.map((item) => ({
      id: item[idKey] as number,
      value: `${item[valueKey] as string}`,
    })) ?? []
  );
}

export const formatLocaleDate = (date: Date): string => {
  return Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};
