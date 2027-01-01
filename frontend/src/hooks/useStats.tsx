import { awards } from "@/data/Awards.ts";

export const useStats = () => ({
	awardCount: awards.length,
	outcomes: [
		{ value: "$80K", label: "Happyverse’s initial ARR" },
		{ value: "8+ months", label: "Development time saved" },
	],
});
