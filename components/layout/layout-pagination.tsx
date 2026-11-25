import {
  getPharmacyListByCitySlugAsync,
  getPharmacyListByDistrictSlugAsync,
} from "@/actions";
import { Suspense } from "react";
import Pagination from "../base/pagination";

export default async function LayoutPagination({
  type,
  slug,
  cityId,
}: {
  type: "City" | "District";
  slug: string;
  cityId: number;
}) {
  const func =
    type == "City"
      ? getPharmacyListByCitySlugAsync({ slug, page: 1, pageSize: 8 })
      : getPharmacyListByDistrictSlugAsync({
          cityId,
          page: 1,
          pageSize: 8,
          slug,
        });

  const result = await func;
  if (!result) return null;

  return (
    <Suspense fallback={null}>
      <Pagination rowCount={result.rowCount} />
    </Suspense>
  );
}
