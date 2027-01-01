import type { Link } from "@/types/Link.ts";

interface Role {
	readonly title: string;
	readonly start: string;
	readonly end: string | null;
	readonly impacts: string[];
}

interface Company {
	readonly name: string;
	readonly link?: Link;
}

export interface Experience {
	readonly company: Company;
	readonly roles: Role[];
}

const startupExperiences: Experience[] = [
	{
		company: {
			name: "Happyverse",
		},
		roles: [
			{
				title: "Software Contractor",
				start: "Jul 2025",
				end: "Aug 2025",
				impacts: [
					"Built a platform to create, organize, and track the status of 2,800+ assets, including AI voices and visuals.",
					"Enabled embedded AI agents to reference content from the host webpage during live conversations.",
				],
			},
			{
				title: "Founding Engineer",
				start: "Aug 2025",
				end: "Oct 2025",
				impacts: [
					"Built a voice-only fallback when video calls failed or capacity ran out, preventing 50% of early drop-offs.",
					"Built most of the tooling for live conversations, including automatic call termination and context updates that didn’t interrupt the speaker.",
				],
			},
			{
				title: "Head of AI Engineering",
				start: "Oct 2025",
				end: "Jan 2026",
				impacts: [
					"Rebuilt the entire conversational AI workflow in an isolated sandbox for an enterprise customer. I designed a dedicated frontend and deployed the sandbox separately on AWS. It was the first project to generate revenue for Happyverse, bringing in $80K ARR.",
					"Brought an HR training pilot to client testing with 6 agents and prerecorded videos.",
					"Moved voice and visual processing to asynchronous jobs with retries, raising the observed success rate from 88% to 100%.",
				],
			},
		],
	},
	{
		company: {
			name: "Stealth Startup",
		},
		roles: [
			{
				title: "Founding Lead Engineer",
				start: "Jan 2026",
				end: null,
				impacts: [
					"Built a B2B SaaS platform from scratch as the only full-time engineer, bringing the development schedule forward by 8+ months.",
					"Designed the frontend, backend and database with TypeScript and Python. I run the development and production environments on AWS and own application security.",
					"I set the engineering roadmap, lead customer demos, and manage and mentor a junior engineer through planning and code reviews.",
				],
			},
		],
	},
];

const traditionalExperience: Experience[] = [
	{
		company: {
			name: "ExxonMobil",
		},
		roles: [
			{
				title: "Software Engineer",
				start: "Jun 2024",
				end: "Jan 2025",
				impacts: [
					"Built the first combined Pioneer and ExxonMobil completions report to validate the data migration after the merger.",
					"Consolidated daily SQL data into a weekly report for the completions team.",
				],
			},
		],
	},
];

// todo: better name
interface Experiences {
	startup: Experience[];
	traditional: Experience[];
}

export const experiences: Experiences = {
	startup: startupExperiences,
	traditional: traditionalExperience,
};
