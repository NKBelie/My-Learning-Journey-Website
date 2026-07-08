import type { Metadata } from "next";
import Button from "@/components/Button";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "My Learning Journey",
  description: "A personal website that shares my learning path, goals, and development interests.",
};

export default function HomePage() {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-violet-700 py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Welcome</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                I’m building my future through curiosity, code, and consistent growth.
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-blue-50/90">
                This site captures my learning journey across web, backend, and mobile development while highlighting the goals that continue to guide me.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/about">Learn more about me</Button>
                <Button href="/blog" variant="secondary" className="bg-white/10 text-white hover:bg-white/20">
                  Explore my blog
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur">
              <h2 className="text-xl font-semibold">What I’m focusing on</h2>
              <ul className="mt-4 space-y-3 text-sm text-blue-50/90">
                <li>• Mastering modern frontend practices with Next.js and Tailwind CSS.</li>
                <li>• Strengthening backend fundamentals through practical projects.</li>
                <li>• Building accessible, user-centered digital experiences.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Growth mindset</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Every project helps me sharpen my skills and turn ideas into useful solutions.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Hands-on learning</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                I enjoy building small features and learning by doing rather than only studying theory.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Long-term goals</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                My goal is to grow into a confident developer who creates meaningful products.
              </p>
            </article>
          </div>
        </Container>
      </section>
    </main>
  );
}
