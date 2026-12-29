import type { ReactNode } from "react";
import AnimatedContent from "@/components/AnimatedContent.tsx";

interface SectionItemProps {
	readonly children: ReactNode;
	readonly animate?: boolean;
	readonly className?: string;
}

export const SectionItem = (props: SectionItemProps) => {
	if (props.animate === false) {
		return <div className={props.className}>{props.children}</div>;
	}
	return (
		<AnimatedContent
			className={props.className}
			distance={120}
			duration={1.6}
			animateOpacity={false}
			ease="elastic.out(1, 0.55)"
			stagger={0.08}
			once={false}
		>
			{props.children}
		</AnimatedContent>
	);
};

interface SectionProps {
	readonly children: ReactNode;
	readonly id: string;
	readonly title: string;
	readonly subtitle: string;
	readonly index?: number;
}

const formatSubtitle = (title: string, subtitle: string, num: number) =>
	`${num.toString().padStart(2, "0")}${title ? ` / ${subtitle}` : null}`;

export const Section = (props: SectionProps) => (
	<section
		id={props.id}
		aria-labelledby={`${props.id}-heading`}
		className="mt-[clamp(2rem,4.4vw,4.125rem)] grid gap-5 lg:gap-7"
	>
		<SectionItem>
			<p className="tech-title text-accent text-sm">
				{props.index
					? formatSubtitle(props.title, props.subtitle, props.index)
					: props.subtitle}
			</p>
		</SectionItem>
		<SectionItem>
			<h2
				id={`${props.id}-heading`}
				className="title text-text-primary text-4xl"
			>
				{props.title}
			</h2>
		</SectionItem>
		{props.children}
	</section>
);
