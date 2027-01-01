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
	title: "Founding Engineer · Full‑Stack & Applied AI",
	tag: "Let’s talk engineering",
	elevator:
		"As my team’s first full-time engineer, I built our B2B SaaS platform from scratch. Previously, I led AI engineering at Happyverse, where my enterprise sandbox took the company from $0 to $80K ARR.",
	location: {
		city: "San Francisco",
		state: "CA",
	},
	keywords: ["CAT", "BAT"],
};
