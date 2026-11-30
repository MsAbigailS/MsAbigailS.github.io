export function omitProps<Props extends object, Key extends keyof Props>(
	props: Props,
	...keys: Key[]
): Omit<Props, Key> {
	const forwarded = { ...props };
	for (const key of keys) {
		delete forwarded[key];
	}
	return forwarded;
}
