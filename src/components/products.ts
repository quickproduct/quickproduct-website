export type ProductStatus = 'Open Source' | 'Free + Pro' | 'Limited Access';

/** GitHub organisation that hosts every QuickProduct repository. */
export const ORG_URL = 'https://github.com/quickproduct';

export interface ProductFaq {
	q: string;
	a: string;
}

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
	/** One-paragraph system-architecture description for the detail page. */
	architecture: string;
	/** Quick-install / quick-start command shown in the hero terminal. */
	install: string;
	/** Full GitHub repo URL. Omitted when no public repo exists yet. */
	repoUrl?: string;
	/** Live demo URL. Omitted while the demo is still "coming soon". */
	demoUrl?: string;
	/** Frequently asked questions for the detail page. */
	faqs: ProductFaq[];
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
		architecture:
			'Built with Symfony 7 for an enterprise backend with domain-driven structure, routing, and job events. Employs a React UI for single-page responsiveness, Celery/Redis for scheduling, and Groq integrations to extract email details into PostgreSQL schemas.',
		install: 'docker run -d --name quickprep -p 8080:80 -v quickprep_data:/app/data quickproduct/quickprep:latest',
		repoUrl: 'https://github.com/quickproduct/quick-plan',
		faqs: [
			{
				q: 'Is QuickPrep free to use?',
				a: 'Yes. QuickPrep is fully open-source under the MIT license and free to self-host — clone it, run it, and contribute back.'
			},
			{
				q: 'How do I run it locally?',
				a: 'Run the Docker command above, or clone the repo and start it with Docker Compose. A self-host guide lives in the repository README.'
			},
			{
				q: 'Does the Gmail import read all my email?',
				a: 'No. It only parses messages you point it at to extract interview details (company, role, time), and you can also add interviews manually without connecting Gmail at all.'
			},
			{
				q: 'Can I contribute features?',
				a: 'Absolutely — issues and pull requests are welcome on GitHub. See the CONTRIBUTING guide in the repo to get started.'
			}
		]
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
		architecture:
			'Engineered as a FastAPI microservice utilising LangGraph to design and supervise step-by-step resume-parsing agents. Resumes are indexed in pgvector and matched against job descriptions using cosine-similarity keyword search.',
		install: 'docker run -d --name quickats -p 8000:8000 -e GROQ_API_KEY=your_key_here quickproduct/quickats:latest',
		repoUrl: 'https://github.com/quickproduct/quick-ats',
		faqs: [
			{
				q: 'Is QuickATS free?',
				a: 'Your first scan is free. A Pro tier unlocks unlimited scans, full reports, and AI bullet rewrites. You can also self-host the open code.'
			},
			{
				q: 'What file formats can I upload?',
				a: 'PDF and DOCX uploads are supported, or you can paste raw resume text directly.'
			},
			{
				q: 'How is the ATS score calculated?',
				a: 'Your resume is parsed and matched against the target job description using keyword coverage, formatting checks, and semantic similarity to produce a 0–100 score with a breakdown.'
			},
			{
				q: 'Do you store my resume?',
				a: 'Processing is request-scoped; you control what you upload and can export and delete your reports. See the repo for data-handling details.'
			}
		]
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
		architecture:
			'Designed for strict data privacy. Runs a local FastAPI RAG backend with Ollama for offline embeddings and LLM inference, stores document vector embeddings locally in pgvector, and caches chat histories in Redis.',
		install: 'docker run -d --name quickgpt -p 3000:3000 -v quickgpt_index:/index quickproduct/quickgpt:latest',
		// No public repository yet — "View source" renders as "Coming soon".
		faqs: [
			{
				q: 'Is my data sent to the cloud?',
				a: 'Not unless you choose a cloud model. QuickGPT is local-first: with Ollama, embeddings and inference run entirely on your machine, and documents are indexed locally in pgvector.'
			},
			{
				q: 'Which models can I use?',
				a: 'You can switch between local Ollama models for full privacy and Groq Cloud for speed, per workspace.'
			},
			{
				q: 'What documents can it ingest?',
				a: 'PDF, DOCX, TXT, and Markdown today, organised into workspaces with instant semantic search.'
			},
			{
				q: 'Is the source code available?',
				a: 'QuickGPT is open-source and self-hostable; the public repository is being prepared and will be linked here soon.'
			}
		]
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
		architecture:
			'A lightweight Go binary daemon designed for near-zero CPU/memory overhead on host VPS deployments. Interacts directly with the Docker engine socket and Kubernetes metrics APIs, streaming real-time statistics to a Svelte frontend via secure WebSockets.',
		install: 'docker run -d --name quickpulse -p 9000:9000 -v /var/run/docker.sock:/var/run/docker.sock quickproduct/quickpulse:latest',
		repoUrl: 'https://github.com/quickproduct/quick-pulse',
		faqs: [
			{
				q: 'How much overhead does it add to my VPS?',
				a: 'Near zero. QuickPulse ships as a single lightweight Go binary built specifically for minimal CPU and memory footprint.'
			},
			{
				q: 'Does it support Kubernetes as well as Docker?',
				a: 'Yes — it monitors and manages standalone Docker containers, Compose stacks, and Kubernetes clusters from one panel.'
			},
			{
				q: 'How do logs stream in real time?',
				a: 'Logs and metrics are pushed to the Svelte dashboard over secure WebSockets, so you get live tailing without refreshing.'
			},
			{
				q: 'Is it open-source?',
				a: 'Yes, MIT-licensed and self-hostable. Deploy it via the Docker command above or build from source.'
			}
		]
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
		architecture:
			'A cloud orchestration engine composed of a robust Go command-line tool, a Model Context Protocol (MCP) server that empowers LLM coding agents to spawn microservices, and a React console showing active cluster state.',
		install: 'npx -y quickspin@latest init',
		repoUrl: 'https://github.com/quickproduct/quick-spin',
		faqs: [
			{
				q: 'How do I get access?',
				a: 'QuickSpin is in limited-access early preview. Request access via the community page and you will be onboarded as slots open up.'
			},
			{
				q: 'What is the MCP server for?',
				a: 'It exposes QuickSpin to LLM coding agents over the Model Context Protocol, so an agent can provision and operate microservices programmatically.'
			},
			{
				q: 'Can I use it from CI or scripts?',
				a: 'Yes — the Go CLI is fully scriptable, so provisioning and configuration fit cleanly into CI pipelines and automation.'
			},
			{
				q: 'Is the code public?',
				a: 'The repository is available on GitHub; managed hosting is gated to the early-access preview for now.'
			}
		]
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
		architecture:
			'An automated web-scraper worker pipeline. Employs Celery, Redis, and Playwright under FastAPI to scrape portals, extract verification data from HR contacts, draft optimised letters with Groq, and log execution details to a Next.js dashboard.',
		install: 'docker run -d --name quickhunt -p 8000:8000 -e REDIS_URL=redis://redis:6379 quickproduct/quickhunt:latest',
		repoUrl: 'https://github.com/quickproduct/quick-hunt',
		faqs: [
			{
				q: 'How do I get access?',
				a: 'QuickHunt is in limited-access early preview. Request access from the community page to join the rollout.'
			},
			{
				q: 'Which job portals are supported?',
				a: 'Multiple portals including Naukri, Indeed, and Glassdoor, with more added over time.'
			},
			{
				q: 'Are cover letters actually personalised?',
				a: 'Yes — each letter is generated by an LLM against the specific listing and your profile, not from a fixed template.'
			},
			{
				q: 'Can I see what was sent?',
				a: 'The Next.js dashboard gives you full send history, webhook tracking, and pipeline observability for every application.'
			}
		]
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
