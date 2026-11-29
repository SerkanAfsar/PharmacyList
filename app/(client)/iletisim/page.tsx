import Contact from "@/components/pages/contact";
import { EnvValues } from "@/lib";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(EnvValues.Site_Url),

  title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Listesi İletişim",

  description:
    "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi. İletişim",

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
    title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Listesi - İletişim",
    description:
      "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi iletişim",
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
    description:
      "Türkiye İl İlçe Eczane ve Günlük Nöbetçi Eczane Listesi - İletişim",
    images: ["/images/logo.png"],
  },
};

export default function Page() {
  return <Contact />;
}
