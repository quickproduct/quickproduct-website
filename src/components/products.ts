export type ProductStatus = 'Open Source' | 'Free + Pro' | 'Limited Access';

/** GitHub organisation that hosts every QuickProduct repository. */
export const ORG_URL = 'https://github.com/quickproduct';

export interface ProductFaq {
	q: string;
	a: string;
}

export interface ProductFeatureCard {
	/** SVG path data (24x24 viewBox, stroke-based) for the feature icon. */
	icon: string;
	title: string;
	description: string;
}

export interface ProductStep {
	title: string;
	description: string;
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
	/** Punchy marketing headline for the dedicated landing page (≤8 words). */
	landingHeadline: string;
	/** One-to-two sentence supporting subheadline for the landing hero. */
	landingSubheadline: string;
	/** Rich feature cards for the landing page bento grid (4–6 cards). */
	featureCards: ProductFeatureCard[];
	/** How-it-works numbered steps for the landing page (3–5 steps). */
	steps: ProductStep[];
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
		],
		landingHeadline: 'Your entire interview pipeline, finally organised.',
		landingSubheadline:
			'Stop juggling spreadsheets and sticky notes. QuickPrep tracks every application, surfaces prep checklists, and sends you reminders — so you show up sharp to every round.',
		featureCards: [
			{
				icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
				title: 'Gmail auto-import',
				description: 'Connect Gmail once and AI extracts company, role, date, and interviewer from every interview email automatically.'
			},
			{
				icon: 'M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z',
				title: 'Conflict-free calendar',
				description: 'A visual calendar shows all your rounds with automatic conflict detection — no double-bookings, no surprises.'
			},
			{
				icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
				title: 'Prep checklists',
				description: 'Per-interview checklists and notes so you research the company, prepare questions, and walk in confident every time.'
			},
			{
				icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
				title: 'Smart reminders',
				description: 'Timely email reminders before each round — configurable lead times so nothing slips through when you\'re deep in work.'
			},
			{
				icon: 'M5 12h14M12 5l7 7-7 7',
				title: 'Self-hostable',
				description: 'One Docker command and QuickPrep runs on your own infrastructure. Your data stays yours — no accounts, no subscriptions.'
			}
		],
		steps: [
			{
				title: 'Add your interviews',
				description: 'Connect Gmail for auto-import or add interviews manually. QuickPrep extracts company, role, date, and round from your emails.'
			},
			{
				title: 'Prep with context',
				description: 'Each interview card has a checklist, notes, and the full email thread — everything you need in one place before the call.'
			},
			{
				title: 'Get reminded, show up sharp',
				description: 'Configurable email reminders fire before each round. Check your calendar, review notes, and walk in ready.'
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
		],
		landingHeadline: 'Beat the ATS. Land the interview.',
		landingSubheadline:
			'Upload your resume, paste a job description, and get an instant 0–100 ATS score with a full breakdown of missing keywords, formatting issues, and AI-powered bullet rewrites.',
		featureCards: [
			{
				icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
				title: 'Instant ATS score',
				description: 'Get a 0–100 score in seconds with a breakdown by keyword match, formatting, and readability — no guessing required.'
			},
			{
				icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z',
				title: 'Keyword gap analysis',
				description: 'See exactly which keywords the job description requires that your resume is missing, ranked by importance to the role.'
			},
			{
				icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
				title: 'Formatting detection',
				description: 'ATS parsers choke on tables, headers, and special characters. QuickATS flags every formatting issue before it costs you the screening.'
			},
			{
				icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
				title: 'AI bullet rewrites',
				description: 'Weak bullet points get rewritten by AI to lead with action verbs, quantify impact, and match the language of the target role.'
			},
			{
				icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
				title: 'Export full report',
				description: 'Download a detailed PDF report with your score breakdown, keyword gaps, and rewrite suggestions to share with your career coach.'
			}
		],
		steps: [
			{
				title: 'Upload or paste your resume',
				description: 'Drop a PDF or DOCX file, or paste your resume text directly into the editor. No account needed for the first scan.'
			},
			{
				title: 'Paste the job description',
				description: 'Copy the full job posting into QuickATS. The AI parses both documents and runs a deep keyword and semantic match.'
			},
			{
				title: 'Get your score and fix it',
				description: 'Review your 0–100 ATS score, see the keyword gaps, accept or reject AI bullet rewrites, and export the improved resume.'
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
		],
		landingHeadline: 'Your private AI that knows your data.',
		landingSubheadline:
			'Ingest your documents, chat with grounded answers, and get cited sources — running entirely on your own machine with local Ollama models or Groq Cloud.',
		featureCards: [
			{
				icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
				title: 'Grounded RAG chat',
				description: 'Every answer cites the exact source document and page — no hallucinations, no guessing, just answers you can trust.'
			},
			{
				icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
				title: 'Workspace organisation',
				description: 'Group documents into workspaces per project, client, or topic. Each workspace has its own index and chat history.'
			},
			{
				icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z',
				title: 'Multi-format ingestion',
				description: 'Drag in PDFs, DOCX, TXT, and Markdown files. QuickGPT chunks, embeds, and indexes them automatically.'
			},
			{
				icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18',
				title: 'Model flexibility',
				description: 'Switch between local Ollama models (llama3, mistral) for full privacy and Groq Cloud for faster responses — per workspace.'
			},
			{
				icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
				title: 'Fully local & private',
				description: 'No data leaves your machine when using Ollama. Embeddings, inference, and storage all happen locally in pgvector.'
			}
		],
		steps: [
			{
				title: 'Create a workspace',
				description: 'Organise your documents into a workspace — one per project, client, or topic. Name it and start ingesting.'
			},
			{
				title: 'Ingest your documents',
				description: 'Drop in PDFs, DOCX, TXT, or Markdown. QuickGPT chunks each file, generates embeddings, and indexes it in pgvector.'
			},
			{
				title: 'Chat with cited answers',
				description: 'Ask anything. The RAG pipeline retrieves the most relevant chunks and feeds them to the model, which answers with source citations.'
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
		],
		landingHeadline: 'Your entire server, in one dashboard.',
		landingSubheadline:
			'Monitor Docker containers, Compose stacks, and Kubernetes clusters in real time — from a single lightweight Go binary with near-zero overhead on your VPS.',
		featureCards: [
			{
				icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
				title: 'Real-time metrics',
				description: 'CPU, memory, disk, and network stats update live for every container and pod — no refresh, no delay.'
			},
			{
				icon: 'M5 12h14M12 5l7 7-7 7',
				title: 'Container lifecycle',
				description: 'Start, stop, restart, and remove Docker containers and Kubernetes pods directly from the dashboard — no SSH required.'
			},
			{
				icon: 'M4 6h16M4 10h16M4 14h16M4 18h16',
				title: 'Live log streaming',
				description: 'Tail logs from any container or pod in real time over WebSockets — colour-coded, filterable, and searchable.'
			},
			{
				icon: 'M13 10V3L4 14h7v7l9-11h-7z',
				title: 'Near-zero overhead',
				description: 'Compiled as a single Go binary, QuickPulse uses minimal CPU and memory so it never impacts the services it watches.'
			},
			{
				icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
				title: 'Docker + Kubernetes',
				description: 'One panel for standalone Docker containers, Compose stacks, and Kubernetes clusters — switch contexts without leaving the tab.'
			}
		],
		steps: [
			{
				title: 'Deploy QuickPulse',
				description: 'Run the single Docker command, mounting the Docker socket. QuickPulse starts in seconds and discovers all running containers immediately.'
			},
			{
				title: 'Connect your clusters',
				description: 'Point QuickPulse at your Kubernetes API and it pulls in nodes, pods, and workloads automatically — no agent required on each node.'
			},
			{
				title: 'Monitor and control',
				description: 'Watch live metrics, tail logs, and manage container lifecycle from the Svelte dashboard — all over a secure WebSocket connection.'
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
		],
		landingHeadline: 'Microservices in minutes, not months.',
		landingSubheadline:
			'Provision, configure, and operate production-grade microservices from a single CLI command, MCP server, or web dashboard — without the infrastructure boilerplate.',
		featureCards: [
			{
				icon: 'M13 10V3L4 14h7v7l9-11h-7z',
				title: 'One-command provision',
				description: 'Run a single CLI command to spin up a fully configured, production-grade microservice. No YAML, no Helm charts, no waiting.'
			},
			{
				icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
				title: 'Scriptable Go CLI',
				description: 'The Go CLI is fully scriptable — pipe it into CI pipelines, shell scripts, or automation workflows with predictable exit codes.'
			},
			{
				icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
				title: 'MCP server for AI agents',
				description: 'An MCP-compatible server lets LLM coding agents provision and manage services programmatically — agentic DevOps, out of the box.'
			},
			{
				icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
				title: 'Web dashboard',
				description: 'A React console shows active cluster state, service health, and configuration — for teams who prefer clicks over commands.'
			}
		],
		steps: [
			{
				title: 'Install the CLI',
				description: 'Run `npx -y quickspin@latest init` to install the CLI and authenticate. Ready in under 30 seconds.'
			},
			{
				title: 'Provision a service',
				description: 'Run `quickspin up <service>` to provision a fully configured microservice with production defaults — networking, storage, and observability included.'
			},
			{
				title: 'Configure and observe',
				description: 'Use the CLI, MCP server, or dashboard to configure scaling, inspect logs, and manage your services as your product grows.'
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
		],
		landingHeadline: 'Apply to hundreds of jobs while you sleep.',
		landingSubheadline:
			'QuickHunt scrapes job boards, finds HR emails, writes personalised cover letters with AI, and sends your application — all automatically, with full observability in a Next.js dashboard.',
		featureCards: [
			{
				icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
				title: 'Multi-portal scraping',
				description: 'Continuously scrapes Naukri, Indeed, Glassdoor, and more for jobs matching your criteria — fresh listings, automatically queued.'
			},
			{
				icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
				title: 'HR email discovery',
				description: 'Finds and verifies the hiring manager or HR email for each listing — so your application lands in a real inbox, not an ATS void.'
			},
			{
				icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
				title: 'Personalised cover letters',
				description: 'Each cover letter is generated by Groq against the specific job description and your profile — never the same letter twice.'
			},
			{
				icon: 'M12 19l9 2-9-18-9 18 9-2zm0 0v-8',
				title: 'Automated sending',
				description: 'Sends applications on your behalf with configurable rate limits and cooldowns — respecting portal ToS while maximising reach.'
			},
			{
				icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
				title: 'Full observability',
				description: 'The Next.js dashboard shows every application sent, email opened, reply received, and webhook event — a complete pipeline audit trail.'
			}
		],
		steps: [
			{
				title: 'Configure your profile',
				description: 'Set your target role, skills, location preferences, and upload your resume. QuickHunt uses this as the base for every cover letter.'
			},
			{
				title: 'Let QuickHunt scrape and match',
				description: 'Celery workers scrape configured portals, filter by your criteria, and discover HR emails — all in the background while you focus elsewhere.'
			},
			{
				title: 'Review and watch applications go',
				description: 'Approve the queue or set auto-send, then watch the dashboard as applications go out, emails get tracked, and replies come in.'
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
