import type { ReactNode } from "react";
import { Card } from "@/components/Card.tsx";
import { ContactActions } from "@/components/ContactActions.tsx";
import { Impact } from "@/components/Impact.tsx";

import { useMe } from "@/hooks/useMe.tsx";

const Header = (props: { me: ReturnType<typeof useMe> }): ReactNode => (
	<div className="sub-title flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
		<a
			href={`mailto:${props.me.email}`}
			className="rounded-full bg-tertiary px-3 py-1.5 text-accent hover:underline"
		>
			{props.me.tag} ↗
		</a>
		<div className="font-normal">
			{`${props.me.location.city}, ${props.me.location.state}`}
		</div>
	</div>
);

export const HeroCard = (props: { headingId?: string }) => {
	const me = useMe();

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
				<h1 id={props.headingId} className="title text-display">
					{me.name}
				</h1>
				<p className="sub-title text-balance mt-2.5 text-2xl text-accent lg:text-3xl">
					{me.title.replace("Full-Stack", "Full‑Stack")}
				</p>
				<p className="mt-4 text-body text-text-primary/85 lg:mt-6 lg:text-lg">
					<Impact text={me.elevator} />
				</p>
			</div>
		</Card>
	);
};
