import CustomElement from "@/components/base/custom-element";

import LeftInfo from "./left-info";
import RightImage from "./right-image";

export default function HeroSection() {
  return (
    <CustomElement as="section">
      <CustomElement className="bg-lightblue container flex items-start justify-between gap-4 rounded-lg p-12!">
        <LeftInfo />
        <RightImage />
      </CustomElement>
    </CustomElement>
  );
}
