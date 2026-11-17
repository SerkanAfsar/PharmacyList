import React, { Suspense } from "react";

import { cn } from "@/lib";
import CustomElement from "../base/custom-element";
import { SectionErrorBoundary } from ".";

interface Props<T extends React.ElementType> {
  title: string;
  fallback: React.ReactNode;
  className?: string;
  component: React.ReactNode;
  as?: T;
}

export default function AsyncSection<T extends React.ElementType>({
  fallback,
  component,
  title,
  as,
  className,
}: Props<T>) {
  return (
    <CustomElement
      as={as || "div"}
      aria-label={title}
      className={cn(className && className)}
    >
      <SectionErrorBoundary title={title}>
        <Suspense fallback={fallback}>{component}</Suspense>
      </SectionErrorBoundary>
    </CustomElement>
  );
}
