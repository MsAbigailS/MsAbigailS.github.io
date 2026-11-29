import { Monogram } from "@/components/Monogram.tsx";
import { useMe } from "@/hooks/useMe.tsx";

const sections = ["About", "Experience", "Projects", "Awards"];

export const Navbar = () => {
	const { name } = useMe();
	const initial = name.charAt(0);
	const [, ...surname] = name.split(" ");
	const displayName = surname.length
		? [`${initial}.`, ...surname].join(" ")
		: name;

	return (
		<header className="sticky rounded-md top-10 bg-background-secondary z-30 grid grid-cols-[1fr_auto] items-center gap-y-3 px-4 py-4 md:flex md:gap-x-12 md:pl-8">
			<a
				aria-label={name}
				className="title flex w-full items-center gap-2 rounded-lg text-xl"
				href="#about"
			>
				<Monogram
					className="size-9 border-0 bg-text-primary/5 p-0 text-base"
					monogram={initial}
					variant="tertiary"
				/>
				{displayName}
			</a>

			<nav
				aria-label="Main navigation"
				className="w-full row-start-2 flex items-center justify-center gap-x-5 text-sm text-text-primary/75 sm:gap-x-7 md:text-base"
			>
				{sections.map((section) => (
					<a
						key={section}
						className="rounded-sm py-1 hover:text-accent focus-visible:text-accent"
						href={`#${section.toLowerCase()}`}
					>
						{section}
					</a>
				))}
			</nav>
		</header>
	);
};
