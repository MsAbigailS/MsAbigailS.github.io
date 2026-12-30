import { Trophy } from "lucide-react";
import React, { lazy, useEffect, useState } from "react";
import { useStats } from "@/hooks/useStats.tsx";

const Lanyard = lazy(() => import("@/components/Lanyard.tsx"));
const desktopMediaQuery = "(min-width: 48rem)";
export const DynamicHero = () => {
	const { awardCount, outcomes } = useStats();
	const [desktop, setDesktop] = useState<boolean | null>(null);
	useEffect(() => {
		const query = globalThis.matchMedia(desktopMediaQuery);
		const update = () => setDesktop(query.matches);
		query.addEventListener("change", update);
		update();
		return () => query.removeEventListener("change", update);
	}, []);

	return (
		<div className="relative max-md:mx-auto max-md:h-[clamp(12rem,53vw,15rem)] max-md:w-full max-md:max-w-md md:-top-6 lg:-top-8">
			{desktop !== null && (
				<React.Suspense fallback={null}>
					<Lanyard
						faceLabels={[
							`${awardCount} featured awards`,
							outcomes
								.map(({ value, label }) => `${value} ${label}`)
								.join(", "),
						]}
						frontContent={
							<div className="flex h-full flex-col items-center justify-center gap-4 bg-background-primary text-center text-accent">
								<Trophy size={32} />
								<span className="title text-8xl leading-none">
									{awardCount}
								</span>
								<span className="title text-3xl text-text-primary">
									Featured awards
								</span>
								<span className="mt-3 text-xl">
									{desktop ? "Click" : "Tap"} to flip ↻
								</span>
							</div>
						}
						backContent={
							<div className="flex h-full flex-col justify-center divide-y divide-text-primary/20 bg-background-primary px-5 text-center">
								{outcomes.map(({ value, label }) => (
									<div key={label} className="py-5">
										<div className="title text-4xl text-accent">{value}</div>
										<div className="text-xl leading-tight text-text-primary">
											{label}
										</div>
									</div>
								))}
							</div>
						}
						imageFit="cover"
						cardColor="#121316"
						orientation="portrait"
						finish="glossy"
						cornerRadius={0.3}
						size={desktop ? 0.94 : 0.74}
						anchor="center"
						topInset={desktop ? 0 : 14}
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
