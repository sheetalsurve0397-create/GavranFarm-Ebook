import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guide-CpchP0KJ.js
var $$splitComponentImporter = () => import("./guide-CqwP_JE5.mjs");
var Route = createFileRoute("/guide")({
	validateSearch: (search) => typeof search["unlock"] === "string" ? { unlock: search["unlock"] } : {},
	head: () => ({ meta: [
		{ title: "धडा 1 मोफत वाचा | GavRan Farm ई-बुक" },
		{
			name: "description",
			content: "गावरान कुक्कुटपालन ई-बुकचा पहिला धडा मोफत वाचा."
		},
		{
			property: "og:title",
			content: "धडा 1 मोफत | GavRan Farm"
		},
		{
			property: "og:description",
			content: "शून्यापासून विक्रीपर्यंत — पहिला धडा मोफत."
		},
		{
			property: "og:type",
			content: "article"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
