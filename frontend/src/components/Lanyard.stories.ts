import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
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

export const WithoutWebGL: Story = {
	args: { intro: false },
	play: async ({ canvasElement }) => {
		const webgl = canvasElement.querySelector('canvas[data-lanyard="webgl"]');
		webgl?.dispatchEvent(new Event("webglcontextlost", { cancelable: true }));
		await waitFor(async () => {
			await expect(
				canvasElement.querySelector('canvas[data-lanyard="canvas"]'),
			).toBeVisible();
			await expect(
				canvasElement.querySelector("polygon[points]"),
			).toBeInTheDocument();
		});
	},
};
