import type { Metadata } from "next";
import { AppShell } from "@/features/app-shell/AppShell";

export const metadata: Metadata = {
  title: "Word Trails | A kinder crossword for curious kids",
  description:
    "Offline-first crossword and word-finding games for ages 6–12, with clues, definitions, rewards, and parent-visible learning insights.",
};

export default function Home() {
  return <AppShell />;
}
