import { getDutyPharmacyListByCitySlug } from "@/actions";
import InnerHeader from "@/components/layout/inner-header";
import LayoutBreadCrumb from "@/components/layout/layout-breadcrumb";
import LayoutInfo from "@/components/layout/layout-info";
import {
  CityUrlGenerator,
  dayDataFromSlug,
  getDutyPharmacyDistrictListByData,
  slugUrl,
} from "@/lib";

export default async function HeaderLayoutWrapper({
  params,
}: Pick<LayoutProps<"/nobetci-eczaneler/[...slug]">, "params">) {
  const { slug } = await params;

  const dayType = dayDataFromSlug(slug[slug.length - 1]);

  const districtSlug = slug.length == 3 ? slug[1] : undefined;

  const result = await getDutyPharmacyListByCitySlug({
    citySlug: slug[0],
    districtSlug,
  });

  const districtList = getDutyPharmacyDistrictListByData(result.data[dayType]);

  const selectedDistrict =
    slug.length == 3
      ? districtList.find((a) => slugUrl(a) == districtSlug)
      : undefined;

  const items = [
    {
      title: "Nöbetçi Eczaneler",
      url: "/nobetci-eczaneler",
    },
  ];

  if (slug.length == 3) {
    items.push({
      title: result.data.cityName,
      url: CityUrlGenerator({
        slug: slugUrl(result.data.cityName),
        type: "duty",
      })!,
    });
  }

  const title = selectedDistrict
    ? `${result.data.cityName} ${selectedDistrict} Nöbetçi Eczaneleri`
    : `${result.data.cityName} Nöbetçi Eczaneleri`;

  return (
    <>
      <LayoutBreadCrumb
        items={items}
        title={selectedDistrict ?? result.data.cityName}
      />

      <InnerHeader
        districtCount={districtList.length.toString()}
        plateCode={result.data.plateCode.toString()}
        title={title}
        type="duty"
      />
      <LayoutInfo />
    </>
  );
}
