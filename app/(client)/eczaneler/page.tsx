import { getCityList } from "@/actions";
import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import CustomBreadCrumb from "@/components/ui/custom-breadcrumb";
import CityList from "@/sections/city-list-section";

export default function Page() {
  return (
    <>
      <CustomBreadCrumb title="Eczane Listesi" />
      <AsyncSection
        component={<CityList func={getCityList} />}
        fallback={<CityListLoader />}
        title="Şehir Listesi"
        className="container mt-4 mb-14"
        as={"section"}
      />
    </>
  );
}
