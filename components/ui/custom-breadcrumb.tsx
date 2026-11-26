import { cn } from "@/lib/utils";
import ChevronRight from "@/public/icons/chevron-right.svg";
import Link from "next/link";
import { Fragment, type ComponentProps } from "react";

export type CustomBreadCrumbProps = {
  title: string;
  items?: { title: string; url: string }[];
};

function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav aria-label="Sayfa yolu" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "text-text-primary flex flex-wrap items-center gap-x-2 gap-y-2 text-xs leading-5 wrap-break-word",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex min-w-0 items-center", className)}
      {...props}
    />
  );
}

function BreadcrumbLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="breadcrumb-link"
      className={cn(
        "hover:text-primary focus-visible:outline-primary rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("text-primary font-semibold", className)}
      {...props}
    />
  );
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center", className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

export default function CustomBreadCrumb({
  items,
  title,
}: CustomBreadCrumbProps) {
  return (
    <Breadcrumb className="flex w-full justify-center text-center md:justify-start">
      <BreadcrumbList className="text-[14px]">
        <BreadcrumbItem>
          <BreadcrumbLink title="Anasayfa" href={"/"}>
            Anasayfa
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {items?.map((item) => (
          <Fragment key={`${item.url}-${item.title}`}>
            <BreadcrumbItem>
              <BreadcrumbLink title={item.title} href={item.url}>
                {item.title}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
