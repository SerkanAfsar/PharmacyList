import { CitySlugPharmacyPaginationType } from "@/types";

export const ApiUrlList = {
  City: {
    All: "/cities",
    CityDistricts: ({ id }: { id: number }) => `/cities/${id}/districts`,
    CityDetail: ({ slug }: { slug: string }) => `/cities/${slug}`,
  },
  Districts: {
    DistrictDetail: ({ slug }: { slug: string }) => `/district/${slug}`,
  },
  Pharmacy: {
    ByCitySlug: ({ slug, page, pageSize }: CitySlugPharmacyPaginationType) =>
      `/city/${slug}/pharmacies?page=${page}&pageSize=${pageSize}`,
    ByDistrictSlug: ({
      slug,
      page,
      pageSize,
      cityId,
    }: CitySlugPharmacyPaginationType & { cityId: number }) =>
      `/districts/${slug}/pharmacies?page=${page}&pageSize=${pageSize}&cityId=${cityId}`,
  },
  DutyPharmacies: {
    ByCitySlug: ({ citySlug }: { citySlug: string }) =>
      `/city/${citySlug}/duty-pharmacies`,
  },
} as const;
