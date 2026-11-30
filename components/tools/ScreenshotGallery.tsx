"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import type { ToolImage } from "@/data/tools";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const arrow = `flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary hover:bg-accent-hover ${focusRing} focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary`;

export default function ScreenshotGallery({ images }: { images: ToolImage[] }) {
	const [index, setIndex] = useState(0);
	const image = images[index];
	const step = (by: number) => setIndex((index + by + images.length) % images.length);

	return (
		<div className="flex flex-col gap-3">
			<Dialog>
				<DialogTrigger
					className={`group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#27272c] ${focusRing}`}>
					<Image
						key={image.src}
						src={image.src}
						alt={image.alt}
						fill
						priority
						sizes="(min-width: 1200px) 640px, 100vw"
						className="object-contain animate-in fade-in-0 duration-300"
					/>
					<span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary/80 text-white transition-colors group-hover:text-accent">
						<Maximize2 className="h-4 w-4" aria-hidden="true" />
						<span className="sr-only">Enlarge</span>
					</span>
				</DialogTrigger>
				<DialogContent
					className="max-h-[95vh] w-[95vw] max-w-6xl overflow-y-auto border-white/10 bg-primary p-4 text-white [&>button]:ring-offset-primary [&>button:focus]:ring-accent"
					onKeyDown={(event) => {
						if (images.length < 2) return;
						if (event.key === "ArrowLeft") step(-1);
						if (event.key === "ArrowRight") step(1);
					}}>
					<DialogTitle className="pr-8 text-sm font-medium">{image.alt}</DialogTitle>
					<DialogDescription className="sr-only">
						Screenshot {index + 1} of {images.length}
					</DialogDescription>
					<Image
						src={image.src}
						alt={image.alt}
						width={image.width}
						height={image.height}
						sizes="95vw"
						className="mx-auto h-auto max-h-[calc(95vh-9rem)] w-auto max-w-full object-contain"
					/>
					{images.length > 1 && (
						<div className="flex items-center justify-center gap-4">
							<button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={arrow}>
								<ChevronLeft aria-hidden="true" />
							</button>
							<span aria-live="polite" className="text-sm text-white/60">
								{index + 1} / {images.length}
							</span>
							<button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={arrow}>
								<ChevronRight aria-hidden="true" />
							</button>
						</div>
					)}
				</DialogContent>
			</Dialog>
			{images.length > 1 && (
				<div className="flex gap-3">
					{images.map((item, position) => (
						<button
							key={item.src}
							type="button"
							onClick={() => setIndex(position)}
							aria-label={`Show: ${item.alt}`}
							aria-current={position === index}
							className={`relative aspect-[16/10] w-24 overflow-hidden rounded-md border-2 transition ${focusRing} ${
								position === index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
							}`}>
							<Image src={item.src} alt="" fill sizes="96px" className="object-cover" />
						</button>
					))}
				</div>
			)}
		</div>
	);
}
