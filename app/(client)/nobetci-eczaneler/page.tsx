import { getCityList } from "@/actions";

import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import CustomBreadCrumb from "@/components/ui/custom-breadcrumb";
import { EnvValues } from "@/lib";
import CityList from "@/sections/city-list-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(EnvValues.Site_Url),

  title: "Türkiye İl İlçe Nöbetçi Eczane Listesi",

  description:
    "Türkiye İl İlçe Nöbetçi Eczane Listesi - Telefon numaraları ve adresleri",

  keywords: ["eczane", "nöbetçi eczane", "eczaneler", "nöbetçi eczaneler"],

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
    canonical: `${EnvValues.SiteName}/nobetci-eczaneler`,
  },

  openGraph: {
    title:
      "Türkiye İl İlçe Nöbetçi Eczane Listesi. Telefon Numaraları ve Adresleri",
    description:
      "Türkiye İl İlçe Nöbetçi Eczane Listesi. Telefon Numaraları ve Adresleri",
    url: "/",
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
    title: "Türkiye İl İlçe Eczane Listesi",
    description:
      "Türkiye İl İlçe Nöbetçi Eczane Listesi. Telefon Numaraları ve Adresleri",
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
