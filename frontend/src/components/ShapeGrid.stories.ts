import type { Meta, StoryObj } from "@storybook/react-vite";
import ShapeGrid from "./ShapeGrid.tsx";

const meta = {
	title: "Effects/ShapeGrid",
	component: ShapeGrid,
	args: {
		style: { height: "24rem" },
		shape: "cross",
		direction: "up",
		speed: 0.1,
		lineColor: "#575463",
		hoverColor: "#ffffff",
		fade: 0,
		clickCascade: true,
	},
} satisfies Meta<typeof ShapeGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Crosses: Story = {};
export const Hexagons: Story = { args: { shape: "hexagon", rainbow: true } };
