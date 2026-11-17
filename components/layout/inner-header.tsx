import CustomElement from "../base/custom-element";
import Map from "@/public/icons/map.svg";
import ReverseIcon from "@/public/icons/reverse-icon.svg";
import CustomLinkButton from "../ui/custom-link-button";

type InnerHeaderProps = {
  title: string;
  plateCode: string;
  districtCount: string;
};
export default function InnerHeader({
  districtCount,
  plateCode,
  title,
}: InnerHeaderProps) {
  return (
    <CustomElement as="section" className="">
      <CustomElement className="bg-lightblue container flex items-center justify-between rounded-lg p-8!">
        <CustomElement className="inline-flex items-center gap-4">
          <CustomElement className="text-primary flex flex-col items-center justify-center gap-2 rounded-lg bg-white px-10 py-4 font-bold shadow">
            <CustomElement as="span" className="text-xs tracking-[1px]">
              TR
            </CustomElement>
            <CustomElement as="span" className="text-2xl">
              {plateCode}
            </CustomElement>
          </CustomElement>
          <CustomElement className="ml-2 flex flex-col gap-2">
            <CustomElement
              as="h1"
              className="text-4xl font-bold tracking-[-1.4px] text-[#172B43]"
            >
              {title}
            </CustomElement>
            <CustomElement as="h2">
              İlçenizi seçin; eczanelerin adres ve telefon bilgilerine kolayca
              ulaşın.
            </CustomElement>
            <CustomElement className="text-primary inline-flex items-center justify-start gap-2 text-sm font-semibold">
              <Map />
              <CustomElement as="span">{districtCount} İlçe</CustomElement>
              <CustomElement as="span" className="font-normal text-gray-600">
                İl bazında eczane rehberi
              </CustomElement>
            </CustomElement>
          </CustomElement>
        </CustomElement>
        <CustomLinkButton
          icon={<ReverseIcon />}
          title="Başka il seç"
          type="outlined"
          url="/eczaneler"
          className="inline-flex"
        />
      </CustomElement>
    </CustomElement>
  );
}
