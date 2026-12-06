import { createFileRoute, Link } from "@tanstack/react-router";
import GameCarousel from "#/components/portfolio/GameCarousel";
import ModProjectCards from "#/components/portfolio/ModProjectCards";
import SupportBar from "#/components/portfolio/SupportBar";
import { rtsEngineeringCase as study } from "#/data/portfolio";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<>
			<SupportBar />
			<main className="page-wrap px-4 pb-12 pt-6">
				<section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-4 py-10 motion-reduce:animate-none! sm:px-10 sm:py-12">
					<div className="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.35),transparent_68%)]" />
					<div className="pointer-events-none absolute -bottom-24 -right-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.2),transparent_70%)]" />
					<p className="island-kicker mb-3">David Zetterdahl · LordDz</p>
					<h1 className="display-title mb-4 max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-[var(--sea-ink)] sm:text-5xl">
						Software engineer & independent game developer
					</h1>
					<p className="mb-6 max-w-2xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
						I build frontend software, RTS campaigns, Source episodes, and jam
						games. Lately I&apos;ve been using my Unity RTS to see what coding
						agents can do with clear requirements, reproducible benchmarks, and
						automated tests.
					</p>
					<div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-5 sm:p-6">
						<h2 className="m-0 text-lg font-semibold text-[var(--sea-ink)]">
							{study.title}
						</h2>
						<Link
							to="/about"
							hash={study.id}
							className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-[var(--palm)] underline hover:text-[var(--sea-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--palm)]"
						>
							Read the RTS engineering case study
							<span aria-hidden="true">→</span>
						</Link>
					</div>
				</section>

				<div className="mt-10 space-y-10">
					<GameCarousel />
					<ModProjectCards />
				</div>
			</main>
		</>
	);
}
