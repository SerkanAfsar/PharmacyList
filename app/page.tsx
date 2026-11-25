import { getCityList } from "@/actions";
import { AsyncSection } from "@/components/feedback";
import { CityListLoader } from "@/components/loaders";
import CityList from "@/sections/city-list-section";
import HeroSection from "@/sections/hero-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AsyncSection
        component={<CityList func={getCityList} />}
        fallback={<CityListLoader />}
        title="Şehir Listesi"
        className="mt-4 mb-14 lg:mt-8"
        as={"section"}
      />
    </>
  );
}
