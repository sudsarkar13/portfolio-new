import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Tool } from "@/data/tools";
import { hueFor, initialsFor } from "@/lib/project-art";

const tileStyle = (slug: string) => ({
	background: `linear-gradient(135deg, hsl(${hueFor(slug)} 45% 22%), #1c1c22 75%)`,
});

// The logo, or an initials tile when a project has none.
export function ProjectLogo({
	tool,
	size,
	className,
}: {
	tool: Tool;
	size: number;
	className?: string;
}) {
	const box = cn("shrink-0 rounded-xl border border-white/10", className);
	if (tool.logo) {
		return (
			<Image
				src={tool.logo}
				alt=""
				width={size}
				height={size}
				className={cn(box, "object-cover bg-primary")}
				style={{ width: size, height: size }}
			/>
		);
	}
	return (
		<span
			aria-hidden="true"
			className={cn(box, "flex items-center justify-center font-extrabold text-accent")}
			style={{ ...tileStyle(tool.slug), width: size, height: size, fontSize: size * 0.34 }}>
			{initialsFor(tool.title)}
		</span>
	);
}

// The first screenshot, or generated artwork when a project has none.
export function ProjectCover({
	tool,
	sizes,
	priority,
	className,
}: {
	tool: Tool;
	sizes: string;
	priority?: boolean;
	className?: string;
}) {
	const image = tool.screenshots?.[0];
	if (image) {
		return (
			<Image
				src={image.src}
				alt=""
				fill
				sizes={sizes}
				priority={priority}
				className={cn("object-cover object-left-top", className)}
			/>
		);
	}
	return (
		<div
			aria-hidden="true"
			className={cn("absolute inset-0 flex items-center justify-center", className)}
			style={tileStyle(tool.slug)}>
			{tool.logo ? (
				<ProjectLogo tool={tool} size={104} />
			) : (
				<span className="text-6xl font-extrabold text-transparent text-outline">
					{initialsFor(tool.title)}
				</span>
			)}
		</div>
	);
}
