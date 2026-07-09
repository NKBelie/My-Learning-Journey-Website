import type { Metadata } from "next";
import type { ReactNode } from "react";
import BlogHeader from "@/components/BlogHeader";
import BlogSidebar from "@/components/BlogSidebar";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: {
    default: "Learning Blog",
    template: "%s | Learning Blog",
  },
  description: "A nested blog layout for sharing my journey across frontend, backend, and mobile topics.",
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 bg-slate-50 py-10 sm:py-14">
      <Container className="space-y-8">
        <BlogHeader />
        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <BlogSidebar />
          <div className="space-y-6">{children}</div>
        </div>
      </Container>
    </main>
  );
}
