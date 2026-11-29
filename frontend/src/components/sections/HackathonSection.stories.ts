import type { Meta, StoryObj } from "@storybook/react-vite";
import { HackathonSection } from "./HackathonSection.tsx";

const meta = {
	title: "Portfolio/Sections/HackathonSection",
	component: HackathonSection,
	args: { index: 3 },
} satisfies Meta<typeof HackathonSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
