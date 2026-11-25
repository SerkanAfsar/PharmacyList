import { Suspense } from "react";
import CustomElement from "../base/custom-element";
import Info from "./info";
import Logo from "./logo";
import Menu from "./menu";

export default function Header() {
  return (
    <CustomElement as="header" className="block w-full">
      <CustomElement className="container my-6">
        <CustomElement className="flex w-full flex-row items-center justify-between rounded-lg border border-gray-200 px-4 py-4">
          <Logo />
          <Suspense>
            <Menu />
          </Suspense>
          <Info />
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
