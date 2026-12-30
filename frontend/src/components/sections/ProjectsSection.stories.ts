import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { ProjectsSection } from "./ProjectsSection.tsx";

const meta = {
	title: "Portfolio/Sections/ProjectsSection",
	component: ProjectsSection,
	args: { index: 2 },
} satisfies Meta<typeof ProjectsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvas }) => {
		await expect(canvas.getByText("Redwood")).toBeVisible();
		await expect(canvas.getByText("Amelia")).not.toBeVisible();
		await userEvent.click(canvas.getByText("More hackathon projects (5)"));
		await expect(canvas.getByText("Amelia")).toBeVisible();
		await expect(canvas.queryByText("Job Application Tracker")).toBeNull();
	},
};
