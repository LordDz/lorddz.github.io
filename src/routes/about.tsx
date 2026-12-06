import { createFileRoute } from "@tanstack/react-router";
import RtsEngineeringCase from "#/components/portfolio/RtsEngineeringCase";

export const Route = createFileRoute("/about")({
	component: About,
});

function About() {
	return (
		<main className="page-wrap space-y-6 px-4 py-8 sm:py-12">
			<section className="island-shell rounded-2xl p-4 sm:p-8">
				<p className="island-kicker mb-2">About</p>
				<h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
					Hi, I&apos;m David (LordDz)
				</h1>
				<p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
					I&apos;m a software engineer and independent game developer based in
					Gothenburg, Sweden. I work in frontend development and spend my spare
					time building an RTS, profiling its simulation, and seeing how far I
					can take automated testing with coding agents. I&apos;ve also built
					co-op campaigns, Source mods, and small jam games.
				</p>
			</section>
			<RtsEngineeringCase />
		</main>
	);
}
