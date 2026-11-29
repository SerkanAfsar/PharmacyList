"use client";
import useScroll from "@/hooks/use-scroll";
import CustomElement from "../base/custom-element";
import Scroll from "@/public/icons/scroll.svg";
import { cn } from "@/lib";

export default function FooterBottom() {
  const { scrolled } = useScroll();
  return (
    <>
      <CustomElement
        onClick={() =>
          window.scrollTo({
            behavior: "smooth",
            top: 0,
          })
        }
        className={cn(
          "bg-primary animate-fadeIn fixed right-4 bottom-4 hidden cursor-pointer items-center justify-center rounded-full p-3 shadow",
          scrolled && "flex",
        )}
      >
        <Scroll />
      </CustomElement>
      <CustomElement
        as="section"
        className="container mt-8 flex! w-full flex-col items-center justify-between gap-4 border-t border-gray-300 py-4 text-sm lg:flex-row"
      >
        <CustomElement as="span" className="text-center lg:text-left">
          © {new Date().getFullYear()} Eczane Listesi. Tüm hakları saklıdır.
        </CustomElement>
        <CustomElement>
          Powered By{" "}
          <CustomElement
            as="span"
            className="text-primary font-bold underline underline-offset-2"
          >
            JesterColony
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </>
  );
}
