import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-slate-50 py-20">
      <Container>
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">404</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">Page not found</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
            The page you are looking for does not exist. Return to the homepage and continue exploring my learning journey.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              Go home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
