import CustomElement from "../base/custom-element";
import Map from "@/public/icons/map.svg";
import ReverseIcon from "@/public/icons/reverse-icon.svg";
import CustomLinkButton from "../ui/custom-link-button";

type InnerHeaderProps = {
  title: string;
  plateCode: string;
  districtCount: string;
  type: "normal" | "duty";
};
export default function InnerHeader({
  districtCount,
  plateCode,
  title,
  type,
}: InnerHeaderProps) {
  const url = type == "normal" ? "/eczaneler" : "/nobetci-eczaneler";
  return (
    <CustomElement as="section">
      <CustomElement className="bg-lightblue container flex flex-col items-center justify-between rounded-lg p-8! text-center md:flex-row md:p-4! lg:p-8!">
        <CustomElement className="inline-flex flex-col items-center gap-4 md:flex-row">
          <CustomElement className="text-primary flex flex-col items-center justify-center gap-2 rounded-lg bg-white px-10 py-4 font-bold shadow">
            <CustomElement as="span" className="text-xs tracking-[1px]">
              TR
            </CustomElement>
            <CustomElement as="span" className="text-2xl">
              {plateCode}
            </CustomElement>
          </CustomElement>
          <CustomElement className="flex flex-col gap-4 text-center md:items-start md:gap-1 md:text-left">
            <CustomElement
              as="h1"
              className="text-3xl font-bold tracking-[-1.4px] text-[#172B43] lg:text-4xl"
            >
              {title}
            </CustomElement>
            <CustomElement as="h2" className="text-sm md:text-xs lg:text-sm">
              İlçenizi seçin; eczanelerin adres ve telefon bilgilerine kolayca
              ulaşın.
            </CustomElement>
            <CustomElement className="text-primary hidden items-center justify-center gap-2 text-sm font-semibold md:inline-flex">
              <Map />
              <CustomElement as="span">{districtCount} İlçe</CustomElement>
              <CustomElement as="span" className="font-normal text-gray-600">
                İl bazında Eczane Listesi
              </CustomElement>
            </CustomElement>
          </CustomElement>
        </CustomElement>
        <CustomLinkButton
          icon={<ReverseIcon />}
          title="Başka il seç"
          type="outlined"
          url={url}
          className="mt-4 inline-flex"
        />
      </CustomElement>
    </CustomElement>
  );
}
