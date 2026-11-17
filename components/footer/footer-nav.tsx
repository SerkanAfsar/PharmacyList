import { MainMenus } from "@/lib";
import CustomElement from "../base/custom-element";
import Link from "next/link";

export default function FooterNav() {
  return (
    <CustomElement className="inline-flex flex-col gap-3">
      <CustomElement as="h6" className="font-bold text-[#172B43]">
        Hızlı erişim
      </CustomElement>
      <CustomElement as="nav">
        <CustomElement
          as="ul"
          className="flex flex-col items-start justify-start gap-2 text-sm"
        >
          {MainMenus.map((item) => {
            return (
              <CustomElement as="li" key={item.title} className="block">
                <Link href={item.url} title={item.title}>
                  {item.title}
                </Link>
              </CustomElement>
            );
          })}
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
