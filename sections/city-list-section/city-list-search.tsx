import CustomElement from "@/components/base/custom-element";
import CustomSearchInput from "@/components/ui/custom-search-input";

export default function CityListSearch({
  value,
  setValue,
}: {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <CustomElement className="container w-full">
      <CustomElement className="flex w-full flex-row items-end justify-between">
        <CustomElement className="flex flex-col items-start justify-start gap-2">
          <CustomElement
            as="h2"
            className="text-dark-blue font-inter relative text-[30px] font-bold tracking-[-1px]"
          >
            Hangi ilde eczane arıyorsunuz?
            <CustomElement
              as="span"
              className="bg-lightblue text-primary absolute top-3 -right-10 rounded-lg px-2 py-1 text-xs lowercase"
            >
              81 İl
            </CustomElement>
          </CustomElement>
          <CustomElement as="span" className="text-sm">
            Eczane listesine ve nöbetçi eczanelere ulaşmak için ilinizi seçin.
          </CustomElement>
        </CustomElement>
        <CustomSearchInput
          delay={500}
          firstVal={value}
          onChange={(val: string) => setValue(val)}
          placeholder="İl adı ara..."
        />
      </CustomElement>
      <CustomElement className="text-dark-blue mt-6 flex w-full flex-row items-center justify-between text-sm font-semibold">
        <CustomElement as="span">Tüm iller</CustomElement>
        <CustomElement as="span">Türkçe alfabetik sıralama</CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
