import { tools, toolGroups } from "@/data/tools";
import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Tools and projects by Sudeepta Sarkar";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
	return ogCard({
		slug: "tools",
		title: "Tools & Projects",
		eyebrow: `${tools.length} things I have built`,
		summary: "Developer tools, desktop and mobile apps, and web products.",
		tags: [...toolGroups],
	});
}
