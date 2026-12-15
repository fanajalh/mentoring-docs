import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DOC_PAGES, getDocBySlug } from "@/data/docs";
import { DocsShell } from "@/components/DocsShell";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return DOC_PAGES.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const doc = getDocBySlug(params.slug);
  if (!doc) {
    return { title: "Materi Tidak Ditemukan — Laravel PKL Docs" };
  }
  return {
    title: `${doc.title} — Laravel PKL Docs`,
    description: doc.summary,
  };
}

export default function DocDetailPage({ params }: PageProps) {
  const doc = getDocBySlug(params.slug);
  if (!doc) {
    notFound();
  }
  return <DocsShell doc={doc} />;
}
