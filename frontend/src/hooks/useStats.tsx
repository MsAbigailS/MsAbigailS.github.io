import { awards } from "@/data/Awards.ts";

export const useStats = () => ({
	awardCount: awards.length,
	outcomes: [
		{ value: "$80K", label: "Annual recurring revenue" },
		{ value: "8+ months", label: "Development time saved" },
	],
});
