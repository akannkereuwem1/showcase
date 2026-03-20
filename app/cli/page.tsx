import type { Metadata } from "next";
import CLIPageClient from "./CLIPageClient";

export const metadata: Metadata = { title: "CLI" };

export default function CLIPage() {
  return <CLIPageClient />;
}
