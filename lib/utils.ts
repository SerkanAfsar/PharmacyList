import {
  DayDistrictPharmacyListType,
  DayType,
  DutyPharmacyCityItemType,
  DutyPharmacyType,
  EnvDataType,
  ErrorResult,
  PharmacyType,
} from "@/types";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "cn";

export const EnvValues: EnvDataType = {
  BaseApiUrl: process.env.BASEAPIURL!,
  SiteName: process.env.SITE_NAME!,
  SECRET_KEY: process.env.SECRET_KEY!,
  PaginationCount: Number(process.env.NEXT_PUBLIC_PAGINATION!),
  GoogleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY!,
  Site_Url: process.env.NEXT_PUBLIC_SITE_URL!,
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

export const formatLocaleDate = (date: Date): string => {
  return Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};

export function IsDutyPharmacyItemGuard(
  item: PharmacyType[] | DutyPharmacyCityItemType,
): item is DutyPharmacyCityItemType {
  return item != null && typeof item === "object" && "today" in item;
}

export function getDutyPharmacyListByData(
  data: DayDistrictPharmacyListType,
): DutyPharmacyType[] {
  return data.items
    .reduce<DutyPharmacyType[]>((acc, next) => {
      if (next?.pharmacies) {
        return [...acc, ...next.pharmacies];
      }
      return acc;
    }, [])
    .sort((a, b) => a.pharmacyName.localeCompare(b.pharmacyName, "tr"));
}

export function getDutyPharmacyDistrictListByData(
  data: DayDistrictPharmacyListType,
): string[] {
  const result = data.items
    .reduce<string[]>((acc, next) => {
      if (next?.districtName) {
        return [...acc, next.districtName];
      }
      return acc;
    }, [])
    .sort((a, b) => a.localeCompare(b, "tr"));
  return [...new Set(result)];
}

export const dayDataFromSlug = (daySlug: string) => {
  switch (daySlug) {
    case "bugun":
    default: {
      return DayType.TODAY;
    }
    case "dun": {
      return DayType.YESTERDAY;
    }
    case "yarin": {
      return DayType.TOMORROW;
    }
  }
};
