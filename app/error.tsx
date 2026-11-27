"use client";

import CustomElement from "@/components/base/custom-element";
import { ArrowRight, FileWarning, House, Plus, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <CustomElement
      as="section"
      lang="tr"
      aria-labelledby="error-heading"
      className="mt-2 mb-10 sm:mb-14"
    >
      <CustomElement className="bg-lightblue grid items-center gap-8 overflow-hidden rounded-xl px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-16">
        <CustomElement
          aria-hidden="true"
          className="relative mx-auto flex size-48 items-center justify-center sm:size-60 lg:size-72"
        >
          <CustomElement className="border-primary/10 absolute inset-0 rounded-full border" />
          <CustomElement className="border-primary/15 absolute inset-6 rounded-full border border-dashed sm:inset-7" />
          <CustomElement className="absolute inset-12 rounded-full bg-white/60 sm:inset-14" />

          <CustomElement className="border-primary/10 relative -rotate-6 rounded-2xl border bg-white p-6 shadow-[0_12px_40px_-12px_rgba(23,43,67,0.18)] sm:p-8">
            <FileWarning
              className="text-primary size-16 sm:size-20"
              strokeWidth={1.4}
            />
            <CustomElement className="bg-lightblue mt-5 h-2 w-full rounded-full" />
            <CustomElement className="bg-lightblue mt-2 h-2 w-2/3 rounded-full" />
          </CustomElement>

          <CustomElement className="bg-primary absolute top-3 right-4 flex size-10 items-center justify-center rounded-xl text-white shadow-sm sm:top-5 sm:right-5 sm:size-12">
            <Plus className="size-6 sm:size-7" strokeWidth={2.5} />
          </CustomElement>
          <CustomElement className="text-primary absolute bottom-4 left-3 flex size-10 items-center justify-center rounded-full border-4 border-[#E6F4FC] bg-white sm:bottom-7 sm:left-5 sm:size-12">
            <RotateCcw className="size-4 sm:size-5" />
          </CustomElement>
        </CustomElement>

        <CustomElement className="min-w-0 text-center lg:text-left">
          <CustomElement
            as="p"
            className="text-primary text-[11px] font-bold tracking-[1.7px]"
          >
            ECZANE REHBERİ
          </CustomElement>
          <CustomElement role="alert">
            <CustomElement
              as="h1"
              id="error-heading"
              className="text-dark-blue mt-4 text-3xl leading-tight font-bold tracking-[-1.2px] sm:text-4xl lg:text-[42px]"
            >
              Küçük bir aksaklık oldu.
              <CustomElement as="span" className="text-primary mt-1 block">
                Hemen tekrar deneyelim.
              </CustomElement>
            </CustomElement>
            <CustomElement
              as="p"
              className="text-text-primary mx-auto mt-5 max-w-lg text-sm leading-7 sm:text-base lg:mx-0"
            >
              Bu sayfayı şu anda yükleyemiyoruz. Yeniden deneyebilir veya ana
              sayfadan eczane aramaya devam edebilirsiniz.
            </CustomElement>
            <CustomElement
              as="p"
              className="text-text-primary mx-auto mt-5 max-w-lg text-sm leading-7 sm:text-base lg:mx-0"
            >
              {error.message}
            </CustomElement>
          </CustomElement>

          <CustomElement className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <button
              type="button"
              onClick={() => retry()}
              className="bg-primary hover:bg-primary/90 focus-visible:outline-primary inline-flex cursor-pointer items-center justify-center gap-3 rounded-lg px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Tekrar dene
            </button>
            <Link
              href="/"
              title="Ana sayfaya dön"
              className="text-dark-blue hover:border-primary/30 hover:text-primary focus-visible:outline-primary inline-flex items-center justify-center gap-3 rounded-lg border border-[#E2E9F0] bg-white px-6 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <House aria-hidden="true" className="size-4" />
              Ana sayfaya dön
            </Link>
          </CustomElement>
        </CustomElement>
      </CustomElement>

      <CustomElement className="text-text-primary mt-6 flex flex-col items-center justify-center gap-2 text-center text-sm sm:flex-row sm:gap-3">
        <CustomElement as="p">Sorun devam mı ediyor?</CustomElement>
        <Link
          href="/iletisim"
          title="Bizimle iletişime geçin"
          className="text-primary focus-visible:outline-primary inline-flex items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Bizimle iletişime geçin
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </CustomElement>
    </CustomElement>
  );
}
