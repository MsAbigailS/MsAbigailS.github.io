import { Check, Copy } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/Button.tsx";
import { Card } from "@/components/Card.tsx";
import { ContactActions } from "@/components/ContactActions.tsx";
import { Tag } from "@/components/Tag.tsx";
import { useAwards } from "@/hooks/useAwards.tsx";
import { useMe } from "@/hooks/useMe.tsx";
import { useSocials } from "@/hooks/useSocials.tsx";

const COPY_FEEDBACK_MS = 1500;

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

const Footer = (props: { email: string }) => {
	const { socials } = useSocials();
	const [copyCount, setCopyCount] = useState(0);
	const copied = copyCount > 0;

	useEffect(() => {
		if (copyCount === 0) {
			return;
		}
		const timer = setTimeout(() => setCopyCount(0), COPY_FEEDBACK_MS);
		return () => clearTimeout(timer);
	}, [copyCount]);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(props.email);
			setCopyCount((count) => count + 1);
		} catch {
			setCopyCount(0);
		}
	};
	return (
		<div className="mt-auto flex flex-wrap items-center gap-2.5">
			{socials.map((value) => (
				<Button
					key={value.name}
					label={value.name}
					icon={value.icon}
					variant={value.variant}
					onClick={() => {
						window.open(value.link.url, "_blank", "noopener,noreferrer");
					}}
					aria={`open ${value.link.anchor}`}
					size="md"
				/>
			))}
			<Button
				label={copied ? "Copied!" : "Copy Email"}
				aria="Copy Email"
				icon={
					<span
						aria-hidden="true"
						data-icon="inline-start"
						className="inline-grid size-[1em] shrink-0 *:col-start-1 *:row-start-1 *:size-full motion-safe:*:transition-opacity motion-safe:*:duration-200"
					>
						<Copy className={copied ? "opacity-0" : "opacity-100"} />
						<Check className={copied ? "opacity-100" : "opacity-0"} />
					</span>
				}
				onClick={handleCopyEmail}
				size="md"
			/>
		</div>
	);
};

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
