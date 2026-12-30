import {
	ArrowUpRight,
	CircleCheck,
	Eye,
	SquareTerminal,
	Trophy,
} from "lucide-react";
import { Card } from "@/components/Card.tsx";
import type { Project } from "@/data/Projects.ts";
import { useAwards } from "@/hooks/useAwards.tsx";

export const ProjectCard = (props: { project: Project }) => {
	const { awards } = useAwards();
	const recognition = awards.filter(
		(award) => award.project === props.project.title,
	);
	return (
		<article className="flex min-w-0 flex-col *:grow">
			<Card variant="spotlight" size="md" shape="wide" orientation="landscape">
				<header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
					<span className="inline-flex items-center gap-2 rounded-full bg-tertiary px-3 py-1 font-serif text-sm font-medium text-accent">
						<span
							aria-hidden="true"
							className="size-2 rounded-full bg-current"
						/>
						{props.project.status}
					</span>
					<span className="font-mono text-xs text-text-primary/80">
						{props.project.context}
					</span>
				</header>
				{props.project.previews !== undefined && (
					<div className="flex aspect-[2/1] items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-br from-[#35425b] to-[#171b23] p-3">
						{props.project.previews.map((image) => (
							<img
								key={image.file}
								loading="lazy"
								className="h-full min-w-0 rounded-md object-contain shadow-lg"
								src={`/${image.file}`}
								alt={image.alt}
							/>
						))}
					</div>
				)}

				<div>
					<h3 className="title text-3xl">
						<a
							href={props.project.showcaseUrl ?? props.project.repositoryUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-baseline justify-between gap-4 hover:text-accent"
						>
							{props.project.title}
							<ArrowUpRight
								aria-hidden="true"
								className="size-6 shrink-0 self-center text-text-primary/80 group-hover:text-accent"
							/>
						</a>
					</h3>
					{recognition.map(({ name }) => (
						<p
							key={name}
							className="mt-2 flex items-start gap-2 text-sm font-semibold text-accent"
						>
							<Trophy aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
							{name}
						</p>
					))}
					<p className="mt-2 text-base leading-relaxed text-text-primary/85">
						{props.project.summary}
					</p>
				</div>

				<ul className="space-y-2 text-base leading-relaxed text-text-primary/85">
					{props.project.highlights.map((highlight) => (
						<li key={highlight} className="flex items-start gap-3">
							<CircleCheck
								aria-hidden="true"
								className="mt-1 size-4 shrink-0 text-accent"
							/>
							{highlight}
						</li>
					))}
				</ul>

				<ul
					aria-label="Technologies"
					className="mt-auto flex flex-wrap gap-2 border-t border-text-primary/10 pt-5"
				>
					{props.project.techstack.map((technology) => (
						<li
							key={technology}
							className="rounded bg-text-primary/[0.07] px-2.5 py-0.5 font-serif text-sm text-text-primary/85"
						>
							{technology}
						</li>
					))}
				</ul>

				<footer className="flex items-center justify-between gap-4">
					<a
						href={props.project.showcaseUrl ?? props.project.repositoryUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 font-serif font-semibold text-accent hover:underline"
					>
						{props.project.showcaseUrl ? "View on Devpost" : "View on GitHub"}
						<Eye aria-hidden="true" className="size-4" />
					</a>
					{props.project.showcaseUrl !== undefined &&
						props.project.repositoryUrl !== undefined && (
							<a
								href={props.project.repositoryUrl}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`View source code for ${props.project.title} on GitHub`}
								className="inline-flex size-9 items-center justify-center rounded text-text-primary/80 hover:text-accent"
							>
								<SquareTerminal aria-hidden="true" className="size-5" />
							</a>
						)}
				</footer>
			</Card>
		</article>
	);
};
