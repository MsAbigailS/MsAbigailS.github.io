import type { Meta, StoryObj } from "@storybook/react-vite";
import AnimatedContent from "./AnimatedContent.tsx";

const meta = {
	title: "Effects/AnimatedContent",
	component: AnimatedContent,
	parameters: { layout: "centered" },
	args: {
		children: "Selected engineering projects",
		trigger: "mount",
		direction: "vertical",
		duration: 1,
	},
} satisfies Meta<typeof AnimatedContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnMount: Story = {};
