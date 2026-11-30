import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/Button.tsx";
import { useSocials } from "@/hooks/useSocials.tsx";

const COPY_FEEDBACK_MS = 1500;

type Social = ReturnType<typeof useSocials>["socials"][number];

const SocialButton = ({ social }: { social: Social }) => {
	const openLink = useCallback(() => {
		window.open(social.link.url, "_blank", "noopener,noreferrer");
	}, [social.link.url]);

	return (
		<Button
			label={social.name}
			icon={social.icon}
			variant={social.variant}
			onClick={openLink}
			aria={`open ${social.link.anchor}`}
			size="md"
		/>
	);
};

export const ContactActions = (props: { email: string }) => {
	const { socials } = useSocials();
	const [copyCount, setCopyCount] = useState<number>(0);
	const copied: boolean = copyCount > 0;

	useEffect(() => {
		if (copyCount === 0) {
			return;
		}
		const timer = setTimeout(() => setCopyCount(0), COPY_FEEDBACK_MS);
		return () => clearTimeout(timer);
	}, [copyCount]);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(props.email);
			setCopyCount((count) => count + 1);
		} catch {
			setCopyCount(0);
		}
	};
	return (
		<div className="grid w-full grid-cols-2 items-center gap-2.5 max-md:[&>button]:min-h-11 max-md:[&>button]:px-3 max-md:[&>button:last-child]:col-span-full md:flex md:w-auto md:flex-wrap">
			{socials.map((social) => (
				<SocialButton key={social.name} social={social} />
			))}
			<Button
				label={copied ? "Copied!" : "Copy Email"}
				aria="Copy Email"
				icon={
					<span
						aria-hidden="true"
						data-icon="inline-start"
						className="inline-grid size-[1em] shrink-0 *:col-start-1 *:row-start-1 *:size-full motion-safe:*:transition-opacity motion-safe:*:duration-200"
					>
						<Copy className={copied ? "opacity-0" : "opacity-100"} />
						<Check className={copied ? "opacity-100" : "opacity-0"} />
					</span>
				}
				onClick={handleCopyEmail}
				size="md"
			/>
		</div>
	);
};
