import CustomElement from "@/components/base/custom-element";
import { AsyncSection } from "@/components/feedback";
import DutyDistrictList from "./_components/duty-district-list";
import HeaderLayoutWrapper from "./_components/header-layout-wrapper";
import {
  CityListLoader,
  CityNavigationInfoLoader,
  DateDayListLoader,
  DistrictListLoader,
  HeaderLayoutWrapperLoader,
} from "@/components/loaders";
import CityNavigationInfo from "@/components/pages/city-detail/city-navigation-info";
import DateDayList from "./_components/dateday-list";

export default async function Layout({
  children,
  params,
}: LayoutProps<"/nobetci-eczaneler/[...slug]">) {
  return (
    <>
      <AsyncSection
        component={<HeaderLayoutWrapper params={params} />}
        fallback={<HeaderLayoutWrapperLoader />}
        title="Nöbetçi Eczaneler"
        as={"section"}
      />
      <CustomElement as="section" className="mb-5">
        <CustomElement className="flex w-full flex-col items-start justify-start gap-4 lg:flex-row">
          <AsyncSection
            component={DutyDistrictList({ params })}
            fallback={<DistrictListLoader />}
            title="İlçeler"
            className="w-full shrink-0 grow-0 rounded-xl border border-gray-300 p-3 lg:w-70"
            as={"aside"}
          />
          <CustomElement className="flex-auto max-lg:w-full">
            <AsyncSection
              component={<CityNavigationInfo params={params} type="duty" />}
              fallback={<CityNavigationInfoLoader />}
              title="Linkler"
            />
            <AsyncSection
              component={<DateDayList params={params} />}
              fallback={<DateDayListLoader />}
              title="Tarihler"
              className="flex items-center justify-center"
            />
            <CustomElement className="mt-4 grid! w-full grid-cols-1 gap-4 md:grid-cols-2">
              {children}
            </CustomElement>
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </>
  );
}
