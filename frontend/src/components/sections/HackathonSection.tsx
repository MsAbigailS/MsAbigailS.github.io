import { HackathonCard } from "@/components/hackathon/HackathonCard.tsx";
import { Section } from "@/components/sections/Section.tsx";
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
			<ul className="divide-y divide-text-primary/15 border-y border-text-primary/15">
				{winners.map((award) => (
					<li key={`${award.hackathon}-${award.project}`}>
						<HackathonCard award={award} />
					</li>
				))}
			</ul>
		</Section>
	);
};
