import { rtsEngineeringCase as study } from "#/data/portfolio";

export default function RtsEngineeringCase() {
	return (
		<section
			id={study.id}
			aria-labelledby="rts-engineering-title"
			className="island-shell scroll-mt-32 rounded-2xl p-4 sm:p-8"
		>
			<p className="island-kicker mb-2">Engineering case study</p>
			<h2
				id="rts-engineering-title"
				className="display-title mb-3 text-3xl font-bold text-[var(--sea-ink)] sm:text-4xl"
			>
				{study.title}
			</h2>
			<p className="max-w-3xl leading-relaxed text-[var(--sea-ink-soft)]">
				{study.summary}
			</p>
			<ul
				aria-label="Technologies and tools"
				className="mt-4 flex flex-wrap gap-2"
			>
				{study.technologies.map((technology) => (
					<li
						key={technology}
						className="rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1 text-sm font-semibold text-[var(--sea-ink)]"
					>
						{technology}
					</li>
				))}
			</ul>

			<h3 className="display-title mt-8 mb-2 text-2xl font-bold">
				Simulation architecture
			</h3>
			<p className="max-w-3xl leading-relaxed text-[var(--sea-ink-soft)]">
				{study.architecture}
			</p>

			<h3 className="display-title mt-8 mb-3 text-2xl font-bold">
				Measured results
			</h3>
			<dl className="grid gap-3 sm:grid-cols-2">
				{study.metrics.map(({ label, value, detail }) => (
					<div
						key={label}
						className="rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] p-4 sm:p-5"
					>
						<dt className="font-semibold text-[var(--sea-ink)]">{label}</dt>
						<dd>
							<div className="display-title mt-1 text-2xl font-bold text-[var(--palm)] tabular-nums sm:text-3xl">
								{value}
							</div>
							<p className="mt-2 text-sm leading-relaxed text-[var(--sea-ink-soft)]">
								{detail}
							</p>
						</dd>
					</div>
				))}
			</dl>
			<p className="mt-4 border-s-2 border-[var(--palm)] ps-3 text-sm leading-relaxed text-[var(--sea-ink-soft)]">
				{study.benchmarkScope}
			</p>

			<h3 className="display-title mt-8 mb-2 text-2xl font-bold">
				Agentic development lifecycle
			</h3>
			<p className="max-w-3xl leading-relaxed text-[var(--sea-ink-soft)]">
				{study.workflowIntro}
			</p>
			<ol
				className="mt-4 grid list-decimal rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] p-4 lg:grid-cols-5"
				aria-label="Agent workflow steps"
			>
				{study.workflow.map(({ title, detail }, index) => (
					<li
						key={title}
						className="relative grid grid-cols-[2rem_1fr] items-start gap-3 pb-4 before:absolute before:inset-s-4 before:top-8 before:bottom-0 before:border-s before:border-[var(--chip-line)] last:pb-0 last:before:hidden lg:block lg:pe-3 lg:pb-0 lg:before:inset-s-8 lg:before:inset-e-0 lg:before:top-4 lg:before:bottom-auto lg:before:border-s-0 lg:before:border-t"
					>
						<span
							aria-hidden="true"
							className="relative grid size-8 place-items-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] text-sm font-bold text-[var(--palm)]"
						>
							{index + 1}
						</span>
						<div className="lg:mt-3">
							<h4 className="font-bold text-[var(--sea-ink)]">{title}</h4>
							<p className="text-sm leading-relaxed text-[var(--sea-ink-soft)]">
								{detail}
							</p>
						</div>
					</li>
				))}
			</ol>
		</section>
	);
}
