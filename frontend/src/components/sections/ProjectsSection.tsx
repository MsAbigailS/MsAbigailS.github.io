import { ProjectCard } from "@/components/projects/ProjectCard.tsx";
import { SandboxStudy } from "@/components/projects/SandboxStudy.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useProjects } from "@/hooks/useProjects.tsx";

export const ProjectsSection = (props: { index: number }) => {
	const { projects } = useProjects({ filter: "" });

	return (
		<Section
			id={sectionIds.Projects}
			title="Engineering Projects"
			subtitle="Selected work"
			index={props.index}
		>
			<SandboxStudy />
			<div className="grid gap-6 md:grid-cols-2">
				{projects.slice(0, 2).map((project) => (
					<SectionItem key={project.title} className="grid min-w-0">
						<ProjectCard project={project} />
					</SectionItem>
				))}
			</div>
			<details>
				<summary className="cursor-pointer py-3 font-medium text-accent">
					More hackathon projects ({projects.length - 2})
				</summary>
				<div className="mt-4 grid gap-6 lg:grid-cols-2">
					{projects.slice(2).map((project) => (
						<ProjectCard key={project.title} project={project} />
					))}
				</div>
			</details>
		</Section>
	);
};
