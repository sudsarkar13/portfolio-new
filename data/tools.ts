// Facts come from each project's repository, package registry or store listing.
// Private projects carry a name and a short description only, with no code links.
export type ToolLinkKind =
	| "live"
	| "github"
	| "marketplace"
	| "package"
	| "docs"
	| "download";

export const toolGroups = [
	"AI & Automation",
	"Developer Tools",
	"Apps",
	"Web",
	"Linux",
] as const;

export type ToolGroup = (typeof toolGroups)[number];

export interface ToolImage {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface Tool {
	slug: string;
	title: string;
	group: ToolGroup;
	category: string;
	summary: string;
	// Both optional: projects without them get a generated tile.
	logo?: string;
	screenshots?: ToolImage[];
	status?: "Live product" | "Private" | "Alpha" | "Beta";
	stack: string[];
	links: { kind: ToolLinkKind; label: string; href: string }[];
	// "Features" unless the project is not there yet.
	featuresTitle?: string;
	features?: string[];
	install?: { label: string; code?: string }[];
	requirements?: string[];
	notes?: string[];
}

const repo = (name: string) => ({
	kind: "github" as const,
	label: "GitHub repository",
	href: `https://github.com/sudsarkar13/${name}`,
});

const shot = (src: string, alt: string, width: number, height: number) => ({
	src: `/assets/${src}`,
	alt,
	width,
	height,
});

export const tools: Tool[] = [
	{
		slug: "tourledger",
		title: "TourLedger",
		group: "Apps",
		category: "Desktop & Android App",
		summary:
			"Know what every trip cost, what your company still owes you and what your loans are doing. No account and no sign-up.",
		logo: "/assets/tools/tourledger/logo.png",
		screenshots: [
			shot("tools/tourledger/desktop-home.jpg", "TourLedger home screen with the current tour", 1600, 1025),
			shot("tools/tourledger/desktop-tour.jpg", "TourLedger tour page with costs and budget", 1600, 1025),
			shot("tools/tourledger/desktop-reports.jpg", "TourLedger reports of claims by tour", 1600, 1025),
		],
		stack: ["Rust", "Tauri", "TypeScript"],
		links: [
			{ kind: "download", label: "Download the latest version", href: "https://github.com/sudsarkar13/tourledger/releases/latest" },
			repo("tourledger"),
		],
		features: [
			"Type a line such as \"cab home to station 180\" to record an expense",
			"One-tap claim report as a PDF or spreadsheet, with bill photos",
			"Reports of claims, reimbursements and your own spending",
			"Loans and EMIs with reminders",
			"Syncs between your own computer and phone",
		],
		install: [
			{ label: "Download the file for your system from the latest release." },
			{ label: "The desktop apps are not signed. On macOS, open the app once, then choose Open Anyway in Privacy & Security." },
		],
		requirements: ["macOS 11 or newer, or Android 8 or newer", "Windows and Linux builds are provided but not yet tried"],
		notes: ["MIT licensed.", "Not available on iPhone or iPad."],
	},
	{
		slug: "loudio",
		title: "Loudio",
		group: "Apps",
		category: "Offline Transcription App",
		summary:
			"Fast local transcription of audio files and microphone recordings on macOS and Ubuntu. Nothing leaves your computer.",
		logo: "/assets/tools/loudio/logo.png",
		screenshots: [
			shot("tools/loudio/01-main-window.png", "Loudio main window with a transcript", 1600, 900),
			shot("tools/loudio/02-recording.png", "Loudio recording from the microphone", 1600, 900),
			shot("tools/loudio/04-history.png", "Loudio recording history", 1600, 900),
		],
		stack: ["Rust", "Tauri", "Next.js", "whisper.cpp"],
		links: [
			{ kind: "package", label: "Snap Store", href: "https://snapcraft.io/loudio" },
			{ kind: "download", label: "Download releases", href: "https://github.com/sudsarkar13/loudio/releases/latest" },
			repo("loudio"),
		],
		features: [
			"Record and transcribe when you stop, or open an audio file",
			"Translate into another language with a local model",
			"Checks and installs the components it needs",
			"Recording history and copy-ready transcripts",
		],
		install: [
			{ label: "Ubuntu, from the beta channel", code: "sudo snap install loudio --beta" },
			{ label: "macOS (Apple Silicon): download the .dmg from releases. On first launch, right-click the app and choose Open." },
		],
		requirements: ["Ubuntu or Debian, or macOS on Apple Silicon"],
		notes: ["MIT licensed.", "The snap is on the beta channel."],
	},
	{
		slug: "deno-mcp",
		title: "Deno MCP Server",
		category: "MCP Server",
		summary:
			"A Model Context Protocol server that gives AI assistants access to the Deno toolchain: running, testing, formatting, linting, type checking and dependency management.",
		group: "AI & Automation",
		screenshots: [shot("projects/p8.png", "Deno MCP Server artwork", 1510, 1080)],
		stack: ["TypeScript", "Deno", "Model Context Protocol", "Node.js"],
		links: [
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/deno-mcp",
			},
			{
				kind: "package",
				label: "npm package",
				href: "https://www.npmjs.com/package/@sudsarkar13/deno-mcp",
			},
			{
				kind: "docs",
				label: "Documentation site",
				href: "https://deno.mcp.sudeeptasarkar.in",
			},
		],
		features: [
			"Run scripts, serve applications, run tasks and evaluate code",
			"Format, lint, type check, test, benchmark and report coverage",
			"Add and remove dependencies",
			"Uses Deno's permission system and validates every input",
		],
		install: [
			{
				label: "Install the package",
				code: "npm install -g @sudsarkar13/deno-mcp",
			},
			{
				label: "Add it to your MCP client's settings",
				code: `{
  "mcpServers": {
    "deno-tools": {
      "command": "deno-mcp"
    }
  }
}`,
			},
		],
		requirements: ["Node.js 18 or newer", "Deno 1.40 or newer"],
		notes: ["MIT licensed."],
	},
	{
		slug: "video-studio",
		title: "Video Studio",
		category: "Claude Code Plugin",
		summary:
			"Makes software demos, blog-to-video pieces, shorts, launches, tutorials and slideshows with open-source tools on your own machine. You describe the video to Claude.",
		group: "AI & Automation",
		logo: "/assets/tools/video-studio/logo.png",
		stack: ["JavaScript", "Claude Code", "Python", "ffmpeg"],
		links: [
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/video-studio",
			},
		],
		features: [
			"Records your web app live with scripted clicks, typing and camera moves",
			"Open-source voiceover with 12 voices",
			"Royalty-free background music composed for each video",
			"Captions, sound effects, your logo and your colours",
			"16:9 and 9:16 output",
		],
		install: [
			{
				label: "In Claude Code",
				code: "/plugin marketplace add sudsarkar13/video-studio\n/plugin install video-studio@video-studio",
			},
			{
				label:
					"Then ask Claude for a video. The first run installs what it needs, with your approval.",
			},
		],
		requirements: [
			"Node.js 18 or newer",
			"Python 3.10 to 3.12, or uv",
			"ffmpeg",
			"Google Chrome or Microsoft Edge",
			"About 1 GB of disk for the voice model, plus room for recordings",
		],
		notes: [
			"Tested on macOS (Apple Silicon). Linux and Windows are not yet tested.",
			"MIT licensed.",
		],
	},
	{
		slug: "claude-auto-commit",
		title: "Claude Auto Commit",
		category: "VS Code Extension",
		summary:
			"Writes a Conventional Commit message from your staged changes, using your existing Claude subscription.",
		group: "AI & Automation",
		logo: "/assets/tools/claude-auto-commit/logo.png",
		stack: ["TypeScript", "VS Code", "Claude Code CLI"],
		links: [
			{
				kind: "marketplace",
				label: "VS Code Marketplace",
				href: "https://marketplace.visualstudio.com/items?itemName=sudsarkar13.claude-autocommit",
			},
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/claude-autocommit",
			},
		],
		features: [
			"One button in the Source Control title bar",
			"One emoji per message, matched to the commit type",
			"Generate the message to review, or generate and commit in one step",
			"Configurable model, scope, body style, language and commit types",
		],
		install: [
			{
				label: "Install from the Marketplace",
				code: "code --install-extension sudsarkar13.claude-autocommit",
			},
			{ label: "Sign in to the Claude Code CLI", code: "claude auth login" },
		],
		requirements: [
			"VS Code 1.90 or newer",
			"Claude Code CLI",
			"An active Claude Pro, Max, Team or Enterprise plan",
		],
		notes: [
			"Your staged diff is sent to Anthropic to write the message. Unstaged changes are not read.",
			"MIT licensed.",
		],
	},
	{
		slug: "patentprotector",
		title: "PatentProtector.ai",
		group: "Web",
		category: "AI Platform",
		summary:
			"An AI-powered platform that turns invention ideas into provisional patent drafts through guided conversation.",
		screenshots: [shot("projects/p7.png", "PatentProtector.ai screen", 1905, 926)],
		status: "Live product",
		stack: ["React", "shadcn/ui", "Tailwind CSS", "Supabase", "OpenAI", "Google Gemini"],
		links: [{ kind: "live", label: "Visit the site", href: "https://patentprotector.ai" }],
	},
	{
		slug: "partner-portal",
		title: "Lex Protector Partner Portal",
		group: "Web",
		category: "White-label Platform",
		summary:
			"A white-label platform for IP lawyers and law firms to build multi-country quotes with schedules and commissions.",
		screenshots: [shot("projects/p6.png", "Lex Protector Partner Portal screen", 1905, 926)],
		status: "Live product",
		stack: ["Next.js", "shadcn/ui", "Tailwind CSS"],
		links: [{ kind: "live", label: "Visit the site", href: "https://partners.lexprotector.com" }],
	},
	{
		slug: "xclense",
		title: "Xclense",
		category: "macOS App",
		summary:
			"A macOS utility for understanding storage, running processes and memory pressure, built with Tauri and Rust.",
		group: "Apps",
		logo: "/assets/tools/xclense/logo.png",
		status: "Alpha",
		stack: ["Rust", "Tauri", "Next.js", "macOS"],
		links: [
			{
				kind: "download",
				label: "Download releases",
				href: "https://github.com/sudsarkar13/xclense/releases",
			},
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/xclense",
			},
		],
		featuresTitle: "Goals",
		features: [
			"Storage scans and disk usage breakdowns",
			"See what is running and what it costs",
			"RAM and system health diagnostics",
			"Process controls with safeguards and confirmation",
		],
		install: [
			{
				label:
					"Download the latest .dmg from Releases and drag Xclense into Applications.",
			},
			{
				label:
					"The first launch is blocked by macOS. Open System Settings, then Privacy & Security, and choose Open Anyway.",
			},
		],
		requirements: ["macOS 11 or newer, Apple Silicon or Intel"],
		notes: [
			"Early alpha and still in development.",
			"The app is not code-signed, so macOS cannot verify who published it.",
		],
	},
	{
		slug: "vapor-ram",
		title: "VaporRAM",
		group: "AI & Automation",
		category: "Local Inference Server",
		summary:
			"A local inference server, command line tool and dashboard for google/gemma-4-E4B-it, with an OpenAI-compatible API.",
		logo: "/assets/tools/vapor-ram/logo.jpg",
		status: "Alpha",
		stack: ["TypeScript", "Python", "C", "llama.cpp"],
		links: [
			{ kind: "docs", label: "Project site", href: "https://sudsarkar13.github.io/vapor-ram" },
			{ kind: "package", label: "PyPI package", href: "https://pypi.org/project/vapor-ram/" },
			repo("vapor-ram"),
		],
		features: [
			"OpenAI-compatible HTTP API",
			"Image and speech input",
			"Share on your network behind an API key",
			"A dashboard that shows only measured values",
		],
		install: [
			{ label: "Install from PyPI", code: "pip install vapor-ram" },
			{ label: "Start a chat in the terminal", code: "vapor chat" },
		],
		requirements: ["8 GB of RAM at least, 16 GB recommended", "About 6 GB of disk", "Python 3.9 or newer", "Linux (x86_64) or macOS"],
		notes: [
			"The research goal of a 1.5 GB memory ceiling is not met: measured use peaks at 7.27 GB.",
			"Apache 2.0 licensed.",
		],
	},
	{
		slug: "codefast",
		title: "CodeFast Copilot",
		category: "VS Code Extension",
		summary:
			"Generates commit messages and descriptions with local AI models through Ollama, so it works offline and needs no API key.",
		group: "AI & Automation",
		logo: "/assets/tools/codefast/logo.png",
		stack: ["TypeScript", "VS Code", "Ollama"],
		links: [
			{
				kind: "marketplace",
				label: "VS Code Marketplace",
				href: "https://marketplace.visualstudio.com/items?itemName=sudsarkar13.codefast",
			},
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/CodeFast",
			},
		],
		features: [
			"Runs on your own machine with no cloud service",
			"Choose the model and write your own prompt",
			"Optional emojis, with your own mapping",
			"A button in the Source Control title bar",
		],
		install: [
			{
				label: "Install from the Marketplace",
				code: "code --install-extension sudsarkar13.codefast",
			},
			{ label: "Download the default model", code: "ollama pull codellama" },
		],
		requirements: ["VS Code 1.60 or newer", "Ollama"],
		notes: ["MIT licensed."],
	},
	{
		slug: "n8n-nodes-supabase",
		title: "n8n Supabase Node",
		group: "Developer Tools",
		category: "n8n Community Node",
		summary:
			"A community node for n8n with database and storage operations for Supabase, beyond the built-in node.",
		stack: ["TypeScript", "n8n", "Supabase"],
		links: [
			{ kind: "package", label: "npm package", href: "https://www.npmjs.com/package/n8n-nodes-supabase" },
			repo("n8n-nodes-supabase"),
		],
		features: [
			"Create, read, update, delete and upsert with filtering",
			"Create and alter tables, and run custom SQL",
			"Upload, download and manage storage files and buckets",
			"Signed URLs, with simple and JSON modes",
		],
		install: [
			{ label: "In n8n, open Settings, then Community Nodes, and install:", code: "n8n-nodes-supabase" },
		],
		requirements: ["A self-hosted n8n instance", "A Supabase project"],
		notes: ["MIT licensed."],
	},
	{
		slug: "ubuntu-web-developer-setup",
		title: "Ultimate Ubuntu Setup",
		category: "Shell Scripts",
		summary:
			"Scripts that set up a fresh Ubuntu desktop for web development, written for people moving over from Windows.",
		group: "Linux",
		screenshots: [shot("projects/p2.png", "Ultimate Ubuntu Setup preview", 893, 534)],
		stack: ["Shell", "Ubuntu", "Flatpak"],
		links: [
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/Ultimate-Ubuntu-Setup-for-Web-Developers",
			},
		],
		features: [
			"Google Chrome, Git, Python and Node.js through nvm",
			"Flatpak with Flathub, and a script to move snaps to Flatpak",
			"Preload, Grub Customizer, Stacer and Timeshift",
			"Minimise from the dock, and the clock fix for dual boot with Windows",
		],
		install: [
			{
				label: "Get the scripts",
				code: "git clone https://github.com/sudsarkar13/Ultimate-Ubuntu-Setup-for-Web-Developers.git\ncd Ultimate-Ubuntu-Setup-for-Web-Developers",
			},
			{
				label: "Main setup script, which asks before it starts",
				code: "bash Installer_Script.sh",
			},
			{
				label: "Set up Flatpak. Save your work first: this reboots the computer.",
				code: "bash Flatpak/Default-Flatpak-Installer.sh",
			},
			{
				label: "Then move snap applications to Flatpak",
				code: 'bash "Unsnap/Unsnap Installer.sh"',
			},
		],
		requirements: ["Ubuntu (tested on 22.04.3 LTS)", "A fast connection"],
		notes: [
			"Read each script before running it. They install and change system software.",
			"The Flatpak script restarts your computer without asking.",
		],
	},
	{
		slug: "lenovo-grub-theme",
		title: "Lenovo Dark GRUB 4K",
		group: "Linux",
		category: "GRUB Theme",
		summary: "A dark 4K boot menu theme for Lenovo computers running Linux.",
		screenshots: [shot("projects/p1.png", "Lenovo dark GRUB theme preview", 3840, 2160)],
		stack: ["GRUB", "Shell"],
		links: [
			{ kind: "live", label: "Gnome-Look page", href: "https://www.gnome-look.org/p/1941975" },
			repo("Lenovo-dark-grub-4k-ubuntu"),
		],
		install: [
			{
				label: "Get the theme and run its installer",
				code: "git clone https://github.com/sudsarkar13/Lenovo-dark-grub-4k-ubuntu.git\ncd Lenovo-dark-grub-4k-ubuntu\nsudo ./install.sh",
			},
		],
		requirements: ["GRUB 2.04 or newer"],
		notes: ["Changes your boot loader. Read the script first.", "GPL 3.0 licensed."],
	},
	{
		slug: "dr-reach",
		title: "Dr. Reach",
		group: "Web",
		category: "Healthcare Website",
		summary:
			"A website for consulting doctors and booking appointments.",
		screenshots: [shot("projects/p3.png", "Dr. Reach website", 1308, 816)],
		status: "Live product",
		stack: ["Next.js", "Tailwind CSS", "shadcn/ui"],
		links: [{ kind: "live", label: "Visit the site", href: "https://dreach.in" }],
	},
	{
		slug: "create-next-shadcn",
		title: "create-next-shadcn",
		category: "CLI",
		summary:
			"Creates a Next.js project with Tailwind CSS and every shadcn/ui component, optionally starting from the Supabase example.",
		group: "Developer Tools",
		stack: ["Node.js", "Next.js", "shadcn/ui", "Tailwind CSS"],
		links: [
			{
				kind: "package",
				label: "npm package",
				href: "https://www.npmjs.com/package/create-next-shadcn",
			},
			{
				kind: "github",
				label: "GitHub repository",
				href: "https://github.com/sudsarkar13/starter-apps",
			},
		],
		features: [
			"Creates the Next.js project",
			"Initialises shadcn/ui",
			"Adds all shadcn/ui components",
		],
		install: [
			{
				label: "Run it without installing",
				code: "npx create-next-shadcn your-project-name",
			},
		],
		requirements: ["Node.js and npm"],
		notes: [
			"Last released as 1.0.8 in October 2024. Next.js and shadcn have changed since.",
		],
	},
	{
		slug: "alumni-portal",
		title: "Alumni Portal",
		group: "Web",
		category: "Web App",
		summary:
			"A portal for a college alumni community.",
		stack: ["Next.js", "TypeScript"],
		links: [
			{ kind: "live", label: "Visit the site", href: "https://alumni-website-self.vercel.app" },
			repo("alumni-website"),
		],
	},
	{
		slug: "videlorgen",
		title: "VidelorGen",
		group: "Apps",
		category: "Desktop App",
		summary:
			"A cross-platform desktop application for generating video with AI.",
		status: "Private",
		stack: [],
		links: [],
	},
	{
		slug: "mcp-library",
		title: "MCP Library",
		group: "AI & Automation",
		category: "MCP Platform",
		summary:
			"A platform for hosting, creating and bridging Model Context Protocol servers.",
		status: "Private",
		stack: [],
		links: [],
	},
	{
		slug: "seo-studio",
		title: "SEO Studio",
		group: "Web",
		category: "Web App",
		summary:
			"Optimises pages for search engines and generates Open Graph images.",
		status: "Private",
		stack: [],
		links: [],
	},
	{
		slug: "project-auditor",
		title: "Project Auditor",
		group: "Developer Tools",
		category: "Estimation Toolkit",
		summary:
			"Audits a software project and estimates its effort, cost and value with established estimation methods.",
		status: "Private",
		stack: [],
		links: [],
	},
];
