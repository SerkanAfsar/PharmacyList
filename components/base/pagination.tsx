"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ReactPaginate from "react-paginate";
import ChevronRight from "@/public/icons/chevron-right.svg";

type PaginationProps = {
  rowCount: number;
};

export default function Pagination({ rowCount }: PaginationProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageCount = Math.ceil(rowCount / 8);
  const requestedPage = Number(searchParams.get("page") ?? 1);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, pageCount)
      : 1;

  if (pageCount <= 1) return null;

  const getPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `${pathname}?${params.toString()}`;
  };

  const linkClassName =
    "flex size-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E9F0] bg-white text-sm font-semibold text-text-primary transition-colors hover:border-primary hover:bg-lightblue hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <nav
      aria-label="Eczane listesi sayfaları"
      className="mt-6 flex w-full justify-end"
    >
      <ReactPaginate
        pageCount={pageCount}
        forcePage={currentPage - 1}
        onPageChange={({ selected }) => {
          if (selected + 1 !== currentPage) {
            router.push(getPageUrl(selected + 1));
          }
        }}
        hrefBuilder={getPageUrl}
        disableInitialCallback
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        previousLabel={
          <ChevronRight aria-hidden="true" className="rotate-180" />
        }
        nextLabel={<ChevronRight aria-hidden="true" />}
        previousAriaLabel="Önceki sayfa"
        nextAriaLabel="Sonraki sayfa"
        ariaLabelBuilder={(page) => `${page}. sayfa`}
        breakLabel="…"
        breakAriaLabels={{
          forward: "Sonraki sayfalara git",
          backward: "Önceki sayfalara git",
        }}
        containerClassName="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
        pageLinkClassName={linkClassName}
        previousLinkClassName={linkClassName}
        nextLinkClassName={linkClassName}
        breakLinkClassName={linkClassName}
        activeLinkClassName="border-primary! bg-primary! text-white!"
        disabledClassName="pointer-events-none opacity-40"
        renderOnZeroPageCount={null}
      />
    </nav>
  );
}
