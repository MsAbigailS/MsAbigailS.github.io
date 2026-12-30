import type { Meta, StoryObj } from "@storybook/react-vite";
import { createElement } from "react";
import { expect, userEvent, waitFor } from "storybook/test";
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

export const KeyboardFlip: Story = {
	args: { intro: false, faceLabels: ["Front", "Back"] },
	play: async ({ canvas }) => {
		const flip = canvas.getByRole("button");
		flip.focus();
		await userEvent.keyboard(" ");
		await expect(flip).toHaveAttribute("aria-pressed", "true");
		await expect(flip).toHaveTextContent("Back");
		await userEvent.keyboard("{Enter}");
		await expect(flip).toHaveAttribute("aria-pressed", "false");
		await expect(flip).toHaveTextContent("Front");
	},
};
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

export const PendingArtwork: Story = {
	play: async ({ args, canvasElement, mount }) => {
		const imageReady = Promise.withResolvers<void>();
		const backContent = createElement("img", {
			alt: "Badge artwork",
			src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'/%3E",
			ref: (image: HTMLImageElement | null) => {
				if (image) {
					image.decode = () => imageReady.promise;
				}
			},
		});
		await mount(
			createElement(Lanyard, { ...args, frontContent: "Front", backContent }),
		);
		await waitFor(async () => {
			await expect(
				canvasElement.querySelector("canvas[data-lanyard]"),
			).toBeInTheDocument();
		});
		// The hit polygon is updated only after a frame has been painted.
		await expect(canvasElement.querySelector("polygon[points]")).toBeNull();
		imageReady.resolve();
		await waitFor(async () => {
			await expect(
				canvasElement.querySelector("polygon[points]"),
			).toBeInTheDocument();
		});
	},
};
