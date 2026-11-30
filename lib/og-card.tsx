import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";
import { hueFor, initialsFor } from "./project-art";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

// Images are inlined: the card is drawn at build time, before any server runs.
async function dataUrl(src?: string) {
	if (!src) return null;
	const type = src.endsWith(".png") ? "png" : "jpeg";
	const file = await readFile(join(process.cwd(), "public", src));
	return `data:image/${type};base64,${file.toString("base64")}`;
}

export async function ogCard(card: {
	slug: string;
	title: string;
	eyebrow: string;
	summary: string;
	tags: string[];
	logo?: string;
}) {
	const logo = await dataUrl(card.logo);
	const hue = hueFor(card.slug);
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: 72,
					color: "#ffffff",
					background: `linear-gradient(135deg, hsl(${hue}, 45%, 18%), #1c1c22 65%)`,
				}}>
				<div style={{ display: "flex", alignItems: "center", gap: 32 }}>
					{logo ? (
						// eslint-disable-next-line jsx-a11y/alt-text
						<img src={logo} width={128} height={128} style={{ borderRadius: 24 }} />
					) : (
						<div
							style={{
								width: 128,
								height: 128,
								borderRadius: 24,
								border: "2px solid #00ff99",
								color: "#00ff99",
								fontSize: 52,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
							}}>
							{initialsFor(card.title)}
						</div>
					)}
					<div style={{ display: "flex", fontSize: 32, color: "#00ff99" }}>
						{card.eyebrow}
					</div>
				</div>
				<div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
					<div style={{ display: "flex", fontSize: 76, lineHeight: 1.1 }}>{card.title}</div>
					<div style={{ display: "flex", fontSize: 32, lineHeight: 1.4, color: "#b4b4b8" }}>
						{card.summary}
					</div>
				</div>
				<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
					<div style={{ display: "flex", gap: 16, fontSize: 24 }}>
						{card.tags.slice(0, 5).map((tag) => (
							<div
								key={tag}
								style={{
									display: "flex",
									padding: "8px 20px",
									borderRadius: 999,
									background: "rgba(255,255,255,0.08)",
								}}>
								{tag}
							</div>
						))}
					</div>
					<div style={{ display: "flex", fontSize: 30 }}>
						{SITE_NAME}
						<span style={{ color: "#00ff99" }}>.</span>
					</div>
				</div>
			</div>
		),
		OG_SIZE
	);
}
