"use client";
import CustomElement from "@/components/base/custom-element";
import CustomSearchInput from "@/components/ui/custom-search-input";
import { useCityListItemContext } from "@/contexts/city-list-item-context";
import { useEffect } from "react";

export default function CityListSearch({
  type = "normal",
}: {
  type: "normal" | "duty";
}) {
  const { item, setItem } = useCityListItemContext();

  useEffect(() => {
    setItem("");
  }, [setItem]);

  return (
    <>
      <CustomElement className="flex w-full flex-col items-center justify-between text-center md:flex-row md:text-left">
        <CustomElement className="flex flex-col items-start justify-start gap-2">
          <CustomElement
            as="h2"
            className="text-dark-blue font-inter relative text-[30px] leading-10 font-bold tracking-[-1px]"
          >
            Hangi ilde{" "}
            <CustomElement
              as="span"
              className="text-primary underline underline-offset-2"
            >
              {type == "duty" ? "Nöbetçi Eczane" : "Eczane"}
            </CustomElement>{" "}
            arıyorsunuz?
            <CustomElement
              as="span"
              className="bg-lightblue text-primary absolute top-3 -right-10 hidden rounded-lg px-2 py-1 text-xs lowercase lg:block"
            >
              81 İl
            </CustomElement>
          </CustomElement>
          <CustomElement as="span" className="text-sm md:hidden lg:block">
            Eczane listesine ve nöbetçi eczanelere ulaşmak için ilinizi seçin.
          </CustomElement>
        </CustomElement>
        <CustomSearchInput
          delay={500}
          firstVal={item ?? ""}
          onChange={(val: string) => setItem(val)}
          placeholder="İl adı ara..."
          className="mt-6 max-md:w-full"
        />
      </CustomElement>
      <CustomElement className="text-dark-blue mt-4 hidden w-full flex-row items-center justify-between text-sm font-semibold md:flex">
        <CustomElement as="span">Tüm iller</CustomElement>
        <CustomElement as="span">Türkçe alfabetik sıralama</CustomElement>
      </CustomElement>
    </>
  );
}
