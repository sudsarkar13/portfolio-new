import type { MetadataRoute } from "next";
import { tools } from "@/data/tools";
import { SITE_URL } from "@/lib/site";

const pages = [
	"",
	"/tools",
	"/resume",
	"/work",
	"/certificates",
	"/contact",
	"/privacy-policy",
	"/terms-conditions",
	"/cancellations",
];

export default function sitemap(): MetadataRoute.Sitemap {
	return [...pages, ...tools.map((tool) => `/tools/${tool.slug}`)].map(
		(path) => ({ url: `${SITE_URL}${path}` })
	);
}
