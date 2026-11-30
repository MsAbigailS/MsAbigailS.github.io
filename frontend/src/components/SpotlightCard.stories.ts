import type { Meta, StoryObj } from "@storybook/react-vite";
import SpotlightCard from "./SpotlightCard.tsx";

const meta = {
	title: "Effects/SpotlightCard",
	component: SpotlightCard,
	args: {
		children: "Move the pointer across the card",
		className: "p-card-inset",
		theme: "dark",
		shape: "circle",
		spotlightColor: "#b3c7ef",
	},
} satisfies Meta<typeof SpotlightCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Circle: Story = {};
export const Beam: Story = { args: { shape: "beam" } };
