import {
  getDistrictDetailWithSlug,
  getPharmacyListByCitySlugAsync,
  getPharmacyListByDistrictSlugAsync,
} from "@/actions";
import { getCityDetailWithSlug } from "@/actions/city.actions";
import GoogleMapsModal from "@/components/items/google-maps-modal";
import { PharmacyContextProvider } from "@/contexts/pharmacy-item-context";

import PharmacyListSection from "@/sections/pharmacy-list-section";
import { notFound } from "next/navigation";
import { CustomMetaProps } from "../../nobetci-eczaneler/[...slug]/page";
import { Metadata } from "next";
import { EnvValues } from "@/lib";

export async function generateMetadata({
  params,
  searchParams,
}: CustomMetaProps): Promise<Metadata> {
  const { slug } = await params;

  const { page } = await searchParams;

  const city = await getCityDetailWithSlug(slug[0]);

  let district;
  if (slug.length == 2) {
    district = await getDistrictDetailWithSlug({
      cityId: city.id,
      slug: slug[1],
    });
  }

  if (page && isNaN(Number(page))) return notFound();
  const pageNumber = page ? (Number(page) ?? 1) : 1;

  const canonicalPathName = `${EnvValues.Site_Url}/eczaneler/${slug.join("/")}${page ? `?page=${pageNumber}` : ""}`;

  const mainTitle = `${city.cityName} ${district ? district.districtName : ""}`;

  return {
    metadataBase: new URL(EnvValues.Site_Url),

    title: `${mainTitle} Eczaneleri`,

    description: `${mainTitle} Eczaneleri. ${mainTitle} Telefon Numaraları ve Adresleri`,

    keywords: ["nöbetçi eczane", `${mainTitle}`, "eczane"],

    authors: [{ name: "Eczane Listesi" }],

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },

    alternates: {
      canonical: canonicalPathName,
    },

    openGraph: {
      title: `${mainTitle} Eczaneleri`,
      description: `${mainTitle} Eczaneleri. ${mainTitle} Eczane Telefon Numaraları ve Adresleri`,

      url: canonicalPathName,
      siteName: "Eczane Listesi",
      images: [
        {
          url: "/images/logo.png",
          width: 1200,
          height: 630,
          alt: "Eczane Listesi",
        },
      ],
      locale: "tr_TR",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: `${mainTitle} Eczaneleri`,
      description: `${mainTitle} Eczaneleri. ${mainTitle} Eczane Telefon Numaraları ve Adresleri`,
      images: ["/images/logo.png"],
    },
  };
}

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
