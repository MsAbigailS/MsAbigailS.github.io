import { projects } from "@/data/Projects.ts";

interface UseProjectsResponse {
	projects: typeof projects;
}

interface UseProjectsProps {
	filter: string;
}

export const useProjects = (props: UseProjectsProps): UseProjectsResponse => {
	const query = props.filter.trim().toLowerCase();
	if (!query) {
		return { projects };
	}

	const matches = (value: string) => value.toLowerCase().includes(query);
	return {
		projects: projects.filter(
			(project) => matches(project.title) || project.techstack.some(matches),
		),
	};
};
