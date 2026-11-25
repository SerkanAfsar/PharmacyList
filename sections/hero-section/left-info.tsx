import CustomElement from "@/components/base/custom-element";
import CustomLinkButton from "@/components/ui/custom-link-button";
import MapIcon from "@/public/icons/map.svg";
import ArrowDown from "@/public/icons/arrow-down.svg";
import ArrowTopRight from "@/public/icons/arrow-top-right.svg";
import { MainMenus } from "@/lib";

export default function LeftInfo() {
  return (
    <CustomElement className="flex w-full flex-col items-center justify-center gap-4 max-lg:gap-3 lg:w-135 lg:items-start lg:justify-center">
      <CustomElement className="flex items-center justify-center gap-2">
        <MapIcon />
        <CustomElement
          as="span"
          className="text-primary text-[11px] font-bold tracking-[1.7px]"
        >
          TÜRKİYE ECZANE REHBERİ
        </CustomElement>
      </CustomElement>
      <CustomElement
        as="h1"
        className="text-center text-[46px] leading-14 font-bold tracking-[-2px] text-[#172B43] max-md:text-[35px] max-md:leading-12 max-sm:text-[28px] max-sm:leading-10 lg:text-left xl:text-[52px]"
      >
        Aradığınız eczaneye
        <br />{" "}
        <CustomElement as="span" className="text-primary">
          bir adım daha yakın.
        </CustomElement>
      </CustomElement>
      <CustomElement
        as="p"
        className="text-center leading-6 max-md:text-sm md:max-w-[540px] lg:text-left"
      >
        İlinizi seçin, eczaneleri ve nöbetçi eczane bilgilerini keşfedin.
        İhtiyacınız olan eczaneyi bulmak için buradan başlayın.
      </CustomElement>
      <CustomElement className="flex w-full flex-row items-center justify-center gap-4 text-center max-md:flex-col lg:items-center lg:justify-start">
        <CustomLinkButton
          icon={<ArrowDown />}
          title="İlinizi seçin"
          type="normal"
          url={MainMenus[1].url}
        />
        <CustomLinkButton
          icon={<ArrowTopRight />}
          title="Nöbetçi eczaneler"
          type="outlined"
          url={MainMenus[2].url}
        />
      </CustomElement>
    </CustomElement>
  );
}
