export interface Project {
	readonly title: string;
	readonly summary: string;
	readonly status: "In progress" | "Completed";
	readonly context: string;
	readonly highlights: string[];
	readonly techstack: string[];
	readonly repositoryUrl?: string;
	readonly previews?: { file: string; alt: string; galleryOnly?: boolean }[];
	readonly showcaseUrl?: string;
}

export const projects: Project[] = [
	{
		title: "Redwood",
		previews: [
			{
				file: "Redwood6.jpg",
				alt: "Redwood’s interactive graph of related concepts extracted from a PDF",
			},
			{
				file: "Redwood8.jpg",
				alt: "Searching for a concept in the graph",
				galleryOnly: true,
			},
		],
		summary:
			"A study tool that turns textbooks and research papers into interactive learning trees.",
		status: "Completed",
		context: "HackPrinceton",
		highlights: [
			"Extracted key terms from PDFs and linked them in a directed graph so readers could explore prerequisites.",
			"Large documents exceeded our local GPU capacity, so we ran the extraction pipeline in Docker on a remote GPU.",
		],
		techstack: [
			"Svelte",
			"Node.js",
			"Python",
			"TypeScript",
			"OpenAI",
			"spaCy",
			"FastAPI",
		],
		repositoryUrl: "https://github.com/hampster2018/HackPrinceton",
		showcaseUrl: "https://devpost.com/software/redwood",
	},
	{
		title: "MedMate",
		previews: [
			{ file: "MedMate3.jpg", alt: "Medication search" },
			{ file: "MedMate10.jpg", alt: "Consultation summary and next steps" },
			{ file: "MedMate13.jpg", alt: "Prescription list" },
		],
		summary:
			"A mobile health journal for keeping track of prescriptions and conversations with doctors.",
		status: "Completed",
		context: "Axxess Hackathon",
		highlights: [
			"When RFID hardware failed, we switched to recording visits on a phone and generating summaries with GPT.",
			"The React Native app translates care instructions into more than 40 languages and tracks prescriptions.",
		],
		techstack: ["React Native", "Python", "Flask", "GPT"],
		showcaseUrl: "https://devpost.com/software/healai-v7o852",
	},
	{
		title: "The Greenhouse Mission",
		summary:
			"A mobile planner that helps people schedule everyday tasks when their environmental impact is lower.",
		status: "Completed",
		context: "HackRice",
		highlights: [
			"Combined energy use, carbon cost and availability to recommend when to run household tasks.",
			"Presented the schedule as a daily plan with voice input and progress tracking.",
		],
		techstack: [
			"React Native",
			"Python",
			"Flask",
			"Svelte",
			"JavaScript",
			"Jupyter Notebook",
		],
		repositoryUrl: "https://github.com/hampster2018/HackRice",
		showcaseUrl: "https://devpost.com/software/the-greenhouse-mission",
	},
	{
		title: "Amelia",
		summary:
			"A voice assistant that helps drivers anticipate vehicle maintenance using their driving data.",
		status: "Completed",
		context: "HackUTA",
		highlights: [
			"Used driving data to predict maintenance needs and sent drivers an invitation by SMS.",
			"Google Voice couldn’t automate the call flow we needed, so we routed the audio to Whisper through a virtual stream.",
		],
		techstack: [
			"GPT",
			"ElevenLabs",
			"Google Voice",
			"Python",
			"React Native",
			"Twilio",
		],
		showcaseUrl: "https://devpost.com/software/blinkedin-mqo4rp",
	},
	{
		title: "Site-in-Site",
		summary:
			"A real estate map for exploring investment properties and estimating their value.",
		status: "Completed",
		context: "WEHack",
		highlights: [
			"Mapped recommended properties and estimated their value from local income and housing data.",
			"A small, regionally biased dataset made data cleaning and feature selection critical.",
		],
		techstack: [
			"Flask",
			"Google Maps API",
			"R",
			"Svelte",
			"TensorFlow",
			"JavaScript",
			"Python",
			"TypeScript",
			"Jupyter Notebook",
		],
		repositoryUrl: "https://github.com/hampster2018/WEHack-2023",
		showcaseUrl: "https://devpost.com/software/site-in-site",
	},
	{
		title: "Dunk Dynasty",
		summary:
			"An interactive basketball game where fans predict plays and compete on a live leaderboard.",
		status: "Completed",
		context: "HackAI",
		highlights: [
			"Used a neural network to estimate win probabilities for pregame and live predictions.",
			"Connected predictions to a live leaderboard and a points-based rewards system.",
		],
		techstack: [
			"AWS",
			"Flask",
			"Python",
			"JavaScript",
			"React",
			"Svelte",
			"TensorFlow",
		],
		repositoryUrl: "https://github.com/MsAbigailS/HackAI",
		showcaseUrl: "https://devpost.com/software/dunk-dynasty",
	},
	{
		title: "Model Maintenance",
		summary:
			"A 3D building dashboard that uses sensor data to flag equipment problems before a breakdown.",
		status: "Completed",
		context: "HackSMU",
		highlights: [
			"Mapped HVAC and elevator diagnostics onto a 3D building model and prioritized repairs by severity.",
			"With limited live sensor data, we cleaned historical records to model equipment failures.",
		],
		techstack: [
			"Three.js",
			"Python",
			"Flask",
			"Machine Learning",
			"Jupyter Notebook",
			"Svelte",
		],
		repositoryUrl: "https://github.com/MsAbigailS/HackSMU",
		showcaseUrl: "https://devpost.com/software/model-maintenance",
	},
];
