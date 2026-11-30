// Shared by the page tiles and the social cards, so they match.
export function hueFor(slug: string) {
	let hash = 0;
	for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) % 360;
	return hash;
}

export function initialsFor(title: string) {
	const words = title.split(/[\s.\-]+/).filter(Boolean);
	const letters =
		words.length > 1 ? words[0][0] + words[1][0] : title.slice(0, 2);
	return letters.toUpperCase();
}
