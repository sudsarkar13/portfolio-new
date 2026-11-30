import { tools } from "@/data/tools";
import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "A project by Sudeepta Sarkar";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
	return tools.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const tool = tools.find((item) => item.slug === slug)!;
	return ogCard({
		slug,
		title: tool.title,
		eyebrow: tool.category,
		summary: tool.summary,
		tags: tool.stack,
		logo: tool.logo,
	});
}
