import { ProjectCard } from "@/components/projects/ProjectCard.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useProjects } from "@/hooks/useProjects.tsx";

export const ProjectsSection = (props: { index: number }) => {
	const { projects } = useProjects({ filter: "" });

	return (
		<Section
			id={sectionIds.Projects}
			title="Selected Engineering Projects"
			subtitle="Featured Projects"
			index={props.index}
		>
			<div className="grid gap-6 lg:grid-cols-2">
				{projects.map((project) => (
					<SectionItem key={project.title} className="grid min-w-0">
						<ProjectCard project={project} />
					</SectionItem>
				))}
			</div>
		</Section>
	);
};
