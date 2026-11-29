"use client";

import CustomElement from "@/components/base/custom-element";
import { Send } from "lucide-react";

const fieldClassName =
  "text-dark-blue placeholder:text-text-primary/60 focus:border-primary focus:ring-primary/10 block w-full rounded-lg border border-[#E2E9F0] bg-lightblue2 px-4 py-3 text-sm transition-colors outline-none focus:ring-4";

export default function ContactForm() {
  return (
    <CustomElement
      as="section"
      aria-labelledby="contact-form-heading"
      className="flex! min-w-0 flex-col rounded-xl border border-[#E2E9F0] bg-white p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <CustomElement
        as="h2"
        id="contact-form-heading"
        className="text-dark-blue text-2xl font-bold tracking-[-0.6px]"
      >
        Bize yazın
      </CustomElement>
      <CustomElement
        as="p"
        className="text-text-primary mt-2 text-sm leading-6"
      >
        Sorularınızı, önerilerinizi veya bilgi düzeltme taleplerinizi bizimle
        paylaşın.
      </CustomElement>

      <form
        aria-labelledby="contact-form-heading"
        className="mt-7 flex flex-1 flex-col gap-5"
        onSubmit={(event) => event.preventDefault()}
      >
        <CustomElement className="grid gap-5 sm:grid-cols-2">
          <CustomElement className="flex min-w-0 flex-col gap-2">
            <label
              htmlFor="contact-full-name"
              className="text-dark-blue text-sm font-semibold"
            >
              Ad soyad
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Adınız ve soyadınız"
              className={fieldClassName}
            />
          </CustomElement>
          <CustomElement className="flex min-w-0 flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="text-dark-blue text-sm font-semibold"
            >
              E-posta adresi
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ornek@eposta.com"
              className={fieldClassName}
            />
          </CustomElement>
        </CustomElement>

        <CustomElement className="flex flex-col gap-2">
          <label
            htmlFor="contact-subject"
            className="text-dark-blue text-sm font-semibold"
          >
            Konu
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="Size hangi konuda yardımcı olabiliriz?"
            className={fieldClassName}
          />
        </CustomElement>

        <CustomElement className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="contact-message"
            className="text-dark-blue text-sm font-semibold"
          >
            Mesajınız
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Mesajınızı buraya yazabilirsiniz..."
            className={`${fieldClassName} min-h-40 flex-1 resize-y leading-6`}
          />
        </CustomElement>

        <CustomElement className="border-t border-[#E2E9F0] pt-5">
          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 focus-visible:outline-primary flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg px-5 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Mesaj gönder
            <Send aria-hidden="true" className="size-4" />
          </button>
          <CustomElement
            as="p"
            className="text-text-primary mt-3 text-center text-xs leading-5"
          >
            Katkılarınızla daha faydalı bir Eczane Listesi oluşturuyoruz.
          </CustomElement>
        </CustomElement>
      </form>
    </CustomElement>
  );
}
