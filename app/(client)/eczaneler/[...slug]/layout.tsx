import {
  getCityDetailWithSlug,
  getCityList,
  getDistrictDetailWithSlug,
} from "@/actions";
import CustomElement from "@/components/base/custom-element";
import { AsyncSection } from "@/components/feedback";
import DistrictList from "@/components/layout/district-list";
import InnerHeader from "@/components/layout/inner-header";
import LayoutBreadCrumb from "@/components/layout/layout-breadcrumb";
import LayoutInfo from "@/components/layout/layout-info";
import LayoutPagination from "@/components/layout/layout-pagination";
import { CityNavigationInfoLoader } from "@/components/loaders";
import CityNavigationInfo from "@/components/pages/city-detail/city-navigation-info";

import { CityUrlGenerator } from "@/lib";

import { notFound } from "next/navigation";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/eczaneler/[...slug]">) {
  const { slug } = await params;

  if (slug.length > 2) {
    return notFound();
  }
  const items = [
    {
      title: "Eczane Listesi",
      url: "/eczaneler",
    },
  ];

  const city = await getCityDetailWithSlug(slug[0]);

  let district;

  if (slug.length == 2) {
    district = await getDistrictDetailWithSlug({
      cityId: city.id,
      slug: slug[1],
    });
    if (district) {
      items.push({
        title: city.cityName,
        url: CityUrlGenerator({ slug: city.slug })!,
      });
    }
  }

  const title = district
    ? `${city.cityName} ${district.districtName} Eczaneleri`
    : `${city.cityName} Eczaneleri`;

  return (
    <>
      <LayoutBreadCrumb
        items={items}
        title={district?.districtName ?? city.cityName}
      />
      <InnerHeader
        districtCount={city.districts.length.toString()}
        plateCode={city.plateCode.toString()}
        title={title}
        type="normal"
      />
      <LayoutInfo />

      <CustomElement as="section" className="mb-5">
        <CustomElement className="flex w-full flex-col items-start justify-start gap-4 lg:flex-row">
          <CustomElement
            as="aside"
            className="w-full shrink-0 grow-0 rounded-xl border border-gray-300 p-3 lg:w-70"
          >
            <DistrictList
              citySlug={city.slug}
              districts={city.districts}
              activeDistrictSlug={slug[1]}
              type="normal"
            />
          </CustomElement>

          <CustomElement className="flex-auto max-lg:w-full">
            <AsyncSection
              component={<CityNavigationInfo params={params} type="normal" />}
              fallback={<CityNavigationInfoLoader />}
              title="Linkler"
            />
            <CustomElement className="mt-4 grid! w-full grid-cols-1 gap-4 md:grid-cols-2">
              {children}
            </CustomElement>
            <LayoutPagination
              type={district ? "District" : "City"}
              slug={district?.slug ?? city.slug}
              cityId={city.id}
            />
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </>
  );
}

export async function generateStaticParams() {
  const result = await getCityList();
  const arr = [];
  if (result) {
    for (let i = 0; i < result.length; i++) {
      const city = result[i];
      arr.push({ slug: [city.slug] });
      if (city.districts) {
        for (let k = 0; k < city.districts.length; k++) {
          const district = city.districts[k];
          arr.push({ slug: [city.slug, district.slug] });
        }
      }
    }
  }
  return arr;
}
