"use client";

import { PageErreur } from "@/components/erreurs/page-erreur";

/* La page d'erreur des pages anglaises (voir `PageErreur`). */
export default function Erreur({ retry }: { error: unknown; retry: () => void }) {
  return <PageErreur locale="en" retry={retry} />;
}
