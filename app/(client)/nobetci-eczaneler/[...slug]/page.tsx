import { getDutyPharmacyListByCitySlug } from "@/actions";
import GoogleMapsModal from "@/components/items/google-maps-modal";
import { PharmacyContextProvider } from "@/contexts/pharmacy-item-context";
import { dayDataFromSlug } from "@/lib";
import PharmacyListSection from "@/sections/pharmacy-list-section";

export default async function Page({
  params,
}: PageProps<"/nobetci-eczaneler/[...slug]">) {
  const { slug } = await params;

  const districtSlug = slug.length == 3 ? slug[1] : undefined;

  const dayType = dayDataFromSlug(slug[slug.length - 1]);

  return (
    <PharmacyContextProvider>
      <PharmacyListSection
        func={getDutyPharmacyListByCitySlug({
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
