"use client";
import Link from "next/link";
import CustomElement from "../../base/custom-element";
import { CityUrlGenerator, cn } from "@/lib";
import { usePathname } from "next/navigation";

type CityCommonInfoListProps = {
  cityName: string;
  citySlug: string;
};
export default function CityNavigationInfo({
  cityName,
  citySlug,
}: CityCommonInfoListProps) {
  const pathName = usePathname();
  const isNormal = pathName.includes("/eczaneler");

  const items = [
    {
      title: `${cityName} Eczaneleri`,
      url: CityUrlGenerator({ slug: citySlug, type: "normal" }),
      active: isNormal,
    },
    {
      title: `${cityName} Nöbetçi Eczaneleri`,
      url: CityUrlGenerator({ slug: citySlug, type: "duty" }),
      active: !isNormal,
    },
  ];
  return (
    <CustomElement
      as="nav"
      className="flex w-full items-center justify-start gap-2 text-sm font-semibold"
    >
      {items.map((elem, index) => {
        return (
          <Link
            key={index}
            href={elem.url ?? "/"}
            title={elem.title}
            className={cn(
              "border-lightblue rounded-lg border px-3 py-2",
              elem.active && "bg-lightblue text-primary",
            )}
          >
            {elem.title}
          </Link>
        );
      })}
    </CustomElement>
  );
}
