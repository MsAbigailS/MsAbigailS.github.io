import type { ReactNode } from "react";
import { Card } from "@/components/Card.tsx";
import { ContactActions } from "@/components/ContactActions.tsx";
import { Tag } from "@/components/Tag.tsx";
import { useAwards } from "@/hooks/useAwards.tsx";
import { useMe } from "@/hooks/useMe.tsx";

const Header = (props: { me: ReturnType<typeof useMe> }): ReactNode => (
	<div className="sub-title flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
		<Tag
			label={props.me.tag}
			variant="primary"
			icon={
				<span aria-hidden="true" className="size-3 rounded-full bg-current" />
			}
		/>
		<div className="font-normal">
			{`${props.me.location.city}, ${props.me.location.state}`}
		</div>
	</div>
);

export const HeroCard = () => {
	const me = useMe();
	const { awards } = useAwards();
	const featuredAward = awards.find((award) => award.project === "MedMate");

	return (
		<Card
			variant="spotlight"
			size="md"
			shape="rectangle"
			orientation="landscape"
			header={<Header me={me} />}
			footer={
				<div className="mt-auto">
					<ContactActions email={me.email} />
				</div>
			}
		>
			<div className="h-full flex flex-col items-start justify-center">
				<h1 id="hero-name" className="title text-display">
					{me.name}
				</h1>
				<p className="sub-title mt-2.5 text-2xl text-accent lg:text-3xl">
					{me.title}
				</p>
				<p className="mt-4 text-body text-text-primary/85 lg:mt-6 lg:text-xl">
					{me.elevator}
				</p>
				{/* {featuredAward && (
					<a
						href="#projects"
						className="mt-3 text-sm font-medium text-accent underline decoration-accent/50 underline-offset-4"
					>
						{featuredAward.project} won {featuredAward.name.toLowerCase()} at{" "}
						{featuredAward.hackathon}.
					</a>
				)} */}
			</div>
		</Card>
	);
};
