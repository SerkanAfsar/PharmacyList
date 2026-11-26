import Contact from "@/components/pages/contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eczanerehberi.org"),

  title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Rehberi İletişim",

  description:
    "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi. İletişim",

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
    title: "Türkiye İl İlçe Eczane ve Nöbetçi Eczane Rehberi - İletişim",
    description:
      "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi iletişim",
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
    description:
      "Türkiye İl İlçe Eczane ve Günlük Nöbetçi eczane rehberi - İletişim",
    images: ["/images/logo.png"],
  },
};

export default function Page() {
  return <Contact />;
}
