import type { Meta, StoryObj } from "@storybook/react-vite";
import { HeroCard } from "./HeroCard.tsx";

const meta = {
	title: "Portfolio/HeroCard",
	component: HeroCard,
} satisfies Meta<typeof HeroCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
