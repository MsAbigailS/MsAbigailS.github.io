import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExperienceSection } from "./ExperienceSection.tsx";

const meta = {
	title: "Portfolio/Sections/ExperienceSection",
	component: ExperienceSection,
} satisfies Meta<typeof ExperienceSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
