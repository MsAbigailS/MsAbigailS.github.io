import { HackathonCard } from "@/components/hackathon/HackathonCard.tsx";
import { Section, SectionItem } from "@/components/sections/Section.tsx";
import { useAwards } from "@/hooks/useAwards.tsx";

export const HackathonSection = (props: { index: number }) => {
	const { awards, total } = useAwards();
	const hackathons = Map.groupBy(awards, (award) => award.hackathon);

	return (
		<Section
			id="awards"
			title={`${total} Hackathon Awards`}
			subtitle="Recognition"
			index={props.index}
		>
			<ul className="grid auto-rows-fr grid-cols-1 gap-5 sm:has-[>li:nth-child(2)]:grid-cols-2 xl:gap-7">
				{Array.from(hackathons, ([hackathon, eventAwards]) => (
					<li key={hackathon} className="min-w-0 last:odd:col-span-full">
						<SectionItem className="flex h-full flex-col *:flex-1">
							<HackathonCard hackathon={hackathon} awards={eventAwards} />
						</SectionItem>
					</li>
				))}
			</ul>
		</Section>
	);
};
