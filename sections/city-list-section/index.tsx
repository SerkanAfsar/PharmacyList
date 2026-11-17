import { CityType } from "@/types";
import CityListWrapper from "./city-list-wrapper";

export default async function CityList({
  func,
}: {
  func: () => Promise<CityType[] | null>;
}) {
  const result = await func();

  return <CityListWrapper items={result ?? []} />;
}
