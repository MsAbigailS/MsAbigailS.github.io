import { Rocket, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { awards } from "@/data/Awards.ts";
import { experiences } from "@/data/Experience.ts";

interface Stats {
	readonly name: string;
	readonly stat: string;
	readonly icon: ReactNode;
}

interface UseStatsResponse {
	readonly stats: [Stats, Stats];
}

export const useStats = (): UseStatsResponse => ({
	stats: [
		{
			name: "Featured awards",
			stat: `${awards.length}`,
			icon: <Trophy />,
		},
		{
			name: "Startup teams",
			stat: `${experiences.startup.length}`,
			icon: <Rocket />,
		},
	],
});
