import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Contact Me",
  description: "A professional contact page for collaboration, questions, and project conversations.",
};

const faqs = [
  { question: "What are you currently learning?", answer: "I’m strengthening my skills in full stack development, AI, cloud computing, and UI/UX design." },
  { question: "Are you open to collaboration?", answer: "Yes, I’m always open to learning opportunities, project discussions, and meaningful connections." },
  { question: "Where are you based?", answer: "I am currently based in Kigali, Rwanda." },
];

export default function ContactPage() {
  return (
    <main className="flex-1 bg-slate-50 py-16 sm:py-20">
      <Container className="space-y-8">
        <Card className="p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Contact</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">I would love to hear from you.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Whether you want to discuss a project, ask about my learning journey, or connect professionally, feel free to reach out.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="mailto:belie.kamariza@example.com">Email me</Button>
            <Button href="/blog" variant="secondary">Visit my blog</Button>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="p-8">
            <h2 className="text-xl font-semibold text-slate-900">Contact form</h2>
            <form className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">Name</label>
                <input id="name" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                <input id="email" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="you@example.com" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="message">Message</label>
                <textarea id="message" rows={5} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="Tell me about your idea or question." />
              </div>
              <Button className="w-full justify-center">Send message</Button>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-xl font-semibold text-slate-900">Direct contact</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                <li>📧 belie.kamariza@example.com</li>
                <li>💼 LinkedIn: linkedin.com/in/belie-kamariza</li>
                <li>💻 GitHub: github.com/belie-kamariza</li>
                <li>📍 Kigali, Rwanda</li>
              </ul>
            </Card>

            <Card className="p-8">
              <SectionTitle
                eyebrow="FAQ"
                title="Frequently asked questions"
                description="A quick overview of what I’m learning and how I like to connect."
              />
              <div className="mt-6 space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold text-slate-900">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </main>
  );
}
