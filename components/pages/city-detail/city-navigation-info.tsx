import Link from "next/link";
import CustomElement from "../../base/custom-element";
import { CityUrlGenerator, cn } from "@/lib";
import { getCityDetailWithSlug } from "@/actions";

type CityCommonInfoListProps = {
  params: Promise<{ slug: string[] }>;
  type: "normal" | "duty";
};
export default async function CityNavigationInfo({
  params,
  type,
}: CityCommonInfoListProps) {
  const { slug } = await params;
  const result = await getCityDetailWithSlug(slug[0]);
  const items = [
    {
      title: `${result.cityName} Eczaneleri`,
      url: CityUrlGenerator({ slug: slug[0], type: "normal" })!,
      active: type == "normal",
    },
    {
      title: `${result.cityName} Nöbetçi Eczaneleri`,
      url: CityUrlGenerator({ slug: slug[0], type: "duty" })!,
      active: type == "duty",
    },
  ];

  return (
    <CustomElement
      as="nav"
      className="grid w-full grid-cols-2 items-center justify-center gap-2 text-sm font-semibold"
    >
      {items.map((elem, index) => {
        return (
          <Link
            key={index}
            href={elem.url}
            title={elem.title}
            className={cn(
              "border-lightblue flex h-full items-center justify-center rounded-lg border px-1 py-4 text-center text-xs md:text-sm",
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
