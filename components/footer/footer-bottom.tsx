"use client";
import CustomElement from "../base/custom-element";

export default function FooterBottom() {
  return (
    <CustomElement
      as="section"
      className="container mt-8 flex! w-full flex-col items-center justify-between gap-4 border-t border-gray-300 py-4 text-sm lg:flex-row"
    >
      <CustomElement as="span" className="text-center lg:text-left">
        © {new Date().getFullYear()} Eczane Rehberi. Tüm hakları saklıdır.
      </CustomElement>
      <CustomElement>
        Powered By{" "}
        <CustomElement
          as="span"
          className="text-primary font-bold underline underline-offset-2"
        >
          Serkan Afşar
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
