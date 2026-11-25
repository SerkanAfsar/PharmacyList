import { cn } from "@/lib";
import Link from "next/link";
import React from "react";
import CustomElement from "../base/custom-element";

type CustomLinkButtonProps = {
  title: string;
  url: string;
  icon: React.ReactNode;
  type: "normal" | "outlined" | "light";
  className?: string;
} & Omit<
  React.ComponentProps<typeof Link>,
  "title" | "url" | "className" | "href"
>;

export default function CustomLinkButton({
  icon,
  title,
  url,
  type,
  className,
  ...rest
}: CustomLinkButtonProps) {
  return (
    <Link
      {...rest}
      href={url}
      className={cn(
        "flex items-center justify-between gap-4 rounded-md px-4 py-4 text-sm shadow",
        type === "normal" && "bg-primary text-white",
        type === "outlined" && "border border-[#E2E9F0] bg-white",
        className && className,
      )}
    >
      <CustomElement as="span">{title}</CustomElement>
      {icon}
    </Link>
  );
}
