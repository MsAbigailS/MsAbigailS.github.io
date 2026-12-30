import { Card } from "@/components/Card.tsx";

export function SandboxStudy() {
	return (
		<article>
			<Card variant="spotlight" size="md" shape="wide" orientation="landscape">
				<div className="grid gap-6 md:grid-cols-[1fr_1.25fr] md:gap-12">
					<div>
						<p className="tech-title mb-4 text-xs text-accent">
							Happyverse / Case study
						</p>
						<h3 className="title text-balance text-3xl sm:text-4xl">
							Enterprise AI Sandbox
						</h3>
						<p className="mt-4 leading-relaxed text-text-primary/85">
							An enterprise customer needed to see how our conversational AI
							would work in their own workflow.
						</p>
					</div>
					<dl className="grid gap-5 leading-relaxed text-text-primary/85">
						<div>
							<dt className="mb-1 font-semibold text-text-primary">
								Why a separate environment?
							</dt>
							<dd>
								Customizing the shared product would have tied customer-specific
								changes to the main platform. An isolated sandbox let me tailor
								the entire experience for one customer.
							</dd>
						</div>
						<div>
							<dt className="mb-1 font-semibold text-text-primary">
								What I built
							</dt>
							<dd>
								I rebuilt the conversation flow end to end, created a dedicated
								frontend and deployed the sandbox independently on Amazon ECS.
							</dd>
						</div>
						<div className="border-t border-text-primary/15 pt-4">
							<dt className="sr-only">Outcome</dt>
							<dd>
								The sandbox secured{" "}
								<strong className="whitespace-nowrap text-accent">
									$80K ARR
								</strong>{" "}
								for Happyverse.
							</dd>
						</div>
					</dl>
				</div>
			</Card>
		</article>
	);
}
