import type { Metadata } from "next";
import { StorybookShell } from "@/components/storybook";

export const metadata: Metadata = {
  title: "Component Storybook | Fast E-Contract Dashboard",
  description: "Interactive component catalog, playground, and design system showcase for the Fast E-Contract dashboard.",
};

export default function StorybookPage() {
  return <StorybookShell />;
}
