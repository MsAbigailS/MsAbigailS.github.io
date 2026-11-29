import type { Meta, StoryObj } from "@storybook/react-vite";
import { awards } from "@/data/Awards.ts";
import { HackathonCard } from "./HackathonCard.tsx";

const meta = {
	title: "Portfolio/HackathonCard",
	component: HackathonCard,
	args: {
		hackathon: "Axxess Hackathon 2023",
		awards: awards.filter(
			(award) => award.hackathon === "Axxess Hackathon 2023",
		),
	},
} satisfies Meta<typeof HackathonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithProjectDetails: Story = {};
export const MultipleAwards: Story = {
	args: {
		hackathon: "HackRice 2023",
		awards: awards.filter((award) => award.hackathon === "HackRice 2023"),
	},
};
export const AwardOnly: Story = {
	args: {
		hackathon: "Community Hackathon",
		awards: [
			{
				name: "Audience Choice",
				hackathon: "Community Hackathon",
				project: "Neighborhood Guide",
			},
		],
	},
};
