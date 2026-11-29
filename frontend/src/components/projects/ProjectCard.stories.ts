import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Project } from "@/data/Projects.ts";
import { ProjectCard } from "./ProjectCard.tsx";

const project: Project = {
	title: "MedMate",
	summary: "A mobile health journal for prescriptions and doctor visits.",
	status: "Completed",
	context: "Axxess Hackathon",
	highlights: ["Turn recorded consultations into readable summaries."],
	techstack: ["React Native", "Python"],
	repositoryUrl: "https://github.com/NicholasZolton/AxxessHackathonApp2023",
};

const meta = {
	title: "Portfolio/ProjectCard",
	component: ProjectCard,
	args: { project },
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithShowcase: Story = {
	args: {
		project: {
			...project,
			showcaseUrl: "https://devpost.com/software/healai-v7o852",
		},
	},
};
export const RepositoryOnly: Story = {};
