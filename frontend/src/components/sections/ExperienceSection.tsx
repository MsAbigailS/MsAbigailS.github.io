import { ExperienceCard } from "@/components/experience/ExperienceCard.tsx";
import { Section } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useExperiences } from "@/hooks/useExperience.tsx";

export const ExperienceSection = (props: { index?: number }) => {
	const { experience } = useExperiences();
	return (
		<Section
			id={sectionIds.Experience}
			title="Experience"
			subtitle="Career"
			index={props.index}
		>
			<div className="divide-y divide-text-primary/15 border-y border-text-primary/15">
				{[...experience.startup, ...experience.traditional].map((entry) => (
					<ExperienceCard key={entry.company.name} experience={entry} />
				))}
			</div>
		</Section>
	);
};
