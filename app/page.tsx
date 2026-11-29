import { getCityList } from "@/actions";
import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import { EnvValues } from "@/lib";
import CityList from "@/sections/city-list-section";
import HeroSection from "@/sections/hero-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(EnvValues.Site_Url),
  title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Listesi",
  description:
    "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi. Telefon numaraları ve adresleri",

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
    canonical: "/",
  },

  openGraph: {
    title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Listesi",
    description: "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi",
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
    title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Listesi",
    description: "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi",
    images: ["/images/logo.png"],
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AsyncSection
        component={<CityList func={getCityList} />}
        fallback={<CityListLoader />}
        title="Şehir Listesi"
        className="mt-4 mb-14 lg:mt-8"
        as={"section"}
      />
    </>
  );
}
