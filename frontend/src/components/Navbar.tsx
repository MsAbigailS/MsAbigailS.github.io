import { sectionIds } from "@/data/sections.ts";
import { useMe } from "@/hooks/useMe.tsx";

export const Navbar = () => {
	const { name } = useMe();
	return (
		<header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-text-primary/15 bg-background-primary/95 backdrop-blur-md md:h-20">
			<a
				href={`#${sectionIds.About}`}
				className="title flex min-h-11 items-center text-xl hover:text-accent sm:text-2xl"
			>
				<span className="sm:hidden">
					{name
						.split(" ")
						.map((word) => word.charAt(0))
						.join("")}
					<span className="sr-only"> — {name}</span>
				</span>
				<span className="max-sm:hidden">{name}</span>
			</a>
			<nav
				aria-label="Main navigation"
				className="flex items-center gap-2 text-[0.8rem] text-text-primary/85 min-[370px]:gap-4 min-[370px]:text-sm sm:gap-7 md:gap-9"
			>
				{Object.entries(sectionIds).map(([label, id]) => (
					<a
						className="inline-flex min-h-11 items-center hover:text-accent focus-visible:text-accent"
						key={id}
						href={`#${id}`}
					>
						{label}
					</a>
				))}
			</nav>
		</header>
	);
};
