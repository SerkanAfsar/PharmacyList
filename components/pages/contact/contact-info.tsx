import CustomElement from "@/components/base/custom-element";
import { Clock3, MapPin, MessageCircle, Plus } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Eczane bilgileri bir arada",
    description:
      "İl ve ilçenizdeki eczanelerin adres ve telefon bilgilerine kolayca ulaşın.",
  },
  {
    icon: Clock3,
    title: "Nöbetçi eczanelere kolay erişim",
    description:
      "İhtiyaç duyduğunuzda bölgenizdeki nöbetçi eczaneleri keşfedin.",
  },
  {
    icon: MessageCircle,
    title: "Sizinle gelişen bir rehber",
    description:
      "Önerileriniz ve bilgi düzeltme taleplerinizle rehberimizi birlikte geliştirelim.",
  },
];

export default function ContactInfo() {
  return (
    <CustomElement
      as="section"
      aria-labelledby="contact-heading"
      className="bg-lightblue flex! min-w-0 flex-col rounded-xl p-6 sm:p-8 lg:p-10"
    >
      <CustomElement className="text-primary flex items-center gap-3">
        <CustomElement className="bg-primary flex size-10 shrink-0 items-center justify-center rounded-lg text-white">
          <Plus aria-hidden="true" className="size-6" strokeWidth={2.5} />
        </CustomElement>
        <CustomElement
          as="span"
          className="text-[11px] font-bold tracking-[1.7px]"
        >
          ECZANE REHBERİ
        </CustomElement>
      </CustomElement>

      <CustomElement
        as="h1"
        id="contact-heading"
        className="text-dark-blue mt-7 text-3xl leading-tight font-bold tracking-[-1.4px] sm:text-4xl lg:text-[40px]"
      >
        Eczaneye ulaşmayı
        <CustomElement as="span" className="text-primary block">
          birlikte kolaylaştıralım.
        </CustomElement>
      </CustomElement>
      <CustomElement
        as="p"
        className="text-text-primary mt-4 text-sm leading-7 sm:text-base"
      >
        Eczane Rehberi, Türkiye genelindeki eczaneleri ve nöbetçi eczaneleri
        kolayca bulabilmeniz için hazırlandı. Amacımız, ihtiyaç duyduğunuz
        eczane bilgilerini sade ve erişilebilir bir şekilde bir araya getirmek.
      </CustomElement>

      <CustomElement as="ul" className="mt-8 flex flex-col gap-6">
        {features.map(({ icon: Icon, title, description }) => (
          <CustomElement as="li" key={title} className="flex items-start gap-4">
            <CustomElement className="text-primary flex size-11 shrink-0 items-center justify-center rounded-lg bg-white">
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
            </CustomElement>
            <CustomElement>
              <CustomElement
                as="h2"
                className="text-dark-blue text-sm leading-6 font-semibold"
              >
                {title}
              </CustomElement>
              <CustomElement
                as="p"
                className="text-text-primary mt-1 text-sm leading-6"
              >
                {description}
              </CustomElement>
            </CustomElement>
          </CustomElement>
        ))}
      </CustomElement>

      <CustomElement className="mt-auto pt-8">
        <CustomElement className="border-primary/15 border-t pt-5">
          <CustomElement
            as="p"
            className="text-dark-blue text-sm font-semibold"
          >
            Görüşleriniz bizim için değerli.
          </CustomElement>
          <CustomElement
            as="p"
            className="text-text-primary mt-1 text-sm leading-6"
          >
            Bir öneriniz ya da fark ettiğiniz bir eksik mi var? İletişim formunu
            kullanarak bizimle paylaşabilirsiniz.
          </CustomElement>
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
