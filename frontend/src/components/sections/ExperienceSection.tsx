import { ExperienceCard } from "@/components/experience/ExperienceCard.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useExperiences } from "@/hooks/useExperience.tsx";

export const ExperienceSection = (props: { index?: number }) => {
	const experiences: ReturnType<typeof useExperiences> = useExperiences();

	return (
		<Section
			id={sectionIds.Experience}
			title="Experience"
			subtitle="career"
			index={props.index}
		>
			{experiences.experience.startup.map((entry) => (
				<SectionItem key={entry.company.name}>
					<ExperienceCard experience={entry} />
				</SectionItem>
			))}
			{experiences.experience.traditional.map((entry) => (
				<SectionItem key={entry.company.name}>
					<ExperienceCard experience={entry} />
				</SectionItem>
			))}
		</Section>
	);
};
