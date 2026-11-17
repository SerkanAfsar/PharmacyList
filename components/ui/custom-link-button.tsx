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
};
export default function CustomLinkButton({
  icon,
  title,
  url,
  type,
  className,
}: CustomLinkButtonProps) {
  return (
    <Link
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
