"use client";

import { useRouter } from "next/navigation";
import { NAVIGATION } from "@/shared/config/navigation";

interface DocRevealProps {
  title: string;
}

export function DocReveal({ title }: DocRevealProps) {
  const router = useRouter();

  return (
    <h2 className="text-xl text-white text-center mt-10">
      <button
        onClick={() => router.push(NAVIGATION.root)}
        className="underline text-white mr-2 text-lg"
      >
        Back
      </button>
      {"\uD83D\uDD12"} You are now securely viewing:{" "}
      <span className="text-emerald-400 font-semibold">{title}</span>
    </h2>
  );
}
