import CustomElement from "@/components/base/custom-element";
import CustomBreadCrumb from "@/components/ui/custom-breadcrumb";
import ContactForm from "./contact-form";
import ContactInfo from "./contact-info";

export default function Contact() {
  return (
    <>
      <CustomBreadCrumb title="İletişim" />
      <CustomElement className="mt-4 mb-14 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        <ContactInfo />
        <ContactForm />
      </CustomElement>
    </>
  );
}
