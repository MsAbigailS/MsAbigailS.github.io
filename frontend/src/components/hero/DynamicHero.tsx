import { useEffect, useState } from "react";
import Lanyard from "@/components/Lanyard.tsx";
import { Monogram } from "@/components/Monogram.tsx";
import { useMe } from "@/hooks/useMe.tsx";
import { useStats } from "@/hooks/useStats.tsx";

const LanyardFront = (props: { readonly name: string }) => (
	<div className="flex h-full flex-col items-center justify-center gap-5 bg-background-primary px-5 text-center text-text-primary">
		<Monogram className="title text-2xl" monogram={props.name.charAt(0)} />
		<span className="title text-4xl">{props.name}</span>
	</div>
);

const LanyardBack = (props: { stats: ReturnType<typeof useStats> }) => (
	<div className="flex h-full flex-col items-center justify-center gap-3 bg-background-secondary px-5 text-center text-background-primary">
		{props.stats.stats.map((value) => (
			<div
				key={value.name}
				className="w-full flex flex-row items-center justify-between bg-background-primary rounded-sm p-2 text-xs text-text-primary"
			>
				<div className="flex flex-row gap-2 items-center justify-start">
					<span className="text-accent">{value.icon}</span>
					{value.name}
				</div>
				{value.stat}
			</div>
		))}
	</div>
);

export const DynamicHero = () => {
	const stats = useStats();
	const [desktop, setDesktop] = useState(
		() => window.matchMedia("(min-width: 48rem)").matches,
	);
	useEffect(() => {
		const query = window.matchMedia("(min-width: 48rem)");
		const update = () => setDesktop(query.matches);
		query.addEventListener("change", update);
		update();
		return () => query.removeEventListener("change", update);
	}, []);
	const me: ReturnType<typeof useMe> = useMe();
	return (
		<div className="relative -top-12 h-[clamp(14rem,52vw,20rem)] md:h-auto">
			<Lanyard
				frontContent={<LanyardFront name={me.name} />}
				backContent={<LanyardBack stats={stats} />}
				imageFit="cover"
				cardColor="#ffffff"
				orientation="portrait"
				finish="glossy"
				cornerRadius={0.3}
				size={1}
				anchor="center"
				style={{ position: "absolute", inset: 0 }}
				strapLength={0}
				strapColor="#111111"
				strapWidth={0.6}
				gravity={0.7}
				damping={0.1}
				elasticity={0.25}
				breeze={1}
				interactive={true}
				overlay={desktop}
				attachToPageTop={true}
				intro={true}
			/>
		</div>
	);
};
