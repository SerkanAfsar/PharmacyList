import CustomElement from "@/components/base/custom-element";
import image from "@/public/images/hero.png";
import Image from "next/image";
import SubItem from "./sub-item";
export default function RightImage() {
  return (
    <CustomElement className="relative -mt-10 mr-10 shrink-0 grow-0">
      <Image
        src={image}
        width={444}
        height={330}
        alt="Eczane Rehberi"
        priority
      />
      <SubItem />
    </CustomElement>
  );
}
