import { BaseFetch, CacheKeys, getErrResult } from "@/lib";
import { ApiUrlList } from "@/lib/api-url-list";
import { CityType, DistrictType } from "@/types";
import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";

export async function getCityList() {
  "use cache";
  cacheTag(CacheKeys.City.All);

  const searchParams = new URLSearchParams({
    PageSize: "100",
    SortBy: "id",
  });

  const { entities, success, errors } = await BaseFetch<CityType>({
    method: "GET",
    url: `${ApiUrlList.City.All}?${searchParams.toString()}`,
  });
  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }

  return entities;
}

export async function getCityDistricts({ cityId }: { cityId: number }) {
  "use cache";
  cacheTag(CacheKeys.City.CityDistricts({ cityId }));

  const searchParams = new URLSearchParams({
    PageSize: "100",
    SortBy: "id",
  });

  const { entities, success, errors } = await BaseFetch<DistrictType>({
    method: "GET",
    url: `${ApiUrlList.City.CityDistricts({ id: cityId })}?${searchParams.toString()}`,
  });
  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }

  return entities;
}

export async function getCityDetailWithSlug(slug: string) {
  "use cache";
  cacheTag(CacheKeys.City.All);
  cacheTag(CacheKeys.City.CityDetail({ slug }));

  const { entity, errors, success, statusCode } = await BaseFetch<CityType>({
    method: "GET",
    url: `${ApiUrlList.City.CityDetail({ slug })}`,
  });
  if (statusCode == 404) {
    return notFound();
  }

  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }
  return entity!;
}
