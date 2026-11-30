import type { Metadata } from "next";
import ToolGallery from "@/components/tools/ToolGallery";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = `Tools & Projects | ${SITE_NAME}`;
const description =
	"Developer tools, apps and web products built by Sudeepta Sarkar: MCP servers, VS Code extensions, desktop apps and more.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title,
	description,
	alternates: { canonical: "/tools" },
	openGraph: { title, description, url: "/tools", siteName: SITE_NAME, type: "website" },
	twitter: { card: "summary_large_image", title, description },
};

export default function ToolsPage() {
	return <ToolGallery />;
}
