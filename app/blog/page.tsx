import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return <BlogPageClient />;
}
