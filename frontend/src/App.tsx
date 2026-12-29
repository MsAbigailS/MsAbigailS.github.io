import "@/index.css";
import { Footer } from "@/components/Footer.tsx";
import { Navbar } from "@/components/Navbar.tsx";
import { ExperienceSection } from "@/components/sections/ExperienceSection.tsx";
import { HackathonSection } from "@/components/sections/HackathonSection.tsx";
import { Hero } from "@/components/sections/Hero.tsx";
import { ProjectsSection } from "@/components/sections/ProjectsSection.tsx";

export function App() {
	return (
		<div className="flex min-h-dvh flex-col">
			<div className="mx-auto w-full max-w-content flex-1 overflow-clip pb-card-inset max-md:px-4 md:w-[calc(100%-2*var(--spacing-gutter))]">
				<Navbar />
				<Hero />
				<ExperienceSection index={1} />
				<ProjectsSection index={2} />
				<HackathonSection index={3} />
			</div>
			<Footer />
		</div>
	);
}
