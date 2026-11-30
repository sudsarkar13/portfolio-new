import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ToolDetails from "@/components/tools/ToolDetails";
import { tools } from "@/data/tools";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every project is built ahead of time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
	return tools.map(({ slug }) => ({ slug }));
}

const findTool = async (params: Props["params"]) => {
	const { slug } = await params;
	return tools.find((tool) => tool.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const tool = await findTool(params);
	if (!tool) return {};
	const title = `${tool.title} | ${SITE_NAME}`;
	const description = tool.summary;
	const url = `/tools/${tool.slug}`;
	return {
		metadataBase: new URL(SITE_URL),
		title,
		description,
		keywords: [tool.title, tool.category, ...tool.stack],
		alternates: { canonical: url },
		openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
		twitter: { card: "summary_large_image", title, description },
	};
}

export default async function ToolPage({ params }: Props) {
	const tool = await findTool(params);
	if (!tool) notFound();
	return <ToolDetails tool={tool} />;
}
