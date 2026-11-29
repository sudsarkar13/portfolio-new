const HTML_ESCAPES: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
};

export const escapeHtml = (value: string) =>
	value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

// One pass with a replacer function: a value containing "{{email}}" or "$&"
// is inserted literally. Every value is escaped before it reaches the HTML.
export function renderEmail(template: string, values: Record<string, string>) {
	return template.replace(/\{\{(\w+)\}\}/g, (placeholder, key: string) =>
		Object.hasOwn(values, key)
			? escapeHtml(values[key]).replace(/\r?\n/g, "<br>")
			: placeholder
	);
}
