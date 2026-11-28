import { DynamicHero } from "@/components/hero/DynamicHero.tsx";
import { HeroCard } from "@/components/hero/HeroCard.tsx";
import { SectionItem } from "@/components/sections/Section.tsx";

export const Hero = () => (
	<section id="about" className="section" aria-labelledby="hero-name">
		<SectionItem className="col-span-full md:col-span-8 flex flex-col *:flex-1">
			<HeroCard />
		</SectionItem>
		<SectionItem className="col-span-full grid md:row-start-1 md:col-span-4 md:col-start-9">
			<DynamicHero />
		</SectionItem>
	</section>
);
