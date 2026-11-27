"use client";
import { useState, Suspense } from "react";
import CustomElement from "../base/custom-element";
import Info from "./info";
import Logo from "./logo";
import Menu from "./menu";
import AsideMenu from "./aside-menu";
import List from "@/public/icons/list.svg";

export default function Header() {
  const [opened, setOpened] = useState<boolean>(false);
  return (
    <CustomElement as="header" className="block w-full">
      <CustomElement className="container my-6">
        <CustomElement className="flex w-full flex-row items-center justify-between rounded-lg border border-gray-200 px-4 py-4">
          <Logo />
          <Suspense>
            <Menu />
          </Suspense>
          <Info />
          <CustomElement className="lg:hidden" onClick={() => setOpened(true)}>
            <List />
          </CustomElement>
          <Suspense>
            <AsideMenu opened={opened} setOpened={setOpened} />
          </Suspense>
        </CustomElement>
      </CustomElement>
    </CustomElement>
  );
}
