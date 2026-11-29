import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";
import { getGithubStats } from "@/utils/github";

// Read at request time, so a build without the token never bakes in a failure.
export const dynamic = "force-dynamic";

const ONE_HOUR = 60 * 60;

const getCachedStats = unstable_cache(getGithubStats, ["github-stats"], {
	revalidate: ONE_HOUR,
});

// Takes no input on purpose: the username comes from the environment, so
// visitors cannot use the token to query other accounts.
export async function GET() {
	// The username is public information, hence the NEXT_PUBLIC_ name.
	const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME;

	try {
		if (!username) throw new Error("NEXT_PUBLIC_GITHUB_USERNAME is not set");

		const stats = await getCachedStats(username);
		return NextResponse.json(stats, {
			headers: {
				"Cache-Control": `public, s-maxage=${ONE_HOUR}, stale-while-revalidate=86400`,
			},
		});
	} catch (error) {
		console.error(
			"Error fetching GitHub stats:",
			error instanceof Error ? error.message : error
		);
		return NextResponse.json(
			{ error: "GitHub stats are unavailable" },
			{ status: 503, headers: { "Cache-Control": "no-store" } }
		);
	}
}
