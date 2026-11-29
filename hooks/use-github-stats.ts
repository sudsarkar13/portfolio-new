"use client";

import { useEffect, useState } from "react";
import type { GitHubStats } from "@/utils/github";

// Shared by every card on the page, so they cause a single request.
let pending: Promise<GitHubStats> | null = null;

function loadStats() {
	pending ??= fetch("/api/github-stats")
		.then((response) => {
			if (!response.ok) throw new Error("GitHub stats are unavailable");
			return response.json() as Promise<GitHubStats>;
		})
		.catch((error) => {
			pending = null; // allow a retry on the next visit to the page
			throw error;
		});
	return pending;
}

export function useGithubStats() {
	const [stats, setStats] = useState<GitHubStats>({
		totalCommits: 0,
		collaborations: 0,
		joinedYear: new Date().getFullYear(),
	});
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let active = true;
		loadStats()
			.then((data) => active && setStats(data))
			.catch((error) => console.error(error))
			.finally(() => active && setIsLoading(false));
		return () => {
			active = false;
		};
	}, []);

	return { stats, isLoading };
}
