import CustomElement from "../base/custom-element";
import CustomBreadCrumb, {
  CustomBreadCrumbProps,
} from "../ui/custom-breadcrumb";

export default function LayoutBreadCrumb({
  title,
  items,
}: CustomBreadCrumbProps) {
  return (
    <CustomElement as="section">
      <CustomElement className="mb-6 flex items-start justify-start">
        <CustomBreadCrumb title={title} items={items} />
      </CustomElement>
    </CustomElement>
  );
}
