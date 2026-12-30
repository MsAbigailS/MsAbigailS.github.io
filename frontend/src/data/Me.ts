interface Me {
	readonly name: string;
	readonly email: string;
	readonly title: string;
	readonly tag: string;
	readonly elevator: string;
	readonly location: {
		readonly city: string;
		readonly state: string;
	};
	readonly keywords: string[];
}

export const me: Me = {
	name: "Abigail Smith",
	email: "msabigailrsmith@gmail.com",
	title: "Founding Engineer · Full-Stack & Applied AI",
	tag: "Let’s talk engineering",
	elevator:
		"I joined my current team as its first full-time engineer and built our B2B SaaS platform from scratch. Previously, I led AI engineering at Happyverse, where a custom sandbox I built for an enterprise customer secured $80K ARR.",
	location: {
		city: "San Francisco",
		state: "CA",
	},
	keywords: ["CAT", "BAT"],
};
