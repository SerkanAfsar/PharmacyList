import { Skeleton } from "@/components/ui/skeleton";
import CustomElement from "../base/custom-element";

export function CityItemLoader() {
  return (
    <article
      aria-label={"\u015Eehir y\u00FCkleniyor"}
      className="block w-full"
      role="status"
    >
      <div className="flex w-full items-center justify-between rounded-lg border border-[#E2E9F0] bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-10 rounded-lg" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="size-4 rounded-sm" />
      </div>
      <span className="sr-only">{"\u015Eehir y\u00FCkleniyor"}</span>
    </article>
  );
}

export const CityListLoader = () => {
  return (
    <CustomElement className="mt-5 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: 81 }).map((_, index) => {
        return <CityItemLoader key={index} />;
      })}
    </CustomElement>
  );
};

export function CityNavigationInfoLoader({
  type = "normal",
}: {
  type?: "normal" | "duty";
}) {
  return (
    <div
      aria-label="Şehir eczane bağlantıları yükleniyor"
      className="grid w-full grid-cols-2 items-center justify-center gap-2 text-sm font-semibold"
      role="status"
    >
      {[
        { value: "normal", width: "max-w-28" },
        { value: "duty", width: "max-w-40" },
      ].map(({ value, width }) => (
        <div
          aria-hidden="true"
          className={`border-lightblue flex h-full items-center justify-center rounded-lg border px-1 py-4 ${type === value ? "bg-lightblue" : ""}`}
          key={value}
        >
          <Skeleton className={`h-4 w-4/5 ${width} md:h-5`} />
        </div>
      ))}
      <span className="sr-only">Şehir eczane bağlantıları yükleniyor</span>
    </div>
  );
}

export function DistrictListLoader() {
  return (
    <aside
      aria-label="İlçeler yükleniyor"
      className="w-full shrink-0 grow-0"
      role="status"
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-6 w-14 rounded" />
        </div>

        <div className="relative mt-4 w-full min-w-50 rounded-lg border border-gray-400 px-4 py-3 pl-10">
          <Skeleton className="absolute top-1/2 left-4 size-4 -translate-y-1/2 rounded-sm" />
          <Skeleton className="h-5 w-24" />
        </div>

        <ul className="mt-2 max-h-100 w-full overflow-y-auto overscroll-contain">
          <li className="bg-lightblue flex w-full items-center justify-between rounded-lg p-3">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="size-4 rounded-sm" />
          </li>
          {Array.from({ length: 8 }).map((_, index) => (
            <li
              className="flex w-full items-center justify-between rounded-lg p-3"
              key={index}
            >
              <Skeleton
                className={`h-5 ${index % 2 === 0 ? "w-24" : "w-32"}`}
              />
              <Skeleton className="size-4 rounded-sm" />
            </li>
          ))}
        </ul>
      </div>
      <span className="sr-only">İlçeler yükleniyor</span>
    </aside>
  );
}

export function HeaderLayoutWrapperLoader() {
  return (
    <div
      aria-label="Nöbetçi eczane sayfa başlığı yükleniyor"
      className="w-full"
      role="status"
    >
      <div aria-hidden="true">
        <section>
          <div className="mb-6 flex min-h-5 flex-wrap items-center gap-x-2 gap-y-2">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="size-3 rounded-sm" />
            <Skeleton className="h-3 w-28" />
            <Skeleton className="size-3 rounded-sm" />
            <Skeleton className="h-3 w-20" />
          </div>
        </section>

        <section>
          <div className="bg-lightblue container flex items-center justify-between gap-6 rounded-lg p-8!">
            <div className="inline-flex min-w-0 flex-1 items-center gap-4">
              <div className="flex shrink-0 flex-col items-center justify-center gap-2 rounded-lg bg-white px-10 py-4 shadow">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-8 w-7" />
              </div>

              <div className="ml-2 flex min-w-0 flex-1 flex-col gap-2">
                <Skeleton className="h-10 w-full max-w-xl" />
                <Skeleton className="h-6 w-full max-w-lg" />
                <div className="inline-flex items-center justify-start gap-2">
                  <Skeleton className="size-4 shrink-0 rounded-sm" />
                  <Skeleton className="h-5 w-12 shrink-0" />
                  <Skeleton className="h-5 w-44 max-w-full" />
                </div>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center justify-between gap-4 rounded-md border border-[#E2E9F0] bg-white px-4 py-4 shadow">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="size-4 rounded-sm" />
            </div>
          </div>
        </section>

        <section>
          <div className="bg-lightblue2 my-5 flex w-full items-center justify-start gap-2 rounded-xl p-4">
            <Skeleton className="size-4 shrink-0 rounded-full" />
            <Skeleton className="h-4 w-full max-w-4xl" />
          </div>
        </section>
      </div>
      <span className="sr-only">Nöbetçi eczane sayfa başlığı yükleniyor</span>
    </div>
  );
}

export function PharmacyItemLoader() {
  return (
    <article
      aria-label="Eczane yükleniyor"
      className="rounded-lg border border-gray-200 p-4"
      role="status"
    >
      <div aria-hidden="true">
        <div className="flex w-full items-center justify-start gap-4">
          <Skeleton className="size-[42px] shrink-0 rounded-xl" />
          <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-1">
            <Skeleton className="h-7 w-3/4 max-w-48" />
            <Skeleton className="mt-2 h-4 w-1/2 max-w-32" />
          </div>
        </div>

        <div className="mt-4 ml-1 flex items-start justify-start gap-2 border-b border-[#E2E9F0] pb-4">
          <Skeleton className="h-4 w-[13px] shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
            <Skeleton className="h-4 w-12" />
            <div className="w-full space-y-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        </div>

        <div className="mt-4 ml-2 flex items-center justify-start gap-2">
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="h-5 w-32" />
        </div>

        <div className="mt-4 ml-2 flex items-center justify-start gap-2">
          <Skeleton className="h-11 w-36 rounded-md" />
          <Skeleton className="h-11 w-32 rounded-md" />
        </div>
      </div>
      <span className="sr-only">Eczane yükleniyor</span>
    </article>
  );
}

export const PharmaciyListLoader = () => {
  return Array.from({ length: 8 }).map((_, index) => (
    <PharmacyItemLoader key={index} />
  ));
};

export function DateDayListLoader() {
  return (
    <div
      aria-label="Nöbet günleri yükleniyor"
      className="bg-lightblue mx-auto mt-4 inline-flex items-center justify-between gap-4 rounded-2xl border border-gray-300 p-3 max-md:w-full md:ml-0"
      role="status"
    >
      {["w-6", "w-10", "w-8"].map((titleWidth, index) => (
        <div
          aria-hidden="true"
          className={`flex flex-col items-center justify-center gap-1 rounded-xl bg-white px-6 py-2.5 text-xs font-bold max-lg:px-2`}
          key={`${titleWidth}_${index}`}
        >
          <Skeleton className={`h-4 ${titleWidth}`} />
          <Skeleton className="h-4 w-22" />
        </div>
      ))}
      <span className="sr-only">Nöbet günleri yükleniyor</span>
    </div>
  );
}
