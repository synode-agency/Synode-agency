"use client";

import { PageErreur } from "@/components/erreurs/page-erreur";

/* La page d'erreur des pages françaises (voir `PageErreur`). Elle ne couvre
   pas le layout racine lui-même : c'est `app/global-error.tsx`. */
export default function Erreur({ retry }: { error: unknown; retry: () => void }) {
  return <PageErreur locale="fr" retry={retry} />;
}
