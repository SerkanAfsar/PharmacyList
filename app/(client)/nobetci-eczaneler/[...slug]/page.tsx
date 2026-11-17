import CustomElement from "@/components/base/custom-element";

export default async function Page({
  params,
  searchParams,
}: PageProps<"/nobetci-eczaneler/[...slug]">) {
  const { slug } = await params;
  return <CustomElement>{slug}</CustomElement>;
}
