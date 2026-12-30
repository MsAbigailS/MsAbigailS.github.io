// Keep each metric with its unit, including ranges and currency.
export function Impact({ text }: { text: string }) {
	return text
		.split(
			/(\$?\d[\d,]*(?:K ARR|% to \d+%|%|\+ months|\+ assets| agents| languages))/gu,
		)
		.map((part, i) =>
			i % 2 ? (
				<strong key={part} className="whitespace-nowrap font-bold text-accent">
					{part}
				</strong>
			) : (
				part
			),
		);
}
