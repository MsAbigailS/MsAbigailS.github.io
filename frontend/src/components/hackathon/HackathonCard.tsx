import { ArrowUpRight } from "lucide-react";
import type { Award } from "@/data/Awards.ts";
import { useAwards } from "@/hooks/useAwards.tsx";
import { useProjects } from "@/hooks/useProjects.tsx";

interface HackathonCardProps {
	readonly award: Award;
}

export const HackathonCard = (props: HackathonCardProps) => {
	const { awards } = useAwards();
	const { projects } = useProjects({ filter: "" });
	const project = projects.find((entry) => entry.title === props.award.project);
	const otherAwards = awards.filter(
		(award) =>
			award.project === props.award.project &&
			award.hackathon === props.award.hackathon &&
			award.name !== props.award.name,
	);

	const href = project?.showcaseUrl ?? project?.repositoryUrl;
	return (
		<article className="grid items-baseline gap-2 py-5 md:grid-cols-[1fr_1.25fr_11rem] md:gap-6 md:py-6">
			<h3 className="title text-2xl">
				{href ? (
					<a
						className="inline-flex items-center gap-2 hover:text-accent focus-visible:text-accent"
						href={href}
						target="_blank"
						rel="noopener noreferrer"
					>
						{props.award.project}
						<ArrowUpRight
							size={17}
							className="shrink-0 text-accent"
							aria-hidden="true"
						/>
					</a>
				) : (
					props.award.project
				)}
			</h3>
			<ul aria-label="Awards" className="grid gap-1 font-medium text-accent">
				{[props.award, ...otherAwards].map((award) => (
					<li key={award.name}>{award.name}</li>
				))}
			</ul>
			<p className="font-mono text-xs text-text-primary/75 md:text-right">
				{props.award.hackathon}
			</p>
		</article>
	);
};
