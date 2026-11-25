import { CityType } from "@/types";
import CustomElement from "../base/custom-element";
import Link from "next/link";
import Chevron from "@/public/icons/chevron-right.svg";
import { CityUrlGenerator } from "@/lib";

export default function CityItem({
  item,
  type = "normal",
}: {
  item: CityType;
  type: "normal" | "duty";
}) {
  const url = CityUrlGenerator({ slug: item.slug, type });
  return (
    <CustomElement as="article" className="block w-full">
      <Link
        href={url ?? "/"}
        className="flex w-full items-center justify-between rounded-lg border border-[#E2E9F0] bg-white px-3 py-2"
      >
        <CustomElement
          as="h4"
          className="flex items-center justify-center gap-2 text-sm"
        >
          <CustomElement
            as="span"
            className="bg-lightblue flex w-10 items-center justify-center rounded-lg px-3 py-2"
          >
            {item.plateCode}
          </CustomElement>
          <CustomElement as="span" className="font-semibold">
            {item.cityName}
          </CustomElement>
        </CustomElement>
        <Chevron />
      </Link>
    </CustomElement>
  );
}
