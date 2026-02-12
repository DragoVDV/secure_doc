"use client";

import { useDocumentRetriever } from "@/features/doc-viewer/use-document-retriever";
import { RequestPhase } from "@/shared/models/request-phase";
import { LoadingIndicator } from "@/ui/feedback/loading-indicator";
import { ErrorNotice } from "@/ui/feedback/error-notice";
import { DocReveal } from "@/ui/feedback/doc-reveal";

export default function SecureAccessPage({
  params,
}: {
  params: { token: string };
}) {
  const { phase, resolvedTitle } = useDocumentRetriever(params.token);

  if (phase === RequestPhase.Pending) return <LoadingIndicator />;
  if (phase === RequestPhase.Failed) return <ErrorNotice />;

  return <DocReveal title={resolvedTitle} />;
}
