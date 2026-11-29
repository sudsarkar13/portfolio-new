// In-memory limiter. Each server instance keeps its own counts and loses them
// on restart, so on serverless hosting this slows abuse but does not cap it.
const WINDOW_MS = 10 * 60 * 1000;
const PER_CLIENT = 5;
const PER_INSTANCE = 30; // protects the mail quota if client addresses are faked

const hits = new Map<string, number[]>();
let allHits: number[] = [];

export function isRateLimited(client: string, now = Date.now()) {
	const recent = (times: number[]) => times.filter((t) => now - t < WINDOW_MS);

	allHits = recent(allHits);
	for (const [key, times] of hits) {
		const kept = recent(times);
		if (kept.length) hits.set(key, kept);
		else hits.delete(key);
	}

	const own = hits.get(client) ?? [];
	if (own.length >= PER_CLIENT || allHits.length >= PER_INSTANCE) return true;

	hits.set(client, [...own, now]);
	allHits.push(now);
	return false;
}
