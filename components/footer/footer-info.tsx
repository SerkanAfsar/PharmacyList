import CustomElement from "../base/custom-element";
import Phone from "@/public/icons/phone.svg";

export default function FooterInfo() {
  return (
    <CustomElement className="inline-flex max-w-105 flex-col gap-2 rounded-xl bg-white p-4 shadow">
      <CustomElement className="flex items-center justify-start">
        <Phone />
        <CustomElement as="h6" className="ml-4 font-bold text-[#172B43]">
          Gitmeden önce teyit edin
        </CustomElement>
      </CustomElement>
      <CustomElement as="p" className="text-sm leading-6">
        Çalışma saatleri ve nöbet bilgileri değişebilir. Eczaneye gitmeden önce
        telefonla teyit etmenizi öneririz.
      </CustomElement>
    </CustomElement>
  );
}
