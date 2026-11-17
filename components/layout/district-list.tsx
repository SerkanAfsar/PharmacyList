"use client";
import { DistrictType } from "@/types";
import CustomElement from "../base/custom-element";
import { CityUrlGenerator, cn, DistrictUrlGenerator } from "@/lib";
import Link from "next/link";
import CustomSearchInput from "../ui/custom-search-input";
import { useState } from "react";
import { usePathname } from "next/navigation";
import ArrowRight from "@/public/icons/arrow-right.svg";
import Check from "@/public/icons/check.svg";

type DistrictListProps = {
  districts: DistrictType[];
  activeDistrict?: DistrictType;
  citySlug: string;
};
export default function DistrictList({
  districts,
  activeDistrict,
  citySlug,
}: DistrictListProps) {
  const [value, setValue] = useState<string>("");
  const districtList = value
    ? districts.filter((a) =>
        a.districtName.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
      )
    : districts;
  return (
    <CustomElement
      as="aside"
      className="shrink-0 grow-0 rounded-xl border border-gray-300 p-3 lg:w-[280px]"
    >
      <CustomElement className="flex items-center justify-between">
        <CustomElement as="h3" className="text-lg font-bold text-[#172B43]">
          İlçeler
        </CustomElement>
        <CustomElement
          as="span"
          className="bg-lightblue text-primary rounded p-1 text-xs"
        >
          {districts.length} İlçe
        </CustomElement>
      </CustomElement>
      <CustomSearchInput
        delay={600}
        firstVal={value}
        placeholder="İlçe Seçiniz"
        onChange={(val: string) => setValue(val)}
        className="mt-4"
      />

      <CustomElement as="nav" className="mt-2 block w-full">
        <CustomElement
          as="ul"
          className="max-h-[400px] overflow-y-auto overscroll-contain"
        >
          <DistrictItem
            active={!activeDistrict}
            citySlug={citySlug}
            slug={""}
            title={"Bütün İlçeler"}
          />
          {districtList.map((item) => {
            return (
              <DistrictItem
                active={activeDistrict?.id === item.id}
                citySlug={citySlug}
                slug={item.slug}
                title={item.districtName}
                key={item.id}
              />
            );
          })}
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}

function DistrictItem({
  active,
  title,
  slug,
  citySlug,
}: {
  active: boolean;
  title: string;
  slug: string;
  citySlug: string;
}) {
  const Icon = active ? Check : ArrowRight;

  const url =
    DistrictUrlGenerator({ citySlug, districtSlug: slug }) ??
    CityUrlGenerator({ slug: citySlug })!;

  return (
    <CustomElement as="li" className="block w-full">
      <Link
        className={cn(
          "flex w-full items-center justify-between rounded-lg p-3 text-sm font-semibold",
          active && "bg-lightblue text-primary",
        )}
        href={url}
        title={`${title} Eczaneleri`}
      >
        <CustomElement as="span">{title}</CustomElement>
        <Icon />
      </Link>
    </CustomElement>
  );
}
