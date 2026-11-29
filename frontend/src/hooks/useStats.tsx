import { awards } from "@/data/Awards.ts"
import { experiences } from "@/data/Experience.ts"
import { Rocket, Trophy } from "lucide-react";
import { type ReactNode } from "react";


interface Stats {
	readonly name: string;
	readonly stat: string;
	readonly icon: ReactNode;
}

interface UseStatsResponse {
    readonly stats: Stats[]
}


export const useStats = ():UseStatsResponse => {
    return {
        stats: [
            {
                name: "Recognition",
                stat: `${awards.length}`,
                icon: <Trophy/>
            },
            {
                name: "Startup",
                stat: `${experiences.startup.length}`,
                icon: <Rocket/>
            }
        ]
    }
}