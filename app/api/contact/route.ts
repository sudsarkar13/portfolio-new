import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { readFileSync } from "fs";
import { join } from "path";
import { isRateLimited } from "./rate-limit";
import { renderEmail } from "./render-email";
import { contactSchema } from "./schema";

const MAX_BODY_BYTES = 32 * 1024;

const reply = (status: number, error: string) =>
	NextResponse.json({ error }, { status });

export async function POST(req: Request) {
	// Requiring JSON stops other sites from posting here with a plain form.
	if (!req.headers.get("content-type")?.startsWith("application/json")) {
		return reply(415, "Expected a JSON request");
	}
	if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) {
		return reply(413, "Message is too large");
	}

	let body: unknown;
	try {
		const text = await req.text();
		if (Buffer.byteLength(text) > MAX_BODY_BYTES) {
			return reply(413, "Message is too large");
		}
		body = JSON.parse(text);
	} catch {
		return reply(400, "Invalid request");
	}

	// Honeypot: the field is hidden from people, so only bots fill it in.
	// They get the normal success response and nothing is sent.
	if ((body as { referralCode?: unknown } | null)?.referralCode) {
		return NextResponse.json({ message: "Email sent successfully" });
	}

	const parsed = contactSchema.safeParse(body);
	if (!parsed.success) {
		return reply(400, parsed.error.issues[0].message);
	}

	// Vercel sets these headers itself. Elsewhere a client can fake them.
	const client =
		req.headers.get("x-real-ip") ??
		req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
		"unknown";
	if (isRateLimited(client)) {
		return reply(429, "Too many messages. Please try again later.");
	}

	const { firstName, lastName, email, phone, service, message } = parsed.data;
	const name = `${firstName} ${lastName}`.trim();

	try {
		// Read the email template
		const templatePath = join(
			process.cwd(),
			"app/api/contact/email-template.html"
		);
		const html = renderEmail(readFileSync(templatePath, "utf8"), {
			name,
			email,
			phone,
			service,
			message,
			year: new Date().getFullYear().toString(),
		});

		const transporter = nodemailer.createTransport({
			host: "smtp.gmail.com",
			port: 587,
			secure: false,
			requireTLS: true,
			auth: {
				user: process.env.EMAIL_USER,
				pass: process.env.EMAIL_PASSWORD,
			},
		});

		await transporter.sendMail({
			from: "admin@sudeeptasarkar.in",
			to: process.env.EMAIL_USER,
			// Pressing Reply writes to the visitor. The schema has already
			// checked that this is a single, valid address.
			replyTo: email,
			subject: `New Contact Form Submission from ${name}`,
			html,
		});

		return NextResponse.json({ message: "Email sent successfully" });
	} catch (error) {
		console.error("Error sending email:", error);
		return reply(500, "Failed to send email");
	}
}
