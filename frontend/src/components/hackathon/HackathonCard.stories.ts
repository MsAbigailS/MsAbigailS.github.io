import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { HackathonCard } from "./HackathonCard.tsx";

const meta = {
	title: "Portfolio/HackathonCard",
	component: HackathonCard,
	args: {
		award: {
			name: "1st Place Overall",
			hackathon: "Axxess Hackathon 2023",
			project: "MedMate",
		},
	},
} satisfies Meta<typeof HackathonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithProjectDetails: Story = {};
export const MultipleAwards: Story = {
	args: {
		award: {
			name: "1st Place for Best .Tech Domain Name",
			hackathon: "HackRice 2023",
			project: "The Greenhouse Mission",
		},
	},
	play: async (context) => {
		const list = context.canvas.getByRole("list", { name: "Awards" });
		const items = within(list).getAllByRole("listitem");
		await expect(items.map((item) => item.textContent)).toEqual([
			"1st Place for Best .Tech Domain Name",
			"2nd Place in the SLB Challenge",
		]);
	},
};
export const AwardOnly: Story = {
	args: {
		award: {
			name: "Audience Choice",
			hackathon: "Community Hackathon",
			project: "Neighborhood Guide",
		},
	},
};
