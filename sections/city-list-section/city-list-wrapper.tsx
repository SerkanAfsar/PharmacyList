"use client";
import CustomElement from "@/components/base/custom-element";
import { CityType } from "@/types";
import CityListSearch from "./city-list-search";
import { useState } from "react";
import CityItem from "@/components/items/city-item";

export default function CityListWrapper({ items }: { items: CityType[] }) {
  const [value, setValue] = useState<string>("");
  return (
    <>
      <CityListSearch value={value} setValue={setValue} />
      <CustomElement className="mt-5 grid w-full gap-4 xl:grid-cols-5">
        {items
          .filter((a) =>
            a.cityName.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
          )
          .map((item) => (
            <CityItem item={item} key={item.id} />
          ))}
      </CustomElement>
    </>
  );
}
