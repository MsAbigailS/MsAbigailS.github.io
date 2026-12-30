import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import {
	type KeyboardEvent,
	type MouseEvent,
	useCallback,
	useRef,
	useState,
} from "react";
import type { Project } from "@/data/Projects.ts";

export function ProjectGallery({
	title,
	previews,
}: {
	title: string;
	previews: NonNullable<Project["previews"]>;
}) {
	const dialog = useRef<HTMLDialogElement>(null);
	const [index, setIndex] = useState(0);
	const current = previews[index];
	const move = useCallback(
		(step: number) => {
			setIndex((i) => (i + step + previews.length) % previews.length);
		},
		[previews.length],
	);
	const openImage = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
		if (
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey ||
			!dialog.current?.showModal
		) {
			return;
		}
		event.preventDefault();
		setIndex(Number(event.currentTarget.dataset.index));
		dialog.current.showModal();
	}, []);
	const navigate = useCallback(
		(event: KeyboardEvent<HTMLDialogElement>) => {
			if (event.key === "ArrowLeft") {
				move(-1);
			}
			if (event.key === "ArrowRight") {
				move(1);
			}
		},
		[move],
	);
	const close = useCallback(() => dialog.current?.close(), []);
	const previous = useCallback(() => move(-1), [move]);
	const next = useCallback(() => move(1), [move]);
	if (!current) {
		return null;
	}
	const control =
		"grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20";
	return (
		<>
			<div className="relative flex aspect-[2/1] items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-br from-[#35425b] to-[#171b23] p-3">
				{previews
					.filter((image) => !image.galleryOnly)
					.map((image, i) => (
						<a
							key={image.file}
							href={`/${image.file}`}
							aria-label={`Enlarge ${title} screenshot ${i + 1}`}
							aria-haspopup="dialog"
							className="h-full min-w-0 cursor-zoom-in rounded-md hover:brightness-110"
							data-index={previews.indexOf(image)}
							onClick={openImage}
						>
							<img
								loading="lazy"
								className="h-full rounded-md object-contain shadow-lg"
								src={`/${image.file}`}
								alt={image.alt}
							/>
						</a>
					))}
				<span className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-2 rounded-md bg-black/85 px-2 py-1 font-mono text-xs text-white">
					<Expand size={14} />
					{previews.length} views
				</span>
			</div>
			<dialog
				ref={dialog}
				aria-label={`${title} screenshots`}
				className="fixed inset-0 m-auto w-fit max-w-[96vw] rounded-xl bg-background-primary p-3 text-text-primary backdrop:bg-black/85 sm:p-5"
				onKeyDown={navigate}
			>
				<div className="mb-3 flex items-center justify-between gap-4">
					<span className="title text-2xl">{title}</span>
					<button
						type="button"
						aria-label="Close gallery"
						onClick={close}
						className={control}
					>
						<X size={18} />
					</button>
				</div>
				<img
					src={`/${current.file}`}
					alt={current.alt}
					loading="lazy"
					className="mx-auto max-h-[65dvh] max-w-full rounded-md object-contain"
				/>
				<div className="mt-3 flex items-center justify-between gap-2">
					<button
						type="button"
						aria-label="Previous screenshot"
						className={control}
						onClick={previous}
					>
						<ArrowLeft size={18} />
					</button>
					<p className="max-w-96 text-center text-sm" aria-live="polite">
						{index + 1} / {previews.length} · {current.alt}
					</p>
					<button
						type="button"
						aria-label="Next screenshot"
						className={control}
						onClick={next}
					>
						<ArrowRight size={18} />
					</button>
				</div>
			</dialog>
		</>
	);
}
