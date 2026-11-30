"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({ code, label }: { code: string; label: string }) {
	const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

	useEffect(() => {
		if (state === "idle") return;
		const timer = setTimeout(() => setState("idle"), 2000);
		return () => clearTimeout(timer);
	}, [state]);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(code);
			setState("copied");
		} catch {
			setState("failed");
		}
	};

	return (
		<div className="relative rounded-xl border border-white/10 bg-primary">
			<pre
				tabIndex={0}
				role="region"
				aria-label={label}
				className="overflow-x-auto rounded-xl p-4 pr-14 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
				{/* no ligatures: commands must read exactly as typed */}
				<code className="font-primary [font-variant-ligatures:none]">{code}</code>
			</pre>
			<button
				type="button"
				onClick={copy}
				aria-label={`Copy: ${label}`}
				className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-md bg-[#27272c] text-white/60 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
				{state === "copied" ? (
					<Check className="h-4 w-4 text-accent" aria-hidden="true" />
				) : (
					<Copy className="h-4 w-4" aria-hidden="true" />
				)}
			</button>
			<p role="status" className={state === "failed" ? "px-4 pb-3 text-xs text-white/60" : "sr-only"}>
				{state === "copied" && "Copied"}
				{state === "failed" && "Could not copy. Select the text instead."}
			</p>
		</div>
	);
}
