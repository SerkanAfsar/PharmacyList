import CustomElement from "@/components/base/custom-element";
import MapIcon from "@/public/icons/map2.svg";
export default function SubItem() {
  return (
    <CustomElement className="animate-fadeupdown absolute bottom-3 left-2 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2 shadow">
      <MapIcon />
      <CustomElement as="span" className="text-xs font-semibold text-[#172B43]">
        Eczane aramanın kolay yolu
      </CustomElement>
    </CustomElement>
  );
}
