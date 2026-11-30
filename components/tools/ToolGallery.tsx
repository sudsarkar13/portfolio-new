"use client";

import React, { Suspense, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProjectCover, ProjectLogo } from "@/components/tools/ProjectArt";
import { toolGroups, tools, type Tool, type ToolGroup } from "@/data/tools";

const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-primary";

// Search and filters live in the address, so they survive Back, can be shared
// and follow links such as the header's "Tools".
interface Filters {
	query: string;
	group: ToolGroup | null;
	tech: string | null;
}

const readFilters = (params: URLSearchParams): Filters => ({
	query: params.get("q") ?? "",
	group: toolGroups.find((name) => name === params.get("group")) ?? null,
	tech: params.get("tech"),
});

function setFilters(next: Record<string, string | null>) {
	const params = new URLSearchParams(window.location.search);
	for (const [key, value] of Object.entries(next)) {
		if (value) params.set(key, value);
		else params.delete(key);
	}
	const suffix = params.size ? `?${params}` : "";
	// Next.js keeps useSearchParams in step with replaceState
	window.history.replaceState(null, "", window.location.pathname + suffix);
}

const matches = (tool: Tool, query: string) =>
	[tool.title, tool.category, tool.group, tool.summary, ...tool.stack]
		.join(" ")
		.toLowerCase()
		.includes(query.trim().toLowerCase());

// A soft light that follows the pointer over a card.
const trackPointer = (event: React.PointerEvent<HTMLElement>) => {
	const box = event.currentTarget.getBoundingClientRect();
	event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
	event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

function ToolCard({ tool, priority }: { tool: Tool; priority: boolean }) {
	return (
		<Link
			href={`/tools/${tool.slug}`}
			onPointerMove={trackPointer}
			className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#27272c] transition duration-300 hover:-translate-y-1 hover:border-accent/60 motion-reduce:transform-none ${focusRing}`}>
			<div className="relative aspect-[16/10] overflow-hidden">
				<ProjectCover
					tool={tool}
					priority={priority}
					sizes="(min-width: 1200px) 380px, (min-width: 768px) 50vw, 100vw"
					className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
				/>
				{tool.status && (
					<span className="absolute right-3 top-3 rounded-full bg-primary/90 px-3 text-xs leading-6 text-accent">
						{tool.status}
					</span>
				)}
			</div>
			<div className="flex flex-1 flex-col gap-3 p-5">
				<div className="flex items-center gap-3">
					<ProjectLogo tool={tool} size={48} />
					<div className="min-w-0">
						<h2 className="text-lg font-bold leading-tight break-words group-hover:text-accent transition-colors duration-300">
							{tool.title}
						</h2>
						<p className="text-xs text-white/60">{tool.category}</p>
					</div>
					<ArrowUpRight
						aria-hidden="true"
						className="ml-auto shrink-0 text-white/40 transition duration-300 group-hover:rotate-45 group-hover:text-accent"
					/>
				</div>
				<p className="line-clamp-3 text-sm text-white/60">{tool.summary}</p>
				{tool.stack.length > 0 && (
					<ul className="mt-auto flex flex-wrap gap-2">
						{tool.stack.slice(0, 3).map((item) => (
							<li key={item} className="rounded-full bg-white/5 px-3 text-xs leading-6 text-accent">
								{item}
							</li>
						))}
						{tool.stack.length > 3 && (
							<li className="text-xs leading-6 text-white/60">+{tool.stack.length - 3}</li>
						)}
					</ul>
				)}
			</div>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(240px_circle_at_var(--x)_var(--y),rgba(0,255,153,0.12),transparent_70%)]"
			/>
		</Link>
	);
}

function FilteredGallery() {
	return <Gallery {...readFilters(new URLSearchParams(useSearchParams()))} />;
}

// The server cannot know the filters, so it sends every card as the fallback.
export default function ToolGallery() {
	return (
		<Suspense fallback={<Gallery query="" group={null} tech={null} />}>
			<FilteredGallery />
		</Suspense>
	);
}

function Gallery({ query, group, tech }: Filters) {
	const searchBox = useRef<HTMLInputElement>(null);
	const searched = tools.filter(
		(tool) => matches(tool, query) && (!tech || tool.stack.includes(tech))
	);
	const shown = searched.filter((tool) => !group || tool.group === group);

	const chips = [null, ...toolGroups].map((name) => ({
		name,
		count: searched.filter((tool) => !name || tool.group === name).length,
	}));

	return (
		<motion.section
			initial={{ opacity: 0 }}
			animate={{
				opacity: 1,
				transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
			}}
			className="min-h-[80vh] py-12">
			<div className="container mx-auto">
				<h1 className="text-[30px] xl:text-[42px] font-bold leading-tight">
					Tools & Projects<span className="text-accent">.</span>
				</h1>
				<p className="mb-8 text-white/60">
					{tools.length} things I have built: developer tools, apps and web products.
				</p>

				<div className="mb-8 flex flex-col gap-4">
					<div className="relative max-w-md">
						<Search
							aria-hidden="true"
							className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
						/>
						<Input
							ref={searchBox}
							type="search"
							value={query}
							onChange={(event) => setFilters({ q: event.target.value })}
							placeholder="Search by name or technology"
							aria-label="Search projects"
							className="w-full pl-11"
						/>
					</div>
					<div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
						{chips.map(({ name, count }) => {
							const active = group === name;
							return (
								<button
									key={name ?? "all"}
									type="button"
									aria-pressed={active}
									onClick={() => setFilters({ group: name })}
									className={`rounded-full border px-4 text-sm leading-9 transition-colors duration-300 ${focusRing} ${
										active
											? "border-accent bg-accent text-primary font-semibold"
											: "border-white/10 text-white/60 hover:border-accent hover:text-accent"
									}`}>
									{name ?? "All"} <span className="opacity-70">{count}</span>
								</button>
							);
						})}
					</div>
					{tech && (
						<button
							type="button"
							onClick={() => {
								setFilters({ tech: null });
								searchBox.current?.focus();
							}}
							aria-label={`Remove the ${tech} filter`}
							className={`inline-flex w-fit items-center gap-2 rounded-full bg-white/5 px-4 text-sm leading-9 text-accent ${focusRing}`}>
							Built with {tech}
							<X className="h-4 w-4" aria-hidden="true" />
						</button>
					)}
					<p role="status" className="sr-only">
						{shown.length} projects shown
					</p>
				</div>

				<ul className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
					<AnimatePresence mode="popLayout" initial={false}>
						{shown.map((tool, index) => (
							<motion.li
								key={tool.slug}
								layout
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.95 }}
								transition={{ duration: 0.25 }}>
								<ToolCard tool={tool} priority={index < 3} />
							</motion.li>
						))}
					</AnimatePresence>
				</ul>

				{shown.length === 0 && (
					<div className="rounded-xl bg-[#27272c] p-10 text-center">
						<p className="mb-4 text-white/60">No project matches that search.</p>
						<button
							type="button"
							onClick={() => {
								setFilters({ q: null, group: null, tech: null });
								searchBox.current?.focus();
							}}
							className={`inline-flex items-center gap-2 rounded-sm text-accent ${focusRing}`}>
							<X className="h-4 w-4" aria-hidden="true" />
							Clear search and filter
						</button>
					</div>
				)}
			</div>
		</motion.section>
	);
}
