"use client";
import { useEffect, useState } from "react";
import CustomElement from "../base/custom-element";
import SearchIcon from "@/public/icons/search.svg";
import { cn } from "@/lib";

export default function CustomSearchInput({
  placeholder,
  delay = 500,
  onChange: customChange,
  firstVal,
  className,
}: {
  placeholder: string;
  delay: number;
  onChange?: (val: string) => void;
  firstVal: string;
  className?: string;
}) {
  const [value, setValue] = useState<string>(firstVal);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(firstVal);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      customChange?.(value);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, customChange, delay]);

  return (
    <CustomElement
      className={cn("relative inline-block", className && className)}
    >
      <CustomElement className="absolute top-[50%] left-4 -translate-y-1/2">
        <SearchIcon />
      </CustomElement>
      <CustomElement
        as="input"
        type="text"
        className="w-full min-w-50 rounded-lg border border-gray-400 px-4 py-3 pl-10 text-sm ring-0 focus-within:ring-0 focus-within:outline-0"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </CustomElement>
  );
}
