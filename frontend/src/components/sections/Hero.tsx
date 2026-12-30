import { useId } from "react";
import { DynamicHero } from "@/components/hero/DynamicHero.tsx";
import { HeroCard } from "@/components/hero/HeroCard.tsx";
import { SectionItem } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";

export const Hero = () => {
	const headingId = useId();
	return (
		<section
			id={sectionIds.About}
			className="hero section max-md:gap-y-0"
			aria-labelledby={headingId}
		>
			<SectionItem
				animate={false}
				className="col-span-full flex flex-col *:flex-1 max-md:relative max-md:z-10 md:col-span-8"
			>
				<HeroCard headingId={headingId} />
			</SectionItem>
			<SectionItem
				animate={false}
				className="col-span-full grid max-md:-mt-4 md:row-start-1 md:col-span-4 md:col-start-9"
			>
				<DynamicHero />
			</SectionItem>
		</section>
	);
};
