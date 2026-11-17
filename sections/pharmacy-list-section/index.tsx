import PharmacyItem from "@/components/items/pharmacy-item";
import { PharmacyType } from "@/types";

export default async function PharmacyListSection({
  func,
  cityName,
  districtName,
}: {
  func: Promise<{ entities: PharmacyType[]; rowCount: number } | undefined>;
  cityName: string;
  districtName?: string;
}) {
  const result = await func;

  return (
    <>
      {result?.entities.map((item) => {
        return (
          <PharmacyItem
            cityName={cityName}
            item={item}
            key={item.id}
            districtName={districtName}
          />
        );
      })}
    </>
  );
}
