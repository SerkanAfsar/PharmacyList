import {
  getPharmacyListByCitySlugAsync,
  getPharmacyListByDistrictSlugAsync,
} from "@/actions";
import { getCityDetailWithSlug } from "@/actions/city.actions";
import GoogleMapsModal from "@/components/items/google-maps-modal";
import { PharmacyContextProvider } from "@/contexts/pharmacy-item-context";

import PharmacyListSection from "@/sections/pharmacy-list-section";
import { notFound } from "next/navigation";

export default async function Page({
  params,
  searchParams,
}: PageProps<"/eczaneler/[...slug]">) {
  const { slug } = await params;
  const { page } = await searchParams;

  const city = await getCityDetailWithSlug(slug[0]);

  if (page && isNaN(Number(page))) return notFound();
  const pageNumber = page ? (Number(page) ?? 1) : 1;

  let func = getPharmacyListByCitySlugAsync({
    slug: city.slug,
    page: pageNumber,
    pageSize: 8,
  });

  if (slug.length == 2) {
    func = getPharmacyListByDistrictSlugAsync({
      cityId: city.id,
      page: pageNumber,
      pageSize: 8,
      slug: slug[1],
    });
  }

  return (
    <PharmacyContextProvider>
      <PharmacyListSection func={func} />
      <GoogleMapsModal />
    </PharmacyContextProvider>
  );
}
