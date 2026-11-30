import type { Meta, StoryObj } from "@storybook/react-vite";
import { Navbar } from "./Navbar.tsx";

const meta = {
	title: "Portfolio/Navbar",
	component: Navbar,
	parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
