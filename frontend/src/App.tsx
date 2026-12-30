import { useEffect, useId } from "react";
import "@/index.css";
import { Footer } from "@/components/Footer.tsx";
import { Navbar } from "@/components/Navbar.tsx";
import { ExperienceSection } from "@/components/sections/ExperienceSection.tsx";
import { HackathonSection } from "@/components/sections/HackathonSection.tsx";
import { Hero } from "@/components/sections/Hero.tsx";
import { ProjectsSection } from "@/components/sections/ProjectsSection.tsx";

export function App() {
	const mainId = useId();
	useEffect(() => {
		const hash = location.hash;
		const target = document.getElementById(hash.slice(1));
		if (!target?.matches("section[id]")) {
			return;
		}
		// Native fragment navigation may run before the final font metrics are available.
		// Leave history restoration and any subsequent user navigation alone.
		const [navigation] = performance.getEntriesByType("navigation");
		if (
			navigation instanceof PerformanceNavigationTiming &&
			navigation.type === "back_forward"
		) {
			return;
		}
		const controller = new AbortController();
		const cancel = () => controller.abort();
		for (const event of [
			"wheel",
			"touchstart",
			"pointerdown",
			"keydown",
			"hashchange",
		]) {
			globalThis.addEventListener(event, cancel, {
				signal: controller.signal,
				passive: true,
			});
		}
		const align = async () => {
			await document.fonts.ready;
			if (!controller.signal.aborted && location.hash === hash) {
				target.scrollIntoView({ behavior: "instant" });
			}
			cancel();
		};
		if (document.readyState === "complete") {
			align();
		} else {
			globalThis.addEventListener("load", align, {
				once: true,
				signal: controller.signal,
			});
		}
		return cancel;
	}, []);
	return (
		<div className="flex min-h-dvh flex-col">
			<div className="mx-auto w-full max-w-content flex-1 overflow-clip pb-card-inset max-md:px-4 md:w-[calc(100%-2*var(--spacing-gutter))]">
				<a href={`#${mainId}`} className="sr-only focus:not-sr-only">
					Skip to content
				</a>
				<Navbar />
				<main id={mainId} tabIndex={-1} className="focus:outline-none">
					<Hero />
					<ExperienceSection index={1} />
					<ProjectsSection index={2} />
					<HackathonSection index={3} />
				</main>
			</div>
			<Footer />
		</div>
	);
}
