import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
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

const impacts = ["Built a weekly report.", "Validated the data migration."];
export const CompanyWithoutRoleTitle: Story = {
	args: {
		experience: {
			company: { name: "Studio" },
			roles: [{ title: "", start: "Jun 2024", end: "Jan 2025", impacts }],
		},
	},
	play: async ({ canvas }) => {
		await expect(canvas.queryByText("Highest Role:")).toBeNull();
		await expect(canvas.getAllByText("Jun 2024 — Jan 2025")).toHaveLength(1);
		for (const impact of impacts) {
			await expect(canvas.getByText(impact)).toBeVisible();
		}
	},
};
