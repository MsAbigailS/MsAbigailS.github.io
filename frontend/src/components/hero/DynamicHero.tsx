import React, { lazy, useEffect, useState } from "react";
import { useStats } from "@/hooks/useStats.tsx";

const Lanyard = lazy(() => import("@/components/Lanyard.tsx"));
const desktopMediaQuery = "(min-width: 48rem)";
const Badge = (props: {
	desktop: boolean;
	stat: ReturnType<typeof useStats>["stats"][number];
}) => (
	<div className="flex h-full flex-col items-center justify-center gap-4 bg-background-primary text-center text-accent">
		{props.stat.icon}
		<span className="title text-8xl leading-none">{props.stat.stat}</span>
		<span className="title text-3xl text-text-primary">{props.stat.name}</span>
		<span className="mt-4 text-xl">
			{props.desktop ? "Click" : "Tap"} to flip ↻
		</span>
	</div>
);
export const DynamicHero = () => {
	const { stats } = useStats();
	const [desktop, setDesktop] = useState<boolean | null>(null);
	useEffect(() => {
		const query = globalThis.matchMedia(desktopMediaQuery);
		const update = () => setDesktop(query.matches);
		query.addEventListener("change", update);
		update();
		return () => query.removeEventListener("change", update);
	}, []);

	return (
		<div className="relative max-md:mx-auto max-md:h-[clamp(17rem,75vw,22rem)] max-md:w-full max-md:max-w-md md:-top-12">
			{desktop !== null && (
				<React.Suspense fallback={null}>
					<Lanyard
						faceLabels={[
							`${stats[0].stat} featured awards`,
							`${stats[1].stat} startup teams`,
						]}
						frontContent={<Badge desktop={desktop} stat={stats[0]} />}
						backContent={<Badge desktop={desktop} stat={stats[1]} />}
						imageFit="cover"
						cardColor="#121316"
						orientation="portrait"
						finish="glossy"
						cornerRadius={0.3}
						size={desktop ? 1 : 0.72}
						anchor="center"
						topInset={desktop ? 0 : 24}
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
						introAngle={desktop ? -Math.PI / 24 : Math.PI / 12}
					/>
				</React.Suspense>
			)}
		</div>
	);
};
