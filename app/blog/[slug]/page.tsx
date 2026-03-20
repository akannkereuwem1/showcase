import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return { title: post?.title ?? "Post" };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "64px 24px" }}>
        <Link href="/blog" style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--green-mid)", textDecoration: "none", display: "inline-block", marginBottom: "32px" }}>
          ← back to writing
        </Link>

        <div style={{ marginBottom: "12px", display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--green-mid)", border: "1px solid var(--border-mid)", padding: "2px 8px", borderRadius: "3px", textTransform: "uppercase" }}>{post.category}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>{post.readTime}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {post.date ? new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
          </span>
        </div>

        <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--text-bright)", lineHeight: 1.15, marginBottom: "16px" }}>
          {post.title}
        </h1>
        <p style={{ color: "var(--text-dim)", fontSize: "1.05rem", marginBottom: "48px", lineHeight: 1.6 }}>{post.description}</p>

        <div className="divider" style={{ marginBottom: "48px" }} />

        <article className="prose-green" style={{ fontSize: "0.97rem", lineHeight: 1.8 }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeHighlight]}>{post.content ?? ""}</ReactMarkdown>
        </article>

        <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid var(--border)", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {post.tags.map(tag => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
