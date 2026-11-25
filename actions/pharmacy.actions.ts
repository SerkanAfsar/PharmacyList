import { ApiUrlList, BaseFetch, CacheKeys, getErrResult, slugUrl } from "@/lib";
import {
  CitySlugPharmacyPaginationType,
  DayType,
  DutyPharmacyCityItemType,
  PharmacyType,
} from "@/types";
import { cacheLife, cacheTag } from "next/cache";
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

  return { data: entities!, rowCount: rowCount! };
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
  return { data: entities!, rowCount: rowCount! };
}

export async function getDutyPharmacyListByCitySlug({
  citySlug,
  districtSlug,
  dayType = DayType.TODAY,
}: {
  citySlug: string;
  districtSlug?: string;
  dayType?: DayType;
}) {
  "use cache";
  cacheTag(`DutyPharmacyList:${citySlug}:${districtSlug}:${dayType}`);
  cacheLife({
    stale: 60, // 1 dakika (tarayıcı cache)
    revalidate: 600, // 10 dakika (sunucu cache yenileme)
    expire: 660, // 11 dakika (zorunlu yenileme)
  });
  if (!citySlug) return notFound();

  const { entity, errors, success, statusCode } =
    await BaseFetch<DutyPharmacyCityItemType>({
      method: "GET",
      url: ApiUrlList.DutyPharmacies.ByCitySlug({
        citySlug,
      }),
    });

  if (statusCode == 404 || !entity) {
    return notFound();
  }

  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }
  if (districtSlug) {
    const districtPharmacyItems = entity[dayType].items.find(
      (a) => slugUrl(a.districtName) == districtSlug,
    );

    return {
      data: {
        ...entity,
        [dayType]: {
          date: entity[dayType].date,
          items: [districtPharmacyItems],
        },
      },
    };
  }

  return { data: entity };
}
