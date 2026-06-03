export type ProductStatus = 'Open Source' | 'Free + Pro' | 'Limited Access';

export interface Product {
	/** Display name shown on cards and headings. */
	name: string;
	/** Optional secondary / former name. */
	alias?: string;
	/** URL slug used for /products/[slug]. */
	slug: string;
	/** One-line tagline for cards. */
	tagline: string;
	/** Longer paragraph for the detail page hero. */
	summary: string;
	/** Access tier badge. */
	status: ProductStatus;
	/** Short category label. */
	category: string;
	/** Inline SVG path data (24x24 viewBox, stroke-based) for the product glyph. */
	icon: string;
	/** Tailwind gradient classes for the product accent. */
	accent: string;
	/** Tech-stack chips. */
	stack: string[];
	/** Feature bullets for the detail page. */
	features: string[];
	/** Placeholder external links (wired up later). */
	links: { repo: string; demo: string };
}

export const products: Product[] = [
	{
		name: 'QuickPrep',
		alias: 'Interview Planner',
		slug: 'quickprep',
		tagline: 'Track, schedule, and prep for every interview in one calm dashboard.',
		summary:
			'QuickPrep keeps your entire interview pipeline organised — manual entry or Gmail auto-import, AI extraction of details from emails, a calendar view with conflict detection, prep checklists, notes, and timely email reminders so nothing slips.',
		status: 'Open Source',
		category: 'Career',
		icon: 'M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
		accent: 'from-indigo-500 to-violet-500',
		stack: ['Symfony 7', 'React 18', 'FastAPI', 'Groq', 'PostgreSQL'],
		features: [
			'Gmail-based auto-import with AI extraction of interview details',
			'Calendar view with automatic conflict detection',
			'Prep checklists, notes, and per-interview context',
			'Email reminders so you never miss a round',
			'Self-hostable via Docker Compose'
		],
		links: { repo: '#', demo: '#' }
	},
	{
		name: 'QuickATS',
		slug: 'quickats',
		tagline: 'AI-powered ATS resume checker — score, fix, and beat the bots.',
		summary:
			'QuickATS scores your resume 0–100 against any job description, surfaces missing keywords, flags ATS-unfriendly formatting, and rewrites weak bullet points with AI. Upload a PDF/DOCX or paste text and export a detailed report.',
		status: 'Free + Pro',
		category: 'Career',
		icon: 'M9 12l2 2 4-4m1.5-5.5A9 9 0 1 1 4.6 18.4M3 4v5h5',
		accent: 'from-violet-500 to-fuchsia-500',
		stack: ['FastAPI', 'LangGraph', 'pgvector', 'Groq', 'React'],
		features: [
			'Instant 0–100 ATS compatibility score with breakdown',
			'Keyword gap analysis against the target role',
			'Formatting issue detection for ATS parsers',
			'AI bullet rewrites to strengthen impact',
			'PDF/DOCX upload and exportable reports — first scan free'
		],
		links: { repo: '#', demo: '#' }
	},
	{
		name: 'QuickGPT',
		slug: 'quickgpt',
		tagline: 'A private AI workspace that chats with your own data.',
		summary:
			'QuickGPT is a local-first, self-hostable RAG assistant. Organise work into workspaces, ingest PDFs, DOCX, TXT, and Markdown, run instant semantic search, and chat with grounded answers and source citations — using Groq Cloud or local Ollama models.',
		status: 'Open Source',
		category: 'AI',
		icon: 'M12 3c4.97 0 9 3.13 9 7 0 2.38-1.53 4.48-3.87 5.74L18 21l-4.2-2.3c-.59.06-1.19.1-1.8.1-4.97 0-9-3.13-9-7s4.03-7 9-7z',
		accent: 'from-fuchsia-500 to-purple-500',
		stack: ['FastAPI', 'pgvector', 'Ollama', 'Groq', 'Redis'],
		features: [
			'Grounded RAG chat with inline source citations',
			'Workspace-based organisation of projects and data',
			'Document ingestion: PDF, DOCX, TXT, Markdown',
			'Switch between Groq Cloud and local Ollama models',
			'Local-first and self-hostable for full privacy'
		],
		links: { repo: '#', demo: '#' }
	},
	{
		name: 'QuickPulse',
		slug: 'quickpulse',
		tagline: 'A lightweight VPS, Docker, and Kubernetes control panel.',
		summary:
			'QuickPulse is a self-hosted control panel that monitors and manages Docker containers, Compose stacks, and Kubernetes clusters in real time — with near-zero VPS overhead. Watch metrics, tail logs, and control lifecycle from one place.',
		status: 'Open Source',
		category: 'DevOps',
		icon: 'M3 12h4l2 7 4-14 2 7h4',
		accent: 'from-blue-500 to-cyan-500',
		stack: ['Go', 'Svelte', 'Docker', 'Kubernetes', 'SQLite'],
		features: [
			'Real-time VPS, Docker, and Kubernetes monitoring',
			'Container and pod lifecycle management',
			'Live log streaming over WebSockets',
			'Near-zero resource overhead on your VPS',
			'Single self-hosted binary, deployed via Docker'
		],
		links: { repo: '#', demo: '#' }
	},
	{
		name: 'QuickSpin',
		slug: 'quickspin',
		tagline: 'Spin up managed microservices in minutes, not days.',
		summary:
			'QuickSpin is a managed microservices SaaS platform — provision, configure, and operate services through a CLI, MCP server, and dashboard. Built for developers who want production-grade plumbing without the boilerplate.',
		status: 'Limited Access',
		category: 'Platform',
		icon: 'M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-7.07-2.83 2.83M9.76 14.24l-2.83 2.83m0-12.14 2.83 2.83m4.48 4.48 2.83 2.83',
		accent: 'from-cyan-500 to-teal-500',
		stack: ['Backend', 'CLI', 'MCP', 'Frontend', 'Docker'],
		features: [
			'One command to provision a managed microservice',
			'CLI + MCP server for scriptable, agent-friendly control',
			'Dashboard for configuration and observability',
			'Opinionated, production-grade defaults',
			'Currently in limited-access early preview'
		],
		links: { repo: '#', demo: '#' }
	},
	{
		name: 'QuickHunt',
		slug: 'quickhunt',
		tagline: 'An automated job-application bot with full observability.',
		summary:
			'QuickHunt scrapes job listings, discovers HR emails, generates personalised cover letters with an LLM, and sends applications automatically — all behind a Next.js dashboard with send history, webhook tracking, and full observability.',
		status: 'Limited Access',
		category: 'Career',
		icon: 'M20 7h-3V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM9 7V5h6v2',
		accent: 'from-amber-500 to-orange-500',
		stack: ['FastAPI', 'Celery', 'Next.js', 'pgvector', 'Redis'],
		features: [
			'Multi-portal scraping (Naukri, Indeed, Glassdoor, and more)',
			'HR email discovery and verification',
			'LLM-generated, personalised cover letters',
			'Automated sending with send-history and webhook tracking',
			'Next.js dashboard with full pipeline observability'
		],
		links: { repo: '#', demo: '#' }
	}
];

export const STATUS_BADGE: Record<ProductStatus, string> = {
	'Open Source': 'badge-success',
	'Free + Pro': 'badge-info',
	'Limited Access': 'badge-warning'
};

export function getProduct(slug: string): Product | undefined {
	return products.find((p) => p.slug === slug);
}
