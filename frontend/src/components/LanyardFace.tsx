import { getFontEmbedCSS, toCanvas } from "html-to-image";
import { type ReactNode, useEffect, useRef } from "react";

// Both faces share the same font families. Capture their common parent once.
const fontCache = new WeakMap<HTMLElement, Promise<string>>();
function embeddedFonts(face: HTMLElement) {
	const container = face.parentElement?.parentElement ?? face;
	let css = fontCache.get(container);
	if (!css) {
		css = getFontEmbedCSS(container);
		fontCache.set(container, css);
		css.catch(() => fontCache.delete(container));
	}
	return css;
}
interface LanyardFaceProps {
	readonly side: "front" | "back";
	readonly aspectRatio: string;
	readonly textureWidth: number;
	readonly children: ReactNode;
	readonly onCapture: (
		side: "front" | "back",
		canvas: HTMLCanvasElement | null | undefined,
	) => void;
}

export const LanyardFace = (props: LanyardFaceProps) => {
	const faceRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const face = faceRef.current;
		if (!face) {
			return;
		}
		let revision = 0;
		let frame = 0;

		const scheduleCapture = () => {
			const current = ++revision;
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(async () => {
				try {
					await Promise.all([
						document.fonts.ready,
						...Array.from(face.querySelectorAll("img"), (image) =>
							image.decode(),
						),
					]);
					if (current !== revision) {
						return;
					}
					const canvas = await toCanvas(face, {
						fontEmbedCSS: await embeddedFonts(face),
						pixelRatio: props.textureWidth / face.clientWidth,
					});
					if (current === revision) {
						props.onCapture(props.side, canvas);
					}
				} catch {
					if (current === revision) {
						// Use the face's image or card color if its content can't be captured.
						props.onCapture(props.side, null);
					}
				}
			});
		};

		const observer = new MutationObserver(scheduleCapture);
		observer.observe(face, {
			attributes: true,
			characterData: true,
			childList: true,
			subtree: true,
		});
		scheduleCapture();
		return () => {
			++revision;
			observer.disconnect();
			cancelAnimationFrame(frame);
			props.onCapture(props.side, undefined);
		};
	}, [props.side, props.textureWidth, props.onCapture]);

	return (
		<div
			aria-hidden="true"
			inert={true}
			className="absolute right-full top-0 w-64 pointer-events-none"
		>
			<div
				ref={faceRef}
				style={{ aspectRatio: props.aspectRatio }}
				className="w-full overflow-hidden"
			>
				{props.children}
			</div>
		</div>
	);
};
