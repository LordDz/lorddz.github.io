import { createFileRoute, Link } from "@tanstack/react-router";
import { requestNpfFullscreenFromNav } from "#/components/npf/npf-fullscreen";

export const Route = createFileRoute("/npf/")({
	component: NpfHub,
	head: () => ({
		meta: [{ title: "NPF · LordDz" }],
	}),
});

function NpfHub() {
	return (
		<main className="page-wrap px-4 pb-12 pt-6">
			<section className="island-shell rise-in rounded-[2rem] px-6 py-10 sm:px-10 sm:py-12">
				<h1 className="display-title mb-4 max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-[var(--sea-ink)] sm:text-5xl">
					NPF
				</h1>
				<p className="mb-0 max-w-3xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
					Presentation, quiz och utskrifter.
				</p>
			</section>

			<section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				<Link
					to="/npf/presentation"
					onClick={requestNpfFullscreenFromNav}
					className="group island-shell rise-in block overflow-hidden rounded-[1.5rem] no-underline transition hover:shadow-lg"
				>
					<div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-strong)]">
						<div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#315b77_0%,#436f83_50%,#62a6a0_100%)]">
							<span className="text-5xl font-bold tracking-widest text-white/90">
								NPF
							</span>
						</div>
					</div>
					<div className="px-5 py-4">
						<h2 className="m-0 text-xl font-bold text-[var(--sea-ink)] group-hover:text-[var(--lagoon)]">
							Presentation
						</h2>
						<p className="mt-1 mb-0 text-sm text-[var(--sea-ink-soft)]">
							En presentation om NPF och vardagen.
						</p>
					</div>
				</Link>
				<a
					href={`${import.meta.env.BASE_URL}npf/adhd/`}
					className="group island-shell rise-in block overflow-hidden rounded-[1.5rem] no-underline transition hover:shadow-lg"
				>
					<div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-strong)]">
						<div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#3b6b61_0%,#729a8a_50%,#b6d2c8_100%)]">
							<span className="text-5xl font-bold tracking-widest text-white/90">
								Quiz
							</span>
						</div>
					</div>
					<div className="px-5 py-4">
						<h2 className="m-0 text-xl font-bold text-[var(--sea-ink)] group-hover:text-[var(--lagoon)]">
							Quiz
						</h2>
						<p className="mt-1 mb-0 text-sm text-[var(--sea-ink-soft)]">
							Välj ADHD, autism eller båda. Prova 10 frågor eller kör en längre
							omgång.
						</p>
					</div>
				</a>
				{(["kortversion", "langversion"] as const).map((file, i) => (
					<a
						key={file}
						href={`${import.meta.env.BASE_URL}npf/adhd/assets/${file}.pdf`}
						className="group island-shell rise-in block rounded-[1.5rem] p-5 no-underline transition hover:shadow-lg"
					>
						<p className="island-kicker mb-2">PDF · A4</p>
						<h2 className="m-0 text-xl font-bold text-[var(--sea-ink)] group-hover:text-[var(--lagoon)]">
							Skriv ut {i === 0 ? 20 : 52} frågor
						</h2>
						<p className="mt-1 mb-0 text-sm text-[var(--sea-ink-soft)]">
							ADHD och autism · Öppna PDF
						</p>
					</a>
				))}
			</section>
		</main>
	);
}
