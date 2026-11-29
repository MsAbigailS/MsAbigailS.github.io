type MonogramVariant = "accent" | "rounded" | "compact" | "plain";

interface MonogramProps {
	readonly monogram: string;
	readonly variant?: MonogramVariant;
}

const monogramVariants: Record<MonogramVariant, string> = {
	accent: "border border-accent bg-accent/10 text-accent",
	rounded: "title rounded-xl border-accent/25 text-2xl",
	compact: "size-9 border-0 bg-text-primary/5 p-0 text-base", // todo move out size-9
	plain: "title text-2xl",
};

export const Monogram = (props: MonogramProps) => (
	<div
		className={`${monogramVariants[props.variant ?? "accent"]} grid size-14 shrink-0 place-items-center rounded-lg p-4`}
	>
		{props.monogram}
	</div>
);
