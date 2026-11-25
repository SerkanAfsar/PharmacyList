import Link from "next/link";
import CustomElement from "../base/custom-element";
import PlusIcon from "@/public/icons/plus.svg";

export default function Logo() {
  return (
    <Link
      href={"/"}
      title="Eczane Rehberi"
      className="inline-flex items-center justify-between gap-4"
    >
      <CustomElement className="bg-primary flex items-center justify-center rounded-lg p-4">
        <PlusIcon />
      </CustomElement>
      <CustomElement
        as="span"
        className="text-xl font-bold tracking-[-0.6px] text-[#172B43] lg:text-2xl"
      >
        Eczane Rehberi
      </CustomElement>
    </Link>
  );
}
