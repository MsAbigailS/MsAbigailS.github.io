import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card.tsx";

const meta = {
	title: "Components/Card",
	component: Card,
	args: {
		variant: "primary",
		size: "md",
		shape: "wide",
		orientation: "landscape",
		header: "Selected project",
		children: "A portfolio project with a live showcase.",
		footer: "React · TypeScript",
	},
	decorators: [
		(Story) => (
			<div className="section">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};
export const Portrait: Story = {
	args: { shape: "rectangle", orientation: "portrait" },
};
export const Spotlight: Story = {
	args: { variant: "spotlight", shape: "rectangle" },
};
