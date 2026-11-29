import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExperienceCard } from "./ExperienceCard.tsx";

const meta = {
	title: "Portfolio/ExperienceCard",
	component: ExperienceCard,
	args: {
		experience: {
			company: { name: "Studio" },
			roles: [
				{
					title: "Software Engineer",
					start: "Jan 2025",
					end: null,
					impacts: ["Built a shared component library."],
				},
			],
		},
	},
} satisfies Meta<typeof ExperienceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CurrentRole: Story = {};
export const MultipleRoles: Story = {
	args: {
		experience: {
			...meta.args.experience,
			roles: [
				...meta.args.experience.roles,
				{
					title: "Engineering Intern",
					start: "Jun 2024",
					end: "Dec 2024",
					impacts: [],
				},
			],
		},
	},
};
