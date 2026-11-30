import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./Tag.tsx";

const meta = {
	title: "Components/Tag",
	component: Tag,
	parameters: { layout: "centered" },
	args: { variant: "primary", label: "Open to collaborating" },
	argTypes: { icon: { control: false } },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcon: Story = {
	args: {
		icon: (
			<span aria-hidden="true" className="size-3 rounded-full bg-current" />
		),
	},
};
