import { getDutyPharmacyListByCitySlug } from "@/actions";
import GoogleMapsModal from "@/components/items/google-maps-modal";
import { PharmacyContextProvider } from "@/contexts/pharmacy-item-context";
import { dayDataFromSlug, EnvValues } from "@/lib";
import PharmacyListSection from "@/sections/pharmacy-list-section";
import { DayType } from "@/types";
import { Metadata } from "next";

export type CustomMetaProps = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function BaseFunc({
  citySlug,
  districtSlug,
  dayType,
}: {
  citySlug: string;
  districtSlug?: string;
  dayType: DayType;
}) {
  return await getDutyPharmacyListByCitySlug({
    citySlug,
    districtSlug,
    dayType,
  });
}

export async function generateMetadata({
  params,
}: CustomMetaProps): Promise<Metadata> {
  const { slug } = await params;

  const canonicalPathName = `${EnvValues.Site_Url}/nobetci-eczaneler/${slug.join("/")}`;

  const districtSlug = slug.length == 3 ? slug[1] : undefined;

  const dayType = dayDataFromSlug(slug[slug.length - 1]);

  const result = await BaseFunc({
    citySlug: slug[0],
    districtSlug,
    dayType,
  });

  let ditrictName = "";
  if (districtSlug) {
    ditrictName = result.data[dayType].items[0]?.districtName;
  }

  let mainTitle = "";

  if (result.data.cityName) {
    mainTitle += result.data.cityName;
  }
  if (ditrictName) {
    mainTitle += " " + ditrictName;
  }
  if (dayType == "today") {
    mainTitle += " " + "Bugün";
  } else if (dayType == "yesterday") {
    mainTitle += " " + "Dün";
  } else {
    mainTitle += " " + "Yarın";
  }

  return {
    metadataBase: new URL(EnvValues.Site_Url),
    title: `${mainTitle} Nöbetçi Eczaneleri`,
    description: `${mainTitle} Nöbetçi Eczaneleri. ${mainTitle} Nöbetçi Eczane Telefon Numaraları ve Adresleri`,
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
      title: `${mainTitle} Nöbetçi Eczaneleri`,
      description: `${mainTitle} Nöbetçi Eczaneleri. ${mainTitle} Nöbetçi Eczane Telefon Numaraları ve Adresleri`,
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
      title: `${mainTitle} Nöbetçi Eczaneleri`,
      description: `${mainTitle} Nöbetçi Eczaneleri. ${mainTitle} Nöbetçi Eczane Telefon Numaraları ve Adresleri`,
      images: ["/images/logo.png"],
    },
  };
}

export default async function Page({
  params,
}: PageProps<"/nobetci-eczaneler/[...slug]">) {
  const { slug } = await params;

  const districtSlug = slug.length == 3 ? slug[1] : undefined;

  const dayType = dayDataFromSlug(slug[slug.length - 1]);

  return (
    <PharmacyContextProvider>
      <PharmacyListSection
        func={BaseFunc({
          citySlug: slug[0],
          districtSlug,
          dayType,
        })}
        dayType={dayType}
      />
      <GoogleMapsModal />
    </PharmacyContextProvider>
  );
}
