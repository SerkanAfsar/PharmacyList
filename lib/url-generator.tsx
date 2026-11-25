import { DayType } from "@/types";
import slug from "slug";

export const slugUrl = (value: string) => {
  if (value) {
    return slug(value, { locale: "tr", trim: true, lower: true });
  }
  return "";
};

export function CityUrlGenerator({
  slug,
  type = "normal",
  dayDate = DayType.TODAY,
}: {
  slug: string;
  type?: "normal" | "duty";
  dayDate?: DayType;
}) {
  if (!slug) return;

  if (type == "normal") {
    return `/eczaneler/${slug}`;
  }
  const date = ConverDayDate(dayDate);
  return `/nobetci-eczaneler/${slug}/${slugUrl(date)}`;
}

export function DistrictUrlGenerator({
  citySlug,
  districtSlug,
  type,
  datDate = DayType.TODAY,
}: {
  citySlug: string;
  districtSlug: string;
  type?: "normal" | "duty";
  datDate?: DayType;
}) {
  if (!citySlug || !districtSlug) return;

  if (type == "normal") {
    return `/eczaneler/${citySlug}/${districtSlug}`;
  }
  const date = ConverDayDate(datDate);
  return `/nobetci-eczaneler/${citySlug}/${districtSlug}/${slugUrl(date)}`;
}

export function ConverDayDate(date: DayType) {
  switch (date) {
    case DayType.TODAY:
    default:
      return "bugün";
    case DayType.TOMORROW:
      return "yarın";
    case DayType.YESTERDAY:
      return "dün";
  }
}
