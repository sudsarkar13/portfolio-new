import { z } from "zod";
import { CONTACT_LIMITS, CONTACT_SERVICES } from "../../../lib/contact";

// No control characters, so a value cannot add lines to a mail header.
const singleLine = (max: number) =>
	z
		.string()
		.trim()
		.max(max)
		.regex(/^[^\p{Cc}]*$/u, "Must be a single line");

export const contactSchema = z.object({
	firstName: singleLine(CONTACT_LIMITS.firstName).min(1, "First name is required"),
	lastName: singleLine(CONTACT_LIMITS.lastName).default(""),
	email: z
		.string()
		.trim()
		.max(CONTACT_LIMITS.email)
		.pipe(z.email("A valid email address is required")),
	phone: z
		.string()
		.trim()
		.max(CONTACT_LIMITS.phone)
		.regex(/^[0-9+().\- ]*$/, "Phone number has invalid characters")
		.default(""),
	service: z.enum(["", ...CONTACT_SERVICES]).default(""),
	message: z
		.string()
		.trim()
		.min(1, "Message is required")
		.max(CONTACT_LIMITS.message),
});

export type ContactMessage = z.infer<typeof contactSchema>;
