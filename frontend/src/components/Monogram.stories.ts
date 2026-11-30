import type { Meta, StoryObj } from "@storybook/react-vite";
import { Monogram } from "./Monogram.tsx";

const meta = {
	title: "Components/Monogram",
	component: Monogram,
	parameters: { layout: "centered" },
	args: { monogram: "A" },
} satisfies Meta<typeof Monogram>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
