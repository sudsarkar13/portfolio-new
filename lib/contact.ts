// Shared by the contact form and its API route, so the two cannot drift.
export const CONTACT_SERVICES = [
	"Web Development",
	"UI/UX Design",
	"Android App Development",
	"SEO",
] as const;

export const CONTACT_LIMITS = {
	firstName: 50,
	lastName: 50,
	email: 254,
	phone: 30,
	message: 5000,
} as const;
