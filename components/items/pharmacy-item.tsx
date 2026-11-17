import { PharmacyType } from "@/types";
import CustomElement from "../base/custom-element";
import PlusIcon from "@/public/icons/plusbig.svg";
import MapIcon from "@/public/icons/map.svg";
import PhoneIcon from "@/public/icons/phone.svg";
import ArrowTopRight from "@/public/icons/arrow-top-right.svg";
import CustomLinkButton from "../ui/custom-link-button";

type PharmacyItemProps = {
  item: PharmacyType;
  cityName: string;
  districtName?: string;
};
export default function PharmacyItem({
  item,
  cityName,
  districtName,
}: PharmacyItemProps) {
  return (
    <CustomElement
      as="article"
      className="rounded-lg border border-gray-200 p-4"
    >
      <CustomElement
        as="header"
        className="flex w-full items-center justify-start gap-4"
      >
        <PlusIcon />
        <CustomElement className="flex flex-col items-start justify-center gap-1">
          <CustomElement
            as="h4"
            className="text-lg font-semibold tracking-[-0.35px] text-[#172B43]"
          >
            {item.pharmacyName}
          </CustomElement>
          <CustomElement
            as="span"
            className="-mt-1 text-sm text-[12px] font-semibold"
          >
            {cityName} / {districtName ?? item.district?.districtName}
          </CustomElement>
        </CustomElement>
      </CustomElement>
      <CustomElement className="mt-4 ml-1 flex items-start justify-start gap-2 border-b border-[#E2E9F0] pb-4">
        <CustomElement className="shink-0 grow-0">
          <MapIcon />
        </CustomElement>
        <CustomElement className="flex flex-col items-start justify-start gap-2">
          <CustomElement
            as="span"
            className="-mt-1/2 text-xs font-bold text-[#52647A]"
          >
            ADRES
          </CustomElement>
          <CustomElement as="p" className="text-sm capitalize">
            {item.address.toLocaleLowerCase()}
          </CustomElement>
        </CustomElement>
      </CustomElement>
      <CustomElement className="mt-4 ml-2 flex items-center justify-start gap-2">
        <PhoneIcon />
        <CustomElement as="span" className="text-primary text-sm">
          {item.phone.trim()}
        </CustomElement>
      </CustomElement>
      <CustomElement className="mt-4 ml-2 flex items-center justify-start gap-2">
        <CustomElement
          as="button"
          className="bg-lightblue flex cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold"
        >
          <MapIcon />
          <CustomElement as="span" className="text-primary">
            Haritada Gör
          </CustomElement>
        </CustomElement>
        <CustomLinkButton
          type="outlined"
          icon={<ArrowTopRight />}
          title="Yol Tarifi"
          className="hover:bg-primary py-3 shadow-none transition-all duration-300 hover:text-white"
          url=""
        />
      </CustomElement>
    </CustomElement>
  );
}
