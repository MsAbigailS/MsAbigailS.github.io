import type { Meta, StoryObj } from "@storybook/react-vite";
import Lanyard from "./Lanyard.tsx";

const meta = {
	title: "Effects/Lanyard",
	component: Lanyard,
	args: {
		style: { height: "28rem" },
		cardColor: "#b3c7ef",
		orientation: "portrait",
		interactive: true,
	},
} satisfies Meta<typeof Lanyard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Portrait: Story = {};
export const Landscape: Story = { args: { orientation: "landscape" } };
