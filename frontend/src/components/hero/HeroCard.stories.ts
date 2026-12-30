import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { me } from "@/data/Me.ts";
import { HeroCard } from "./HeroCard.tsx";

const meta = {
	title: "Portfolio/HeroCard",
	component: HeroCard,
} satisfies Meta<typeof HeroCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvas }) => {
		await expect(canvas.getByRole("link", { name: me.email })).toHaveAttribute(
			"href",
			`mailto:${me.email}`,
		);
		await expect(canvas.getByText("$80K ARR")).toBeVisible();
		await expect(
			canvas.getByRole("button", { name: "Copy Email" }),
		).toBeVisible();
	},
};
