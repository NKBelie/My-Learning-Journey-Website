import type { Metadata } from "next";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Mobile Development",
  description: "A professional blog entry about mobile development topics including Android, Flutter, React Native, mobile UI design, and API integration.",
};

export default function MobileBlogPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-slate-900">Mobile Development</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Mobile development is a great way to combine product thinking with technical execution. I am exploring how to create apps that feel intuitive, fast, and visually strong on smaller screens.
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Platforms to explore</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>Android development fundamentals.</li>
            <li>Flutter and React Native as cross-platform tools.</li>
            <li>Mobile UI design principles for clarity and usability.</li>
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Practical focus</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-600">
            <li>Seamless API integration for dynamic app experiences.</li>
            <li>Performance awareness for smooth app behavior.</li>
            <li>Designing features that stay simple and useful.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
