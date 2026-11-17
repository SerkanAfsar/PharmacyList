import CustomElement from "@/components/base/custom-element";
import CustomLinkButton from "@/components/ui/custom-link-button";
import MapIcon from "@/public/icons/map.svg";
import ArrowDown from "@/public/icons/arrow-down.svg";
import ArrowTopRight from "@/public/icons/arrow-top-right.svg";
import { MainMenus } from "@/lib";

export default function LeftInfo() {
  return (
    <CustomElement className="flex w-full max-w-135 flex-col items-start justify-start gap-4">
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
        className="text-[52px] leading-14 font-bold tracking-[-2px] text-[#172B43]"
      >
        Aradığınız eczaneye
        <br />{" "}
        <CustomElement as="span" className="text-primary">
          bir adım daha yakın.
        </CustomElement>
      </CustomElement>
      <CustomElement as="p" className="leading-7">
        İlinizi seçin, eczaneleri ve nöbetçi eczane bilgilerini keşfedin.
        İhtiyacınız olan eczaneyi bulmak için buradan başlayın.
      </CustomElement>
      <CustomElement className="flex w-full flex-row gap-4">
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
