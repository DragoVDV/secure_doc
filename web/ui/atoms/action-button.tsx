"use client";

interface ActionButtonProps {
  label: string;
  busy: boolean;
  onPress: () => void;
}

export function ActionButton({ label, busy, onPress }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      disabled={busy}
      aria-busy={busy}
      className="rounded-xl bg-white text-black px-4 py-2 text-sm font-medium disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    >
      {busy ? "Generating..." : label}
    </button>
  );
}
