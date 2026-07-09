import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Learning Blog",
  description: "A professional blog covering my learning paths in frontend, backend, and mobile development.",
};

const blogPaths = [
  {
    title: "Frontend Development",
    description: "Exploring HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS to build polished interfaces.",
    href: "/blog/frontend",
  },
  {
    title: "Backend Development",
    description: "Learning Node.js, Spring Boot, APIs, databases, authentication, and security practices.",
    href: "/blog/backend",
  },
  {
    title: "Mobile Development",
    description: "Studying Android, Flutter, React Native, mobile UX, and API integration for modern apps.",
    href: "/blog/mobile",
  },
];

export default function BlogOverviewPage() {
  return (
    <section className="space-y-6">
      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Welcome to my learning blog</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          This blog documents my growth as a developer, sharing what I am learning, the challenges I’m solving, and the skills I am strengthening through practical experience.
        </p>
        <div className="mt-5">
          <Button href="/blog/frontend">Explore frontend</Button>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        {blogPaths.map((path) => (
          <Card key={path.title} className="p-6">
            <h3 className="text-lg font-semibold text-slate-900">{path.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{path.description}</p>
            <div className="mt-5">
              <Button href={path.href} variant="secondary">Read more</Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
