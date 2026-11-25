import { CitySlugPharmacyPaginationType } from "@/types";

export const CacheKeys = {
  City: {
    All: "CityAll",
    CityDistricts: ({ cityId }: { cityId: number }) =>
      `CityDistricts:${cityId}`,
    CityDetail: ({ slug }: { slug: string }) => `CityDetail:${slug}`,
  },
  District: {
    Detail: ({ slug }: { slug: string }) => `Districts:${slug}`,
  },
  Pharmacy: {
    All: "PharmacyAll",
    ByCitySlug: ({ slug, page, pageSize }: CitySlugPharmacyPaginationType) =>
      `PharmacyAll:${slug}:${page}:${pageSize}`,
    ByDistrictSlug: ({
      slug,
      page,
      pageSize,
      cityId,
    }: CitySlugPharmacyPaginationType & { cityId: number }) =>
      `PharmacyAll:${slug}:${cityId}:${page}:${pageSize}:`,
  },
  DutyPharmacy: ({ citySlug }: { citySlug: string }) =>
    `DutyPharmacies:${citySlug}`,
} as const;
