import { getDutyPharmacyListByCitySlug } from "@/actions";
import CustomElement from "@/components/base/custom-element";
import { cn, dayDataFromSlug, formatLocaleDate } from "@/lib";
import Link from "next/link";

export default async function DateDayList({
  params,
}: {
  params: LayoutProps<"/nobetci-eczaneler/[...slug]">["params"];
}) {
  const { slug } = await params;

  const dayTime = dayDataFromSlug(slug[slug.length - 1]);

  const result = await getDutyPharmacyListByCitySlug({
    citySlug: slug[0],
    dayType: dayTime,
    districtSlug: slug.length == 3 ? slug[1] : undefined,
  });

  const mainUrl = `/nobetci-eczaneler/${slug.length == 3 ? `${slug.slice(0, 2).join("/")}` : `${slug.slice(0, 1)}`}`;

  const pathName = `/nobetci-eczaneler/${slug.join("/")}`;

  const list = [
    {
      title: "Dün",
      date: formatLocaleDate(new Date(result.data["yesterday"].date)),
      url: `${mainUrl}/dun`,
    },
    {
      title: "Bugün",
      date: formatLocaleDate(new Date(result.data["today"].date)),
      url: `${mainUrl}/bugun`,
    },
    {
      title: "Yarın",
      date: formatLocaleDate(new Date(result.data["tomorrow"].date)),
      url: `${mainUrl}/yarin`,
    },
  ];

  return (
    <CustomElement
      as="nav"
      className="bg-lightblue mx-auto mt-4 inline-flex items-center justify-between gap-2 self-center rounded-2xl border border-gray-300 p-3 max-md:w-full md:ml-0"
    >
      {list.map((elem) => {
        return (
          <Link
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center text-xs font-bold md:px-7",
              pathName == elem.url && "bg-white",
            )}
            href={elem.url}
            title={elem.title}
            key={elem.title}
          >
            <CustomElement as="span">{elem.title}</CustomElement>
            <CustomElement as="span">{elem.date.toString()}</CustomElement>
          </Link>
        );
      })}
    </CustomElement>
  );
}
