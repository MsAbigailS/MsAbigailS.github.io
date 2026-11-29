export type Award = {
	readonly name: string;
	readonly hackathon: string;
	readonly project: string;
};

export const awards: Award[] = [
	{
		name: "1st Place Overall",
		hackathon: "Axxess Hackathon 2023",
		project: "MedMate",
	},
	{
		name: "Runner-up",
		hackathon: "HackPrinceton 2023",
		project: "Redwood",
	},
	{
		name: "2nd Place in the SLB Challenge",
		hackathon: "HackRice 2023",
		project: "The Greenhouse Mission",
	},
	{
		name: "1st Place for Best .Tech Domain Name",
		hackathon: "HackRice 2023",
		project: "The Greenhouse Mission",
	},
	{
		name: "2nd Place Overall",
		hackathon: "HackUTA 2023",
		project: "Amelia",
	},
	{
		name: "2nd Place in the CBRE Challenge",
		hackathon: "WEHack UTD 2023",
		project: "Site-in-Site",
	},
];
