import type { ComponentProps } from "react";

export function Skeleton({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={`animate-pulse rounded-md bg-[#E2E9F0] ${className}`}
      {...props}
    />
  );
}
