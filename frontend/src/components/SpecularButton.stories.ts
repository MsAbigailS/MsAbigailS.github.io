import type { Meta, StoryObj } from "@storybook/react-vite";
import SpecularButton from "./SpecularButton.tsx";

const meta = {
	title: "Effects/SpecularButton",
	component: SpecularButton,
	parameters: { layout: "centered" },
	args: { children: "View project", size: "md", followMouse: true, glow: 0.5 },
} satisfies Meta<typeof SpecularButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
