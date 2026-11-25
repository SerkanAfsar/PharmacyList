import { CityType } from "@/types";
import CityListWrapper from "./city-list-wrapper";
import CityListSearch from "./city-list-search";
import { CityListItemContextProvider } from "@/contexts/city-list-item-context";

export default async function CityList({
  func,
  type = "normal",
}: {
  func: () => Promise<CityType[] | null>;
  type?: "normal" | "duty";
}) {
  const result = await func();
  return (
    <CityListItemContextProvider>
      <CityListSearch type={type} />
      <CityListWrapper items={result ?? []} type={type} />
    </CityListItemContextProvider>
  );
}
