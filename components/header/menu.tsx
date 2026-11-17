"use client";
import { cn, MainMenus } from "@/lib";
import CustomElement from "../base/custom-element";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Menu() {
  const pathName = usePathname();
  const firstPath = pathName != "/" ? `/${pathName.split("/")[1]}` : "/";

  console.log(firstPath);

  return (
    <CustomElement as="nav" className="inline-block">
      <CustomElement
        as="ul"
        className="flex flex-row items-center justify-center gap-2"
      >
        {MainMenus.map((item, index) => {
          return (
            <CustomElement as="li" className="block" key={index}>
              <Link
                className={cn(
                  "block p-4 text-[14px] font-semibold",
                  item.url == firstPath && "bg-lightblue rounded-lg",
                )}
                href={item.url}
                title={item.title}
              >
                {item.title}
              </Link>
            </CustomElement>
          );
        })}
      </CustomElement>
    </CustomElement>
  );
}
