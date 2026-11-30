import { Monogram } from "@/components/Monogram.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useMe } from "@/hooks/useMe.tsx";

const sections = Object.entries(sectionIds);

export const Navbar = () => {
	const { name } = useMe();
	const initial = name.charAt(0);
	const [, ...surname] = name.split(" ");
	const displayName = surname.length
		? [`${initial}.`, ...surname].join(" ")
		: name;

	return (
		<header className="sticky top-2 z-30 grid items-center rounded-md bg-background-secondary px-3 py-1 md:top-10 md:flex md:gap-x-12 md:py-4 md:pr-4 md:pl-8">
			<a
				aria-label={name}
				className="title flex w-full items-center gap-2 rounded-lg text-xl max-md:min-h-11"
				href={`#${sectionIds.About}`}
			>
				<Monogram monogram={initial} variant="compact" />
				{displayName}
			</a>

			<nav
				aria-label="Main navigation"
				className="flex w-full items-center justify-between gap-x-1 text-sm text-text-primary/75 md:justify-center md:gap-x-7 md:text-base"
			>
				{sections.map(([section, id]) => (
					<a
						key={section}
						className="flex items-center justify-center rounded-sm py-1 hover:text-accent focus-visible:text-accent max-md:min-h-11 max-md:min-w-11 max-md:px-1"
						href={`#${id}`}
					>
						{section}
					</a>
				))}
			</nav>
		</header>
	);
};
