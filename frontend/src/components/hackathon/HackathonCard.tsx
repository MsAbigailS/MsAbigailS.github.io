import { Card } from "@/components/Card.tsx";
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

	return (
		<Card
			variant="spotlight"
			size="md"
			shape="wide"
			orientation="landscape"
			header={
				<div className="flex items-start justify-between gap-3 font-serif text-sm font-medium leading-tight">
					<ul aria-label="Awards" className="flex flex-wrap gap-1.5">
						{[props.award, ...otherAwards].map((award) => (
							<li
								key={award.name}
								className="rounded-2xl bg-tertiary px-3 py-1 text-accent"
							>
								{award.name}
							</li>
						))}
					</ul>
					<span className="pt-1 text-right text-text-primary/85">
						{props.award.hackathon}
					</span>
				</div>
			}
			footer={
				project && (
					<ul
						aria-label="Technologies"
						className="mt-auto flex flex-wrap gap-1.5"
					>
						{project.techstack.slice(0, 2).map((technology) => (
							<li
								key={technology}
								className="rounded bg-text-primary/[0.07] px-2 py-0.5 font-serif text-sm font-medium text-text-primary/85"
							>
								{technology}
							</li>
						))}
					</ul>
				)
			}
		>
			<div>
				<h3 className="title text-2xl leading-tight">{props.award.project}</h3>
				{project && (
					<p className="mt-2 text-base leading-relaxed text-text-primary/85">
						{project.summary}
					</p>
				)}
			</div>
		</Card>
	);
};
