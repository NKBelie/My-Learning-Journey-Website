import type { Metadata } from "next";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Frontend Development",
  description: "A professional blog entry about frontend development topics like HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS.",
};

export default function FrontendBlogPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Frontend Development</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Frontend development is where I combine design thinking, user experience, and technical implementation. I am learning how to build interfaces that are both visually polished and easy to use.
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Core topics</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>HTML and CSS for structure and presentation.</li>
            <li>JavaScript and TypeScript for interactive logic.</li>
            <li>React and Next.js for scalable application development.</li>
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Design focus</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>Responsive layouts for mobile, tablet, and desktop.</li>
            <li>Tailwind CSS for consistent and maintainable styling.</li>
            <li>Accessible interfaces that support better usability.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
