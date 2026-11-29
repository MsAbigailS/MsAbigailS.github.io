type MonogramVariant = "primary" | "secondary" | "tertiary";

interface MonogramProps {
	readonly monogram: string;
	readonly variant?: MonogramVariant;
}

const monogramVariants: Record<MonogramVariant, string> = {
	primary: "border border-accent bg-accent/10 text-accent",
	secondary: "title rounded-xl border-accent/25 text-2xl",
	tertiary: "size-9 border-0 bg-text-primary/5 p-0 text-base" // todo move out size-9
}

const getStyle = (variant: MonogramVariant = "primary"): string => `${monogramVariants[variant]}`

export const Monogram = (props: MonogramProps) => (
	<div
		className={`${getStyle(props.variant)} grid size-14 shrink-0 place-items-center rounded-lg p-4`}
	>
		{props.monogram}
	</div>
);
