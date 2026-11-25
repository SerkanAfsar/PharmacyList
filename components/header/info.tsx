import CustomElement from "../base/custom-element";
import MapIcon from "@/public/icons/map.svg";
export default function Info() {
  return (
    <CustomElement className="hidden items-center justify-center gap-1 lg:flex">
      <MapIcon />
      <CustomElement as="span" className="text-sm font-semibold">
        Türkiye’nin 81 ili
      </CustomElement>
    </CustomElement>
  );
}
