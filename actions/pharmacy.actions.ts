import { ApiUrlList, BaseFetch, CacheKeys, getErrResult } from "@/lib";
import { CitySlugPharmacyPaginationType, PharmacyType } from "@/types";
import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";

export async function getPharmacyListByCitySlugAsync({
  slug,
  page,
  pageSize,
}: CitySlugPharmacyPaginationType) {
  "use cache";
  cacheTag(CacheKeys.Pharmacy.All);
  cacheTag(CacheKeys.Pharmacy.ByCitySlug({ slug, page, pageSize }));
  if (!slug) return undefined;

  const { entities, errors, success, statusCode, rowCount } =
    await BaseFetch<PharmacyType>({
      method: "GET",
      url: ApiUrlList.Pharmacy.ByCitySlug({ slug, page, pageSize }),
    });
  if (statusCode == 404) {
    return notFound();
  }

  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }
  return { entities: entities!, rowCount: rowCount! };
}

export async function getPharmacyListByDistrictSlugAsync({
  slug,
  page,
  pageSize,
  cityId,
}: CitySlugPharmacyPaginationType & { cityId: number }) {
  "use cache";
  cacheTag(CacheKeys.Pharmacy.All);
  cacheTag(CacheKeys.Pharmacy.ByDistrictSlug({ slug, page, pageSize, cityId }));
  if (!slug) return undefined;

  const { entities, errors, success, statusCode, rowCount } =
    await BaseFetch<PharmacyType>({
      method: "GET",
      url: ApiUrlList.Pharmacy.ByDistrictSlug({ slug, page, pageSize, cityId }),
    });
  if (statusCode == 404) {
    return notFound();
  }

  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }
  return { entities: entities!, rowCount: rowCount! };
}
