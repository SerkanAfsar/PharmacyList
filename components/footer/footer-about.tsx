import CustomElement from "../base/custom-element";
import Logo from "../header/logo";

export default function FooterAbout() {
  return (
    <CustomElement className="inline-flex max-w-101 flex-col items-start justify-start gap-4">
      <Logo />
      <CustomElement as="p" className="text-sm leading-6">
        Türkiye’nin tüm illerindeki eczanelere ve nöbetçi eczane bilgilerine
        ulaşmak için başlangıç noktanız.
      </CustomElement>
    </CustomElement>
  );
}
