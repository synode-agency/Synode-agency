import type { Metadata } from "next";
import { pageMetadata, withBrand } from "@/lib/seo";
import { PageLegale } from "@/components/legal/page-legale";
import { ROUTES, getContent } from "@/content";

const c = getContent("en").legal;

export const metadata: Metadata = pageMetadata({ locale: "en", route: ROUTES.legalNotice, title: withBrand(c.noticeTitle), description: c.noticeDescription });

export default function Page() {
  return <PageLegale locale="en" kind="notice" />;
}
