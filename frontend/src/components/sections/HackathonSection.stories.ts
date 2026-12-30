import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { HackathonSection } from "./HackathonSection.tsx";

const meta = {
	title: "Portfolio/Sections/HackathonSection",
	component: HackathonSection,
	args: { index: 3 },
} satisfies Meta<typeof HackathonSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvas }) => {
		await expect(canvas.getAllByRole("link")).toHaveLength(5);
		await expect(
			canvas.getByRole("link", { name: "The Greenhouse Mission" }),
		).toHaveAttribute(
			"href",
			"https://devpost.com/software/the-greenhouse-mission",
		);
		await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(5);
		await expect(
			canvas.getByRole("heading", { name: "Selected Hackathon Awards" }),
		).toBeVisible();
		await expect(
			canvas.getByText("1st Place for Best .Tech Domain Name"),
		).toBeVisible();
		await expect(
			canvas.getByText("2nd Place in the SLB Challenge"),
		).toBeVisible();
	},
};
