import { getCityList } from "@/actions";

import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import CustomBreadCrumb from "@/components/ui/custom-breadcrumb";
import CityList from "@/sections/city-list-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eczanerehberi.org"),

  title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Rehberi",

  description: "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi",

  keywords: ["eczane", "nöbetçi eczane", "eczaneler", "nöbetçi eczaneler"],

  authors: [{ name: "Eczane Rehberi" }],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Rehberi",
    description: "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi",
    url: "/",
    siteName: "Eczane Rehberi",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Eczane Rehberi",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    description: "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi",
    images: ["/images/logo.png"],
  },
};

export default function Page() {
  return (
    <>
      <CustomBreadCrumb title="Nöbetçi Eczaneler" />
      <AsyncSection
        component={<CityList func={getCityList} type="duty" />}
        fallback={<CityListLoader />}
        title="Şehir Listesi"
        className="mt-4 mb-14"
        as={"section"}
      />
    </>
  );
}
