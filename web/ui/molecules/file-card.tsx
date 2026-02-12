"use client";

import { ActionButton } from "@/ui/atoms/action-button";
import { StatusBadge } from "@/ui/atoms/status-badge";

interface FileCardProps {
  fileName: string;
  generatedUrl: string | undefined;
  busy: boolean;
  onGenerate: () => void;
}

export function FileCard({
  fileName,
  generatedUrl,
  busy,
  onGenerate,
}: FileCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="font-medium">{fileName}</p>
          <StatusBadge />
        </div>

        <ActionButton label="Generate Link" busy={busy} onPress={onGenerate} />
      </div>

      {generatedUrl && (
        <div className="mt-4">
          <a
            href={generatedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 text-sm hover:underline break-all"
          >
            {generatedUrl}
          </a>
        </div>
      )}
    </div>
  );
}
