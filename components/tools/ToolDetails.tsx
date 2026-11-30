"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	ArrowRight,
	BookOpen,
	Download,
	ExternalLink,
	Lock,
	Package,
	Store,
} from "lucide-react";
import { FiGithub } from "react-icons/fi";
import CodeBlock from "@/components/tools/CodeBlock";
import ScreenshotGallery from "@/components/tools/ScreenshotGallery";
import { ProjectCover, ProjectLogo } from "@/components/tools/ProjectArt";
import { tools, type Tool, type ToolLinkKind } from "@/data/tools";

const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-primary";

const linkIcons: Record<ToolLinkKind, React.ComponentType<{ size?: number }>> = {
	live: ExternalLink,
	github: FiGithub,
	marketplace: Store,
	package: Package,
	docs: BookOpen,
	download: Download,
};

// Each panel rises into view as the page is scrolled.
function Panel({
	title,
	delay = 0,
	children,
}: {
	title: string;
	delay?: number;
	children: React.ReactNode;
}) {
	return (
		<motion.section
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-40px" }}
			transition={{ duration: 0.35, delay }}
			className="min-w-0 rounded-xl border border-white/10 bg-[#27272c] p-6">
			<h2 className="mb-4 text-2xl font-semibold text-accent">{title}</h2>
			{children}
		</motion.section>
	);
}

function BulletList({ items }: { items: string[] }) {
	return (
		<ul className="list-disc space-y-2 pl-5 text-white/60">
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	);
}

function Neighbour({ tool, next }: { tool: Tool; next?: boolean }) {
	return (
		<Link
			href={`/tools/${tool.slug}`}
			className={`group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition-colors hover:border-accent/60 ${
				next ? "sm:flex-row-reverse sm:text-right" : ""
			} ${focusRing}`}>
			<ProjectLogo tool={tool} size={48} />
			<span className="min-w-0 flex-1">
				<span className="block text-xs text-white/60">{next ? "Next" : "Previous"}</span>
				<span className="block break-words font-bold group-hover:text-accent">{tool.title}</span>
			</span>
			{next ? (
				<ArrowRight aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
			) : (
				<ArrowLeft aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-x-1" />
			)}
		</Link>
	);
}

export default function ToolDetails({ tool }: { tool: Tool }) {
	const position = tools.findIndex((item) => item.slug === tool.slug);
	const previous = tools[(position - 1 + tools.length) % tools.length];
	const next = tools[(position + 1) % tools.length];

	return (
		<motion.section
			// a new key per project, so the page fades in again on Previous and Next
			key={tool.slug}
			initial={{ opacity: 0 }}
			animate={{
				opacity: 1,
				transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
			}}
			className="min-h-[80vh] py-12">
			<div className="container mx-auto">
				<Link
					href="/tools"
					className={`mb-8 inline-flex items-center gap-2 rounded-sm text-sm text-white/60 transition-colors duration-300 hover:text-accent ${focusRing}`}>
					<ArrowLeft className="h-4 w-4" aria-hidden="true" />
					All projects
				</Link>

				<div className="mb-12 grid grid-cols-1 gap-[30px] xl:grid-cols-2">
					<div className="flex min-w-0 flex-col gap-6">
						<div className="flex items-center gap-4">
							<ProjectLogo tool={tool} size={72} />
							<div className="min-w-0">
								<p className="font-bold text-white/60">{tool.category}</p>
								<h1 className="text-[30px] xl:text-[42px] font-bold leading-tight break-words">
									{tool.title}
								</h1>
							</div>
						</div>
						{tool.status && (
							<p className="w-fit rounded-full border border-accent/40 px-3 text-xs leading-6 text-accent">
								{tool.status}
							</p>
						)}
						<p className="text-white/60">{tool.summary}</p>
						{tool.stack.length > 0 && (
							<ul aria-label="Built with" className="flex flex-wrap gap-2">
								{tool.stack.map((item) => (
									<li key={item}>
										<Link
											href={`/tools?tech=${encodeURIComponent(item)}`}
											title={`Projects using ${item}`}
											className={`block rounded-full bg-white/5 px-4 text-sm leading-8 text-accent transition-colors hover:bg-accent hover:text-primary ${focusRing}`}>
											{item}
										</Link>
									</li>
								))}
							</ul>
						)}
						{tool.links.length > 0 && (
							<div className="flex flex-wrap gap-3">
								{tool.links.map((link, index) => {
									const Icon = linkIcons[link.kind];
									return (
										<a
											key={link.href}
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											className={`flex h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors ${focusRing} ${
												index === 0
													? "bg-accent text-primary hover:bg-accent-hover"
													: "bg-white/5 hover:text-accent"
											}`}>
											<Icon size={18} />
											{link.label}
										</a>
									);
								})}
							</div>
						)}
						{tool.status === "Private" && (
							<p className="flex items-center gap-2 text-sm text-white/60">
								<Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
								The source code is private.
							</p>
						)}
					</div>
					<div className="min-w-0">
						{tool.screenshots ? (
							<ScreenshotGallery images={tool.screenshots} />
						) : (
							<div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
								<ProjectCover tool={tool} sizes="(min-width: 1200px) 640px, 100vw" />
							</div>
						)}
					</div>
				</div>

				<div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
					{tool.features && (
						<Panel title={tool.featuresTitle ?? "Features"}>
							<BulletList items={tool.features} />
						</Panel>
					)}
					{tool.install && (
						<Panel title="Install" delay={0.1}>
							<ol className="flex flex-col gap-4">
								{tool.install.map((step) => (
									<li key={step.label} className="flex min-w-0 flex-col gap-2">
										<p className="text-white/60">{step.label}</p>
										{step.code && <CodeBlock code={step.code} label={step.label} />}
									</li>
								))}
							</ol>
						</Panel>
					)}
					{tool.requirements && (
						<Panel title="Requirements">
							<BulletList items={tool.requirements} />
						</Panel>
					)}
					{tool.notes && (
						<Panel title="Good to know" delay={0.1}>
							<BulletList items={tool.notes} />
						</Panel>
					)}
				</div>

				<nav aria-label="More projects" className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Neighbour tool={previous} />
					<Neighbour tool={next} next />
				</nav>
			</div>
		</motion.section>
	);
}
