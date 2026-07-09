import type { Metadata } from "next";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Backend Development",
  description: "A professional blog entry about backend development topics including Node.js, Spring Boot, REST APIs, databases, authentication, and security.",
};

export default function BackendBlogPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Backend Development</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Backend development is where I learn to build the systems that make applications functional, secure, and reliable. I enjoy understanding how data, logic, and user requests connect behind the scenes.
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Core concepts</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>Node.js and Spring Boot for building server-side services.</li>
            <li>REST APIs for structured communication between systems.</li>
            <li>Database design and management for real applications.</li>
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Security focus</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>Authentication and authorization best practices.</li>
            <li>Secure data handling and validation.</li>
            <li>Building applications with maintainability in mind.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
