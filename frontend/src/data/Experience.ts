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
					"Developed the AI visuals and voices management platform, supporting creation, organization, and status tracking for 2,800+ assets used by all users",
					"Implemented webpage-aware AI context ingestion system for embedded deployments, enabling live conversations to dynamically reference host webpage content",
					"Established company-wide data standards by automating naming and normalization across 10 tables, eliminating inconsistent records and enforcing a single source of truth",
				],
			},
			{
				title: "Founding Engineer",
				start: "Aug 2025",
				end: "Oct 2025",
				impacts: [
					"Built resilient video call fallback system that automatically downgrades failed or capacity-limited calls to voice-only, preventing 50% of early user drop-offs",
					"Developed AI-driven data collection framework generating structured objects from builder wizard interactions, enabling extraction of actionable insights like interview screening attributes",
					"Designed agentic AI systems for live call management, including automatic call termination and silent contextual updates, reducing capacity usage and enabling AI to act on contextual information",
				],
			},
			{
				title: "Head of AI Engineering",
				start: "Oct 2025",
				end: "Jan 2026",
				impacts: [
					"Designed and deployed the company’s first enterprise B2B pilot using Pipecat and Hyperspell, handling architecture, full-stack development, and admin tooling; secured $80K ARR, enabling future expansion to 10+ enterprises",
					"Built the enterprise HR training AI pilot, creating 6 agents integrated with pre-generated demo videos and media enhancements; currently in client testing with company-wide rollout planned",
					"Re-architected AI visual and voice pre-processing pipeline to be fully asynchronous with retries, increasing success rate from 88% to 100% and eliminating hanging jobs",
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
					"Owned the design and development of the platform from the ground up as the initial engineer, defining the system architecture and building the frontend, backend, and database.",
					"Led the technical portion of prospective client pitches alongside the CEO, demoing the platform, answering technical questions, and outlining engineering milestones and the product roadmap.",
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
					"Developed weekly completions report, consolidating large-volume daily data from SQL Database to deliver actionable insights for the completions team",
					"Developed and delivered the first merged Pioneer-Exxon completions report, validating early data migration and integration efforts across both organizations",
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
