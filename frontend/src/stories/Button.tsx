import { omitProps } from "@/lib/omitProps.ts";
import React from "react";

import "./button.css";

export interface ButtonProps {
	/** Is this the principal call to action on the page? */
	primary?: boolean;
	/** What background color to use */
	backgroundColor?: string;
	/** How large should the button be? */
	size?: "small" | "medium" | "large";
	/** Button contents */
	label: string;
	/** Optional click handler */
	onClick?: () => void;
}

/** Primary UI component for user interaction */
export const Button = (props: ButtonProps) => {
	const mode =
		(props.primary ?? false)
			? "storybook-button--primary"
			: "storybook-button--secondary";
	return (
		<button
			type="button"
			className={[
				"storybook-button",
				`storybook-button--${props.size ?? "medium"}`,
				mode,
			].join(" ")}
			style={{ backgroundColor: props.backgroundColor }}
			{...omitProps(props, "primary", "size", "backgroundColor", "label")}
		>
			{props.label}
		</button>
	);
};
