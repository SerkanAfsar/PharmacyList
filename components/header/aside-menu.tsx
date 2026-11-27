import { cn, MainMenus } from "@/lib";
import CustomElement from "../base/custom-element";
import { useLayoutEffect } from "react";
import Logo from "./logo";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Close from "@/public/icons/close.svg";

type AsideMenuProps = {
  opened: boolean;
  setOpened: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AsideMenu({ opened, setOpened }: AsideMenuProps) {
  const pathName = usePathname();
  const firstPath = pathName != "/" ? `/${pathName.split("/")[1]}` : "/";

  useLayoutEffect(() => {
    if (opened) {
      document.documentElement.style.overflowY = "hidden";
    } else {
      document.documentElement.style.overflowY = "";
    }
  }, [opened]);

  return (
    <CustomElement
      className={cn(
        "invisible fixed inset-0 z-20 block h-full w-full opacity-0 transition-all duration-300",
        opened && "visible bg-black/40 opacity-100",
      )}
    >
      <CustomElement
        as="aside"

        className={cn(
          "absolute top-0 right-0 bottom-0 w-75 translate-x-full bg-white shadow transition-all delay-300 duration-300",
          opened && "translate-x-0",
        )}
      >
        <CustomElement
          onClick={() => setOpened(!opened)}
          className="bg-primary absolute top-0 -left-10 z-20 flex h-10 w-10 cursor-pointer items-center justify-center"
        >
          <Close />
        </CustomElement>
        <CustomElement className="block w-full p-4">
          <Logo />
        </CustomElement>

        <CustomElement
          as="nav"
          className="block w-full overflow-y-auto overscroll-contain"
        >
          <CustomElement as="ul" className="flex w-full flex-col">
            {MainMenus.map((item, index) => {
              return (
                <CustomElement as="li" className="block w-full" key={index}>
                  <Link
                    onClick={() => setOpened(false)}
                    className={cn(
                      "block w-full p-4 text-[14px] font-semibold",
                      item.url == firstPath && "bg-primary text-white",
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
      </CustomElement>
    </CustomElement>
  );
}
