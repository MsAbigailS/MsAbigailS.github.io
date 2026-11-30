import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect, fn } from "storybook/test";
import { Button } from "./Button.tsx";

const meta = {
	title: "Components/Button",
	component: Button,
	parameters: { layout: "centered" },
	argTypes: {
		variant: {
			control: "select",
			options: [
				"default",
				"accent",
				"outline",
				"secondary",
				"ghost",
				"destructive",
				"link",
			],
		},
		icon: { control: false },
	},
	args: {
		label: "View project",
		aria: "View project",
		size: "md",
		variant: "default",
		onClick: fn(),
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: args.aria }));
		await expect(args.onClick).toHaveBeenCalledOnce();
	},
};
export const Accent: Story = {
	args: { variant: "accent", icon: ArrowUpRight },
};
export const Outline: Story = { args: { variant: "outline" } };
export const Disabled: Story = { args: { isDisabled: true } };
export const Loading: Story = {
	args: { isLoading: true },
	play: async ({ args, canvas }) => {
		const button = canvas.getByRole("button", { name: args.aria });
		await expect(button).toBeDisabled();
		await expect(button).toHaveAttribute("aria-busy", "true");
	},
};
