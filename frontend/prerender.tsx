import { file, write } from "bun";
import { renderToString } from "react-dom/server";
import { App } from "./src/App.tsx";

const path = "dist-vite/index.html";
const html = await file(path).text();
const mount = '<div id="root"></div>';
if (!html.includes(mount)) {
	throw new Error("Missing React mount in Vite output");
}
const markup = renderToString(<App />);
await write(
	path,
	html.replace(mount, () => `<div id="root">${markup}</div>`),
);
