"use client";

import { FILE_CATALOG } from "@/shared/config/file-catalog";
import { useLinkCreator } from "@/features/link-generator/use-link-creator";
import { PageShell } from "@/ui/layouts/page-shell";
import { FileCard } from "@/ui/molecules/file-card";

export default function DashboardPage() {
  const { generatedUrls, activeFile, error, requestNewLink } = useLinkCreator();

  return (
    <PageShell>
      {error && (
        <p className="text-red-400 text-sm mb-4">{error}</p>
      )}
      <div className="space-y-6">
        {FILE_CATALOG.map((fileName) => (
          <FileCard
            key={fileName}
            fileName={fileName}
            generatedUrl={generatedUrls[fileName]}
            busy={activeFile === fileName}
            onGenerate={() => requestNewLink(fileName)}
          />
        ))}
      </div>
    </PageShell>
  );
}
