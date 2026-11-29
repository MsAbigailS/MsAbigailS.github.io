import { Card } from "@/components/Card.tsx";
import type { Award } from "@/data/Awards.ts";
import { useProjects } from "@/hooks/useProjects.tsx";

interface HackathonCardProps {
	readonly hackathon: string;
	readonly awards: readonly Award[];
}

export const HackathonCard = (props: HackathonCardProps) => {
	const { projects } = useProjects({ filter: "" });
	const awardsByProject = Map.groupBy(props.awards, (award) => award.project);

	return (
		<Card
			variant="primary"
			size="md"
			shape="wide"
			orientation="landscape"
			header={
				<h3 className="title text-2xl leading-tight">{props.hackathon}</h3>
			}
		>
			{Array.from(awardsByProject, ([title, awards]) => {
				const project = projects.find((entry) => entry.title === title);

				return (
					<div key={title} className="flex flex-col gap-3">
						<h4 className="title text-xl leading-tight">{title}</h4>
						<ul aria-label="Awards" className="flex flex-wrap gap-1.5">
							{awards.map((award) => (
								<li
									key={award.name}
									className="rounded-2xl bg-tertiary px-3 py-1 font-serif text-sm font-medium text-accent"
								>
									{award.name}
								</li>
							))}
						</ul>
						{project && (
							<>
								<p className="text-base leading-relaxed text-text-primary/85">
									{project.summary}
								</p>
								<ul
									aria-label="Technologies"
									className="flex flex-wrap gap-1.5"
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
							</>
						)}
					</div>
				);
			})}
		</Card>
	);
};
