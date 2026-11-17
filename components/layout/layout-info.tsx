import CustomElement from "../base/custom-element";
import InfoIcon from "@/public/icons/info.svg";
export default function LayoutInfo() {
  return (
    <CustomElement as="section" className="">
      <CustomElement className="bg-lightblue2 my-5 flex w-full items-center justify-start gap-2 rounded-xl p-4">
        <InfoIcon />
        <CustomElement
          as="span"
          className="inline-block text-xs font-semibold text-[#52647A]"
        >
          Tasarım örneği: Bu sayfadaki eczane adları ve adresler temsilidir;
          gerçek işletme kaydı değildir. Telefonlar yer tutucudur.
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
