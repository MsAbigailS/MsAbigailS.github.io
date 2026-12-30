import { HackathonCard } from "@/components/hackathon/HackathonCard.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { sectionIds } from "@/data/sections.ts";
import { useAwards } from "@/hooks/useAwards.tsx";

export const HackathonSection = (props: { index: number }) => {
	const { awards } = useAwards();
	const winners = awards.filter(
		(award, index) =>
			awards.findIndex(
				(other) =>
					other.hackathon === award.hackathon &&
					other.project === award.project,
			) === index,
	);

	return (
		<Section
			id={sectionIds.Awards}
			title="Selected Hackathon Awards"
			subtitle="Recognition"
			index={props.index}
		>
			<ul className="grid grid-cols-1 gap-5 sm:auto-rows-fr sm:has-[>li:nth-child(2)]:grid-cols-2 xl:gap-7">
				{winners.map((award) => (
					<li
						key={`${award.hackathon}-${award.project}-${award.name}`}
						className="min-w-0 last:odd:col-span-full"
					>
						<SectionItem className="flex h-fit flex-col sm:h-full sm:*:flex-1">
							<HackathonCard award={award} />
						</SectionItem>
					</li>
				))}
			</ul>
		</Section>
	);
};
