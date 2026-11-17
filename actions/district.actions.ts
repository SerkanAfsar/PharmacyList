import { BaseFetch, CacheKeys, getErrResult } from "@/lib";
import { ApiUrlList } from "@/lib/api-url-list";
import { DistrictType } from "@/types";
import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";

export async function getDistrictDetailWithSlug({
  cityId,
  slug,
}: {
  cityId: number;
  slug: string;
}) {
  "use cache";
  cacheTag(CacheKeys.District.Detail({ slug }));
  if (!slug) return undefined;

  const params = new URLSearchParams({
    CityId: cityId.toString(),
  });

  const { entity, errors, success, statusCode } = await BaseFetch<DistrictType>(
    {
      method: "GET",
      url: `${ApiUrlList.Districts.DistrictDetail({ slug })}?${params.toString()}`,
    },
  );
  if (statusCode == 404) {
    return notFound();
  }

  if (!success && errors) {
    const err = getErrResult(errors);
    throw new Error(err);
  }
  return entity!;
}
