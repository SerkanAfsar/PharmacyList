import { getDutyPharmacyListByCitySlug } from "@/actions";
import DistrictList from "@/components/layout/district-list";
import {
  dayDataFromSlug,
  getDutyPharmacyDistrictListByData,
  slugUrl,
} from "@/lib";

export default async function DutyDistrictList({
  params,
}: Pick<LayoutProps<"/nobetci-eczaneler/[...slug]">, "params">) {
  const { slug } = await params;

  const result = await getDutyPharmacyListByCitySlug({
    citySlug: slug[0],
  });

  const dayType = dayDataFromSlug(slug[slug.length - 1]);

  const districtList = getDutyPharmacyDistrictListByData(result.data[dayType]);
  return (
    <DistrictList
      citySlug={slugUrl(result.data.cityName)}
      districts={districtList.map((item) => ({
        districtName: item,
        slug: slugUrl(item),
      }))}
      activeDistrictSlug={slug.length == 3 ? slug[1] : undefined}
      type="duty"
    />
  );
}
