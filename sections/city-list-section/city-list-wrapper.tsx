"use client";
import CustomElement from "@/components/base/custom-element";
import { CityType } from "@/types";
import CityItem from "@/components/items/city-item";
import { useCityListItemContext } from "@/contexts/city-list-item-context";

export default function CityListWrapper({
  items,
  type = "normal",
}: {
  items: CityType[];
  type: "normal" | "duty";
}) {
  const { item } = useCityListItemContext();
  return (
    <CustomElement className="mt-5 grid w-full gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items
        .filter((a) =>
          a.cityName
            .toLocaleLowerCase()
            .includes(item ?? "".toLocaleLowerCase()),
        )
        .map((item) => (
          <CityItem item={item} key={item.id} type={type} />
        ))}
    </CustomElement>
  );
}
