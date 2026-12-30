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
		await expect(
			canvas.getByRole("heading", { name: "Redwood" }),
		).toBeVisible();
		await expect(
			canvas.getByRole("heading", { name: "Enterprise AI Sandbox" }),
		).toBeVisible();
		await expect(canvas.getByText("$80K ARR")).toBeVisible();
		await expect(canvas.getByText("Amelia")).not.toBeVisible();
		await userEvent.click(canvas.getByText("More hackathon projects (5)"));
		await expect(canvas.getByText("Amelia")).toBeVisible();
		await expect(canvas.queryByText("Job Application Tracker")).toBeNull();
	},
};

export const Gallery: Story = {
	play: async ({ canvas }) => {
		const trigger = canvas.getByRole("link", {
			name: "Enlarge MedMate screenshot 2",
		});
		await userEvent.click(trigger);
		const dialog = canvas.getByRole("dialog", { name: "MedMate screenshots" });
		await expect(dialog).toBeVisible();
		await expect(dialog).toHaveTextContent("Consultation summary");
		await userEvent.keyboard("{ArrowRight}");
		await expect(dialog).toHaveTextContent("Prescription list");
		await userEvent.click(
			canvas.getByRole("button", { name: "Next screenshot" }),
		);
		await expect(dialog).toHaveTextContent("Medication search");
		await userEvent.click(
			canvas.getByRole("button", { name: "Close gallery" }),
		);
		await expect(dialog).not.toBeVisible();
		await expect(trigger).toHaveFocus();
	},
};
