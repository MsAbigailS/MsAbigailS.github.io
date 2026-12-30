import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useSocials } from "@/hooks/useSocials.tsx";

export const ContactActions = ({ email }: { email: string }) => {
	const { socials } = useSocials();
	const [feedback, setFeedback] = useState("");
	useEffect(() => {
		if (!feedback) {
			return;
		}
		const timer = setTimeout(() => setFeedback(""), 3500);
		return () => clearTimeout(timer);
	}, [feedback]);
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email);
			setFeedback("Copied!");
		} catch {
			setFeedback("Copy unavailable. Select the address to copy it.");
		}
	}
	return (
		<div className="flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 font-inter text-sm md:max-lg:grid md:max-lg:grid-cols-[auto_1fr]">
			<div className="flex min-w-0 max-w-full items-center rounded-xl md:max-lg:col-span-full md:max-lg:justify-self-start bg-accent text-accent-foreground">
				<a
					className="flex min-h-11 min-w-0 items-center gap-2 px-3 font-medium hover:underline"
					href={`mailto:${email}`}
				>
					<Mail className="size-4 shrink-0 max-sm:hidden" aria-hidden="true" />
					<span className="[overflow-wrap:anywhere] select-text">{email}</span>
				</a>
				<button
					type="button"
					aria-label="Copy Email"
					title="Copy email address"
					onClick={copyEmail}
					className="grid size-11 shrink-0 cursor-pointer place-items-center border-l border-current/20"
				>
					{feedback === "Copied!" ? <Check size={17} /> : <Copy size={17} />}
				</button>
			</div>
			{socials.map(({ name, link, icon: Icon }) => (
				<a
					key={name}
					href={link.url}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex min-h-11 items-center gap-2 hover:text-accent hover:underline"
				>
					<Icon aria-hidden="true" size={16} />
					{name}
				</a>
			))}
			<span role="status" className="basis-full text-accent empty:hidden">
				{feedback}
			</span>
		</div>
	);
};
