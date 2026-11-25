"use client";

import CustomElement from "@/components/base/custom-element";
import useScroll from "@/hooks/use-scroll";
import Scroll from "@/public/icons/scroll.svg";

export default function ScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrolled } = useScroll();
  if (scrolled) {
    return (
      <>
        {children}
        <CustomElement
          onClick={() =>
            window.scrollTo({
              behavior: "smooth",
              top: 0,
            })
          }
          className="bg-primary animate-fadeIn fixed right-4 bottom-4 cursor-pointer items-center justify-center rounded-full p-3 shadow"
        >
          <Scroll />
        </CustomElement>
      </>
    );
  }
  return <>{children}</>;
}
