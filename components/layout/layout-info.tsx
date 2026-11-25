import CustomElement from "../base/custom-element";
import InfoIcon from "@/public/icons/info.svg";
export default function LayoutInfo() {
  return (
    <CustomElement as="section">
      <CustomElement className="bg-lightblue2 my-5 flex w-full items-start justify-start gap-2 rounded-xl p-4 md:items-center">
        <CustomElement className="shrink-0 grow-0">
          <InfoIcon />
        </CustomElement>
        <CustomElement
          as="span"
          className="inline-block text-xs font-semibold text-[#52647A]"
        >
          Gitmeden önce teyit edin. Çalışma saatleri ve nöbet bilgileri
          değişebilir. Eczaneye gitmeden önce telefonla teyit etmenizi öneririz.
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
