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
			distance={24}
			duration={0.5}
			animateOpacity={false}
			ease="power2.out"
			stagger={0.08}
			once={true}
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

export const Section = (props: SectionProps) => (
	<section
		id={props.id}
		aria-labelledby={`${props.id}-heading`}
		className="mt-section grid min-w-0 grid-cols-1 gap-6 md:gap-8"
	>
		<header className="grid gap-3">
			<p className="tech-title flex items-center gap-4 text-xs text-accent after:h-px after:grow after:bg-text-primary/15">
				{props.index !== undefined &&
					`${String(props.index).padStart(2, "0")} / `}
				{props.subtitle}
			</p>
			<h2
				id={`${props.id}-heading`}
				className="title text-balance text-4xl md:text-5xl"
			>
				{props.title}
			</h2>
		</header>
		{props.children}
	</section>
);
