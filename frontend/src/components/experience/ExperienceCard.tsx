import { Impact } from "@/components/Impact.tsx";
import type { Experience } from "@/data/Experience.ts";

export const ExperienceCard = ({
	experience,
}: {
	readonly experience: Experience;
}) => {
	const { company, roles } = experience;
	return (
		<article className="grid gap-3 py-7 md:grid-cols-[22%_1fr] md:gap-6 md:py-9">
			<h3 className="title text-2xl leading-tight lg:text-3xl">
				{company.link ? (
					<a
						href={company.link.url}
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-accent"
					>
						{company.name}
					</a>
				) : (
					company.name
				)}
			</h3>
			<ol className="min-w-0 divide-y divide-text-primary/10">
				{roles.map((role) => (
					<li
						key={role.start + role.title}
						className="grid gap-x-5 gap-y-3 py-6 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,1fr)_10.5rem]"
					>
						{role.title.length > 0 && (
							<h4 className="text-lg font-semibold leading-tight text-accent">
								{role.title}
							</h4>
						)}
						<p className="font-mono text-xs leading-6 text-text-primary/75 lg:col-start-2 lg:text-right">
							{role.start === role.end
								? role.start
								: `${role.start} — ${role.end ?? "Present"}`}
						</p>
						{role.impacts.length > 0 && (
							<ul className="max-w-reading space-y-2 text-base leading-relaxed text-text-primary/85 lg:col-start-1">
								{role.impacts.map((impact) => (
									<li key={impact}>
										<Impact text={impact} />
									</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ol>
		</article>
	);
};
