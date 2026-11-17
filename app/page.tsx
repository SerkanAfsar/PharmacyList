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
        className="container mt-12 mb-14"
        as={"section"}
      />
    </>
  );
}
