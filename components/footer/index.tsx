import { Suspense } from "react";
import CustomElement from "../base/custom-element";
import FooterAbout from "./footer-about";
import FooterBottom from "./footer-bottom";
import FooterInfo from "./footer-info";
import FooterNav from "./footer-nav";

export default function Footer() {
  return (
    <CustomElement
      as="footer"
      className="bg-lightblue mt-auto block w-full pt-12"
    >
      <CustomElement
        as="section"
        className="container flex! w-full flex-col items-start justify-between gap-4 lg:flex-row"
      >
        <FooterAbout />
        <FooterNav />
        <FooterInfo />
      </CustomElement>
      <Suspense>
        <FooterBottom />
      </Suspense>
    </CustomElement>
  );
}
