import { getCityList } from "@/actions";

import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import CustomBreadCrumb from "@/components/ui/custom-breadcrumb";
import CityList from "@/sections/city-list-section";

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
