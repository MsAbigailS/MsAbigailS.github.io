import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectsSection } from "./ProjectsSection.tsx";

const meta = {
	title: "Portfolio/Sections/ProjectsSection",
	component: ProjectsSection,
	args: { index: 2 },
} satisfies Meta<typeof ProjectsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
