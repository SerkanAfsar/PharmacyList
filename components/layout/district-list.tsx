"use client";
import { DistrictType } from "@/types";
import CustomElement from "../base/custom-element";
import { CityUrlGenerator, cn, DistrictUrlGenerator } from "@/lib";
import Link from "next/link";
import CustomSearchInput from "../ui/custom-search-input";
import { useState } from "react";
import ArrowRight from "@/public/icons/arrow-right.svg";
import Check from "@/public/icons/check.svg";

type DistrictListProps = {
  districts: Pick<DistrictType, "districtName" | "slug">[];
  activeDistrictSlug?: string;
  citySlug: string;
  type: "normal" | "duty";
};
export default function DistrictList({
  districts,
  activeDistrictSlug,
  citySlug,
  type,
}: DistrictListProps) {
  const [value, setValue] = useState<string>("");

  const districtList = value
    ? districts.filter((a) =>
        a.districtName.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
      )
    : districts;

  return (
    <>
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
        className="mt-4 w-full"
      />

      <CustomElement as="nav" className="mt-2 block w-full">
        <CustomElement
          as="ul"
          className="max-h-100 overflow-y-auto overscroll-contain"
        >
          <DistrictItem
            active={!activeDistrictSlug}
            citySlug={citySlug}
            slug={""}
            title={"Bütün İlçeler"}
            type={type}
          />
          {districtList.map((item) => {
            return (
              <DistrictItem
                active={activeDistrictSlug === item.slug}
                citySlug={citySlug}
                slug={item.slug}
                title={item.districtName}
                key={item.slug}
                type={type}
              />
            );
          })}
        </CustomElement>
      </CustomElement>
    </>
    // <CustomElement
    //   as="aside"
    //   className="w-full shrink-0 grow-0 rounded-xl border border-gray-300 p-3 lg:w-70"
    // >

    // </CustomElement>
  );
}

function DistrictItem({
  active,
  title,
  slug,
  citySlug,
  type,
}: {
  active: boolean;
  title: string;
  slug: string;
  citySlug: string;
  type: "duty" | "normal";
}) {
  const Icon = active ? Check : ArrowRight;

  const url =
    DistrictUrlGenerator({ citySlug, districtSlug: slug, type }) ??
    CityUrlGenerator({ slug: citySlug, type })!;

  return (
    <CustomElement as="li" className="block w-full">
      <Link
        className={cn(
          "flex w-full items-center justify-between rounded-lg p-3 text-sm font-semibold capitalize",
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
