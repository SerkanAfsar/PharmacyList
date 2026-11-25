import PharmacyItem from "@/components/items/pharmacy-item";
import { getDutyPharmacyListByData, IsDutyPharmacyItemGuard } from "@/lib";

import { DayType, DutyPharmacyCityItemType, PharmacyType } from "@/types";

export type PharmacyListSectionProps = {
  func: Promise<
    | {
        data: PharmacyType[] | DutyPharmacyCityItemType;
        rowCount?: number;
      }
    | undefined
  >;
  dayType?: DayType;
};

export default async function PharmacyListSection({
  func,
  dayType = DayType.TODAY,
}: PharmacyListSectionProps) {
  const result = await func;

  if (!result) return null;

  const arr = IsDutyPharmacyItemGuard(result.data)
    ? getDutyPharmacyListByData(result.data[dayType])
    : result.data;

  if (!arr) return null;

  return (
    <>
      {arr.map((item, index) => {
        return <PharmacyItem item={item} key={index} />;
      })}
    </>
  );
}
