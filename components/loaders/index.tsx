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
    <CustomElement className="mt-5 grid w-full gap-4 xl:grid-cols-5">
      {Array.from({ length: 81 }).map((_, index) => {
        return <CityItemLoader key={index} />;
      })}
    </CustomElement>
  );
};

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
            <Skeleton className="-mt-1 h-4 w-1/2 max-w-32" />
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
