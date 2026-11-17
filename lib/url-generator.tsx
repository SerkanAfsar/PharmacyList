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
}: {
  slug: string;
  type?: "normal" | "duty";
}) {
  if (!slug) return;
  return type == "normal" ? `/eczaneler/${slug}` : `/nobetci-eczaneler/${slug}`;
}

export function DistrictUrlGenerator({
  citySlug,
  districtSlug,
}: {
  citySlug: string;
  districtSlug: string;
}) {
  if (!citySlug || !districtSlug) return;
  return `/eczaneler/${citySlug}/${districtSlug}`;
}
