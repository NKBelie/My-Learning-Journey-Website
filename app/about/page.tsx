import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "About Me",
  description: "A professional biography highlighting Belie NDAYISABA KAMARIZA's education, interests, strengths, and goals.",
};

const sections = [
  {
    title: "Skills",
    items: ["Frontend development", "Backend development", "UI/UX design", "Software testing", "Problem solving"],
  },
  {
    title: "Experience",
    items: ["Project-based learning", "Collaborative development", "Real-world implementation", "Continuous improvement"],
  },
  {
    title: "Education",
    items: ["BSc in Information Technology", "Specialization in Software Engineering", "Adventist University of Central Africa"],
  },
  {
    title: "Interests",
    items: ["Artificial Intelligence", "Cloud Computing", "Cybersecurity", "Mobile development", "Data analysis"],
  },
  {
    title: "Goals",
    items: ["Build impactful products", "Grow into a strong software engineer", "Contribute to valuable digital solutions"],
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-slate-50 py-16 sm:py-20">
      <Container className="space-y-10">
        <Card className="p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">About me</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            I’m a curious and ambitious Software Engineering student building a career through discipline, creativity, and practical experience.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            I hold a Bachelor of Science in Information Technology with a specialization in Software Engineering from Adventist University of Central Africa. I am passionate about turning ideas into meaningful applications and continuously improving my technical and problem-solving skills.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Let’s connect</Button>
            <Button href="/blog" variant="secondary">Read my blog</Button>
          </div>
        </Card>

        <SectionTitle
          eyebrow="Profile"
          title="What drives my learning and growth"
          description="I believe technology can solve meaningful problems when it is built thoughtfully, tested carefully, and designed for real people."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <Card key={section.title} className="p-7">
              <h2 className="text-xl font-semibold text-slate-900">{section.title}</h2>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                {section.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </main>
  );
}
