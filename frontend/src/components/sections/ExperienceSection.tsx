import { ExperienceCard } from "@/components/experience/ExperienceCard.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { useExperiences } from "@/hooks/useExperience.tsx";

export const ExperienceSection = (props: { index?: number }) => {
	const experiences: ReturnType<typeof useExperiences> = useExperiences();

	return (
		<Section
			id="experience"
			title="Experience"
			subtitle="career"
			index={props.index ?? 1}
		>
			{experiences.experience.map((entry) => (
				<SectionItem key={entry.company.name}>
					<ExperienceCard experience={entry} />
				</SectionItem>
			))}
		</Section>
	);
};
