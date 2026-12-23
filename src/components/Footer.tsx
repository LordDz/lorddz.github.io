import { supportLinks } from "./portfolio/supportLinks";

const socialLinks = [
	{
		label: "YouTube",
		href: "https://www.youtube.com/@davidawesome4569",
		path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z",
	},
	{
		label: "Discord",
		href: "https://discord.gg/ZU4dXdz",
		path: "M20.3 4.4a19.8 19.8 0 0 0-4.9-1.6l-.6 1.3a18 18 0 0 0-5.6 0l-.6-1.3a19.8 19.8 0 0 0-4.9 1.6C.6 9 .2 13.4.9 17.8a20 20 0 0 0 6 3l1.2-2a13 13 0 0 1-1.9-.9l.5-.4a14.4 14.4 0 0 0 10.6 0l.5.4a13 13 0 0 1-1.9.9l1.2 2a20 20 0 0 0 6-3C24 12.7 22.8 8.3 20.3 4.4ZM8.1 15.1c-1 0-1.8-1-1.8-2.2s.8-2.2 1.8-2.2 1.8 1 1.8 2.2-.8 2.2-1.8 2.2Zm7.8 0c-1 0-1.8-1-1.8-2.2s.8-2.2 1.8-2.2 1.8 1 1.8 2.2-.8 2.2-1.8 2.2Z",
	},
	{
		...supportLinks[0],
		path: "M24 7.7C24 2.9 20.2 0 15.4 0 8.2 0 0 4.7 0 13c0 3.6 1.7 11 6.4 11 4 0 5.4-5.1 7.9-7.7C17.9 12.6 24 13.7 24 7.7Z",
	},
	{
		...supportLinks[1],
		path: "M7 1h10l1 3h2v3h-1l-2 15a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 7H4V4h2l1-3Zm1.5 2L8 4h8l-.5-1h-7ZM7 7l.5 4h9L17 7H7Zm5 7c-1.5-2-5 0-2 3l2 2 2-2c3-3-.5-5-2-3Z",
	},
];

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-20 border-t border-[var(--line)] px-4 pb-14 pt-10 text-[var(--sea-ink-soft)]">
			<div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
				<p className="m-0 text-sm">&copy; {year} David Zetterdahl (LordDz)</p>
				<p className="island-kicker m-0">Gothenburg · Sweden</p>
			</div>
			<div className="mt-6 flex flex-wrap justify-center gap-3">
				{socialLinks.map(({ label, href, path }) => (
					<a
						key={href}
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={label}
						title={label}
						className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--sea-ink)] transition hover:bg-[var(--link-bg-hover)] hover:text-[var(--lagoon)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lagoon)]"
					>
						<svg
							aria-hidden="true"
							width="23"
							height="23"
							viewBox="0 0 24 24"
							fill="currentColor"
						>
							<path d={path} fillRule="evenodd" />
						</svg>
					</a>
				))}
			</div>
		</footer>
	);
}
