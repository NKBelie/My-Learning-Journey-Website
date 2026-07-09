import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import SkillCard from "@/components/SkillCard";
import TechnologyCard from "@/components/TechnologyCard";

export const metadata: Metadata = {
  title: "My Learning Journey",
  description: "A professional portfolio website for Belie NDAYISABA KAMARIZA's learning journey and technical growth.",
};

const skills = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "Tailwind CSS", "React", "Next.js"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Programming",
    items: ["Java", "JavaScript", "TypeScript", "Python", "C"],
  },
  {
    title: "Tools & Practices",
    items: ["Git", "GitHub", "Docker", "Postman", "Agile Development"],
  },
];

const technologies = [
  { name: "Next.js", description: "Building modern, responsive web applications with the App Router." },
  { name: "Tailwind CSS", description: "Creating polished, accessible user interfaces with consistent styling." },
  { name: "Spring Boot", description: "Developing reliable backend services and APIs." },
  { name: "PostgreSQL", description: "Designing and querying relational data with confidence." },
  { name: "Docker", description: "Packaging and running projects in consistent development environments." },
  { name: "Figma", description: "Turning ideas into thoughtful user experiences and prototypes." },
];

const journeySteps = [
  "Started software development with curiosity and determination",
  "Learning frontend technologies and user-centered design",
  "Building strong backend fundamentals and scalable systems",
  "Creating full-stack projects with real-world impact",
  "Exploring AI and cloud-based solutions",
  "Preparing for long-term goals in software engineering",
];

export default function HomePage() {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-blue-700 py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-100">Software Engineer in Training</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Hi, I’m Belie NDAYISABA KAMARIZA.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50/90">
                I’m an aspiring Software Engineer with a BSc in Information Technology, passionate about full stack development, AI, cloud computing, UI/UX, and building solutions that matter.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/about">Discover my story</Button>
                <Button href="/blog" variant="secondary" className="bg-white/10 text-white hover:bg-white/20">
                  Read my blog
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-blue-50/90">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">Full Stack Web Development</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">Artificial Intelligence</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">Cloud Computing</span>
              </div>
            </div>

            <Card className="border-white/20 bg-white/10 p-8 text-white shadow-none">
              <h2 className="text-xl font-semibold">Today I’m focusing on</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-blue-50/90">
                <li>• Building polished web applications with Next.js and TypeScript.</li>
                <li>• Deepening my understanding of software engineering principles.</li>
                <li>• Creating thoughtful, user-centered digital experiences.</li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionTitle
            eyebrow="My skills"
            title="Skills shaped by curiosity and hands-on learning"
            description="I am building a strong foundation in software engineering through modern tools, best practices, and practical projects."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {skills.map((skill) => (
              <SkillCard key={skill.title} title={skill.title} items={skill.items} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-100 py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionTitle
            eyebrow="Learning journey"
            title="A path of growth, consistency, and ambition"
            description="Every milestone has strengthened my ability to learn, build, and adapt in a fast-changing tech world."
          />
          <Card className="p-8">
            <ol className="space-y-4">
              {journeySteps.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-7 text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </Card>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionTitle
            eyebrow="Featured technologies"
            title="Tools I’m learning and using with intention"
            description="These technologies support the way I build, test, and improve my projects."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {technologies.map((technology) => (
              <TechnologyCard key={technology.name} name={technology.name} description={technology.description} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
