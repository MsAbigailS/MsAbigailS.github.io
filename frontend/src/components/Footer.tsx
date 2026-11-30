import { useMemo } from "react";
import { ContactActions } from "@/components/ContactActions.tsx";
import { useMe } from "@/hooks/useMe.tsx";

export const Footer = () => {
	const me: ReturnType<typeof useMe> = useMe();

	const name: string = useMemo(
		() =>
			me.name
				.toUpperCase()
				.split(" ")
				.map((value) => value.charAt(0))
				.join("."),
		[me],
	);

	return (
		<footer className="footer overflow-x-clip px-4 md:px-gutter">
			<div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-4">
				<div className="flex flex-wrap items-center gap-x-4 gap-y-1">
					<span>{name}</span>
					<span>{me.title}</span>
				</div>
				<ContactActions email={me.email} />
			</div>
		</footer>
	);
};
