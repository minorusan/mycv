/* Flat CV copy for the printed/PDF export. Deliberately separate from data.js:
   the log is written for a human browsing, this is written to be parsed. */

const RESUME = {
  name: 'Klim Shchukin',
  site: 'https://minorusan.github.io/mycv/',
  siteNote: 'Full interactive CV, with video and screenshots of the work:',
  location: 'Poltava, Ukraine',
  phone: '+380983048675',
  email: 'minorusan8@gmail.com',
  links: [
    { label: 'LinkedIn', url: 'https://ua.linkedin.com/in/niceguyklim' },
    { label: 'Telegram', url: 'https://t.me/niceguyklim_dev' },
    { label: 'Etsy shop', url: 'https://klimandzetsuworkshop.etsy.com/' },
  ],

  experience: [
    {
      company: 'Play Perfect',
      title: 'Senior Platform Engineer',
      location: 'Remote',
      period: 'March 2025 - Present',
      bullets: [
        'Built the platform that ships a new game mode as data rather than a client release: a typed remote configuration contract that fails closed on anything it does not recognise, CDN asset delivery behind a kill switch, and per-move telemetry that survives a session restore. A malformed mode now fails alone.',
        'Designed two game modes on an engine-free C# rules core with a thin engine bridge, so the whole rule set tests outside Unity. The first became the engine the rest were cut from.',
        'Wrote a Python simulator that loads the rules assemblies as .NET DLLs and diffs replayed device sessions against what the client emitted — the only way to debug a non-deterministic simulation on hardware.',
        'Owned a Unity major-version upgrade on branches kept in sync with live releases: package manifests, SDK breakage, Android build configuration, removed engine APIs and store version codes across three game variants.',
        'Rewrote the reward pipeline as a versioned migration collecting rewards from several features into one transfer, each registering its prefabs through a provider registry. Ran both paths against a diff, then deleted the old one.',
        'Built the web build and deploy pipeline from nothing: runners, licences and secrets, artifact hashing, backup retention, staging and production routing.',
      ],
      stack: ['C#', 'Unity', 'Zenject', 'Addressables', 'UniTask', 'NUnit', 'Python', 'GitHub Actions', 'WebGL'],
      /* agentic CV: platform-as-data, the replay oracle and CI lead; same bullets, different order */
      agenticOrder: [0, 2, 1, 5, 3, 4],
    },
    {
      company: 'Mantica',
      title: 'Founder & Sole Developer',
      location: 'Poltava, Ukraine',
      period: 'November 2024 - December 2025',
      bullets: [
        'Designed, built, shipped and sold a Flutter subscription app on the App Store and Google Play alone — client, content, billing, landing page and marketing.',
        'Wrote a deterministic astronomical engine with no model in it: twelve unequal day hours against twelve night ones, byte-identical for the same place and date. Later ported into a separate system and held in agreement with it.',
        'Shipped subscriptions on StoreKit and Play Billing, with entitlement checks that survive a reinstall.',
        'Built LLM interpretations grounded in each reader’s own history — earlier draws, notes and logged moods — instead of one generic paragraph per card.',
        'Localised the interface, the card meanings and the reference content into nine languages.',
        'Built a two-hundred-entry structured reference cross-referenced against the clock, and a free-form canvas for building and revisiting custom layouts.',
        'Automated marketing production: a pipeline rendering promo reels scored with locally generated music.',
        'Registered the business and took a D-U-N-S number, wrote the listings, privacy policy and data-safety declarations, and passed both store reviews.',
      ],
      stack: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'StoreKit', 'Play Billing', 'LLM prompting', 'ComfyUI', 'ffmpeg'],
      /* agentic CV: the LLM readings and the generative marketing pipeline lead */
      agenticOrder: [0, 3, 6, 1, 2, 4, 5, 7],
    },
    {
      company: 'Self-Employed (contract)',
      title: 'Senior Unity Developer',
      location: 'Remote',
      period: 'December 2024 - November 2025',
      bullets: [
        'Two behavioural-research applications for a British and an American university, converged from a codebase that had drifted in two: one runtime configuration, with differences expressed per build rather than per codebase.',
        'Rebuilt Android push and local notifications to survive the OS killing the process, with a self-restarting notification manager. A prompt that never arrives is a lost measurement.',
        'Built enrolment and session deeplinks placing a participant in the exact state the study requires, including links opened late.',
        'Carried both onto Unity 6 and added an in-app debug console for non-engineers, gated out of release builds.',
      ],
      stack: ['Unity 6', 'C#', 'Android', 'Deep linking', 'Push notifications'],
    },
    {
      company: 'Warmfare',
      title: 'Senior Unity Developer',
      location: 'Poltava, Ukraine',
      period: 'February 2024 - October 2024',
      bullets: [
        'Embedded a Unity game inside a Flutter application, writing the native bridges in Objective-C, JavaScript and Dart and resolving per-platform memory and compatibility problems.',
        'Led the creative team building a collectible card game from scratch, in the tradition of Marvel Snap and Hearthstone.',
        'Prototyped Node.js and Telegram tooling that shortened the team’s iteration loop.',
      ],
      stack: ['Unity', 'Flutter', 'Dart', 'Objective-C', 'Addressables', 'Zenject', 'Spine', 'Node.js'],
    },
    {
      company: 'Self-Employed (contract)',
      title: 'Senior Unity Developer',
      location: 'Poltava, Ukraine',
      period: 'June 2023 - February 2024',
      bullets: [
        'Carried a client’s mobile game from nothing to soft launch.',
        'Built a Unity project around Stable Diffusion and Google Colab to establish what generative models could actually do inside the engine — the start of the AI work that followed.',
      ],
      stack: ['Unity', 'C#', 'Stable Diffusion', 'Zenject', 'TDD', 'Addressables'],
    },
    {
      company: 'Playgendary',
      title: 'Senior Unity Developer',
      location: 'Poltava, Ukraine',
      period: 'February 2023 - June 2023',
      bullets: [
        'Three live titles with real players on them: new mobs, windows and features on one; tournaments and a season pass built from the infrastructure up on another; a bug sweep and redesign on the third.',
      ],
      stack: ['Unity', 'C#', 'LiveOps'],
    },
    {
      company: 'Self-Employed (contract)',
      title: 'Senior Unity Developer',
      location: 'Poltava, Ukraine',
      period: 'February 2022 - February 2023',
      bullets: [
        'Game AI and game-design tooling for an idle title, infrastructure and architecture for a Monopoly variant, and graffiti tooling plus core architecture for an open-world game.',
        'Shipped Jawharpia, my own application for jaw harp players, and a set of Node.js Telegram bots, one of which is still in use.',
      ],
      stack: ['Unity', 'C#', 'Node.js', 'Telegram API'],
    },
    {
      company: 'Crysberry Studio',
      title: 'Senior Unity Developer',
      location: 'Kharkiv, Ukraine',
      period: 'November 2018 - February 2022',
      bullets: [
        'Architected the backend and embedded radio station for the Kharkiv Literature Museum application, nominated for a Webby.',
        'Rebuilt an American client’s gambling title: near-total refactor of the legacy systems, redesign, UI work and game-designer tooling.',
        'Released a 3D house-builder application that measurably moved the client’s business.',
        'Bridged native iOS SDKs into Unity, and shipped a run of smaller AR applications for small businesses.',
        'Interviewed developers, scoped and estimated presale projects, and ran the R&D behind them.',
      ],
      stack: ['Unity', 'C#', 'Objective-C', 'iOS', 'AR Foundation', 'Backend architecture'],
    },
  ],

  earlier: [
    {
      company: 'iLogos Europe',
      title: 'Unity Developer',
      period: 'May 2018 - November 2018',
      line: 'Outstaffed onto Nekki’s engine team for Shadow Fight 3; hit a 30 fps target on the oldest hardware still supported.',
    },
    {
      company: 'Bini Bambini',
      title: 'Unity Developer',
      period: 'May 2017 - February 2018',
      line: 'Minigames for toddler applications, over a native plugin layer in Objective-C, Java and JavaScript that the whole studio built on.',
    },
    {
      company: 'Tundra Mobile',
      title: 'iOS / Unity Developer',
      period: 'May 2015 - April 2017',
      line: 'Moved a client from game reskins to a visual-novel product with the Node.js backend it had never had; shipped small Unity titles and an Objective-C business application for a laundry franchise.',
    },
    {
      company: 'Digital Cloud Technologies',
      title: '.NET Developer',
      period: 'February 2014 - December 2014',
      line: 'First job, and the only one that was not Unity: a WPF YouTube client for Windows 8 and Windows Phone that could download whole playlists.',
    },
  ],

  /* The agentic AI work. The agentic CV leads with all of it; the Unity CV keeps it as one section, one line each. */
  ai: {
    title: 'Independent R&D — Agentic Systems & Self-Hosted AI',
    period: 'January 2026 - Present',
    intro:
      'Everything here runs on hardware I own, against models I host. Some of it has run daily for months; some is still a specification, and each line says which.',
    projects: [
      {
        name: 'Ayin — coding-agent harness for local LLMs',
        meta: 'TypeScript · open source, MIT · ~87k lines · 46 tools',
        short:
          'Ayin — a published, MIT-licensed coding-agent harness built around the failure modes of small local models: crash-safe tracing, enforced exit gates, stuck-loop detection, and an overnight corpus that stores only answers whose citations verify against the bytes on disk; measured with its own Terminal-Bench / SWE-bench harness.',
        bullets: [
          'Built a terminal and headless coding agent for open-weights models I host myself (a 27B model on one 24 GB GPU), designed around how small models fail: looping, drifting off the task, and claiming work they never did.',
          'Replaced prompt instructions with enforced controls: one finish() exit behind skeptic, repository-rules and diff gates; a windowed stuck-loop detector keyed on actions with bounded restarts; lexical claim-versus-action detectors; the user’s verbatim request passed to every gate; read-before-edit and read-back-after-write enforced by the tools.',
          'Designed crash-safe execution tracing: a span tree per session, turn, round and model or tool call, append-only JSONL flushed every 250 ms, per-span eval flags, an offline HTML viewer and a hand-written OpenTelemetry exporter for Langfuse.',
          'Built "indulge": overnight, the agent chooses its own questions about a codebase and stores only answers whose citations verify against path, line range and blob SHA; changed code is labelled stale; the run survives kill -9 with zero duplicates.',
          'Built ayin-evals: Docker-isolated Terminal-Bench and SWE-bench Verified tasks, a reproducibility key (agent commit, weights, quantisation, context, grader), oracle-validated graders, an LLM judge classifying failures as model, harness, environment or budget, and automatic resume after a reboot.',
          'Grew ayin-evals into a full pipeline: three task tiers (31 imported standard tasks, work on a repo pinned at a commit, build-from-spec projects scored by milestones against hidden tests), a run console (local or hosted model, plan mode, attempts, budget), snapshot-to-snapshot comparison labelled clean or confounded, one-click rerun of failures, quarantine of tasks whose reference solution fails, and a CPU cap after a heavy build overheated the host and dropped the GPU link.',
          'Used benchmarks to find harness defects rather than chase a score: a silent 300 s HTTP ceiling behind a "20-minute" limit took one exercise from 0/31 to 31/31 once fixed; a cache-stable prompt layout cut round time at 50–90k tokens from ~75 s to ~10 s.',
        ],
      },
      {
        name: 'Zetsu — self-hosted agent platform',
        meta: 'TypeScript · Dart/Flutter · Socket.IO · SQLite + sqlite-vec · Ollama · ~181k lines',
        short:
          'Zetsu — a self-hosted GPT-like platform (~181k lines, 66 tools, 46 scheduled agents) that orchestrates other agents over one shared GPU: it runs ayin and verifies its output, dispatches Claude Code, drives the podcast pipeline, reads Telegram and writes my book; layered memory and RAG, and a local voice loop with a custom-trained voice.',
        bullets: [
          'Architected a GPT-like assistant that runs entirely at home: one daemon plus Flutter app, CLI, web admin and device beacons on a typed Socket.IO contract (~200 events); 66 tools and 46 scheduled autonomous agents; 960 commits in six months.',
          'Built an agent-of-agents layer: dispatches the ayin coding agent headless and verifies its work independently (fresh-model diff review, protocol-contract check, compiler, deploy validation); launches Claude Code on in-app feedback on a schedule; drives the podcast pipeline end to end.',
          'Designed one-door GPU arbitration for many consumers on one RTX 3090: priority queue with aging (a chat reply once waited 4 min 27 s behind 119 embedding calls), authorities as priority rather than locks, presets as the only thing deciding VRAM residency, and an import-graph build check that makes bypassing it a compile error.',
          'Made autonomy crash-safe: plan execution commits before every tool call so a power cut leaves at most one ambiguous step — validated with kill -9, which also caught a cascade-delete data-loss bug.',
          'Built memory and RAG: provenance-tagged facts with a forgetting curve and MMR retrieval; a book RAG of 12,498 Q/A pairs over 2,008 pages, 93% verified word for word against the source; a fine-tuned 270M query router (81% exact on 736 held-out queries); Telegram ingestion over MTProto into a nightly people knowledge base.',
          'Built a nightly book-writing agent that drafts one researched section from my own sketches, never overwrites approved text, and gates its prose through a detect / minimal-rewrite / accept-if-better loop.',
          'Built a fully local voice loop: Silero VAD, streaming STT, and a Russian VITS voice I trained on 685 clips and ported to pure TypeScript (~5x real time on CPU); first-audio latency cut from 22.7 s to ~3.4 s by taking the LLM out of the hot path.',
        ],
      },
      {
        name: 'Autonomous podcast factory',
        meta: 'TypeScript · ffmpeg · ComfyUI · TTS · YouTube Data API',
        short:
          'Podcast factory — fully automated from a book posted to a Telegram channel to a finished episode and Shorts on YouTube, rendered across a Linux/Windows/macOS fleet, power-cut-proof, with a measured antislop engine.',
        bullets: [
          'Fully automated from a book posted to a Telegram channel to a finished episode, chapters and Shorts on YouTube: ingest and validation, grounded two-voice script, QA, TTS, generated music, render and scheduled upload — nightly, with no human step.',
          'Spread rendering across Linux, Windows and macOS workers with content-addressed jobs, persistent queues, liveness-aware reassignment and per-worker capability learning; a write-ahead ledger makes multi-hour jobs survive a power cut at the cost of one step.',
          'Built an antislop engine — deterministic detection, rewrite of only the flagged line, accepted only if a deterministic re-count improves. A prompt ban cut a stock phrase from 10.6 to 7.3 per 1,000 words; the gated sweep took it to 0.',
          'Built a cost-ordered QA stack (corruption, repetition, degeneration and hallucination checks, render-blocking gate): 912 chunks audited, 74 regenerated, one corrupted episode stopped before voicing.',
          'Hardened unattended publishing: reboot catch-up without bursts, a three-class failure taxonomy that replaced a regex which had silently cost three days of uploads, live-channel reconciliation so nothing posts twice, resumable chunked uploads.',
        ],
      },
      {
        name: 'Agentic Etsy factory — animated stream packs',
        meta: 'Python · uv · ComfyUI · HiDream-O1 · Wan 2.2 · SAM3 · Etsy API · klimandzetsuworkshop.etsy.com',
        short:
          'Etsy pack factory — an agent pipeline that turns one theme reference into a validated, listing-ready pack of animated stream graphics, on under 300k Sonnet-agent tokens; four packs built, human-approved before anything is published. Shop: klimandzetsuworkshop.etsy.com.',
        bullets: [
          'Built an agentic pipeline for a digital-goods shop: a theme reference image goes in, a validated ZIP of animated backgrounds, overlays, alerts, emotes, badges and panels comes out, driven by a Sonnet agent on under 300,000 tokens. Four themed packs built, each sold as a full pack plus its parts.',
          'Found the real bottleneck was the model, not the prompt: SDXL-class models ignored dense prompts for weeks, HiDream-O1 followed a paragraph on the first try. Style is written down and approved before anything else is built.',
          'Animated in layers instead of whole-frame video: a clean base, Wan 2.2 character clips cut out with SAM3 tracking and composed in code, procedural rain, leaves and glows. Whole-frame video leaked motion where it did not belong.',
          'Put every pack behind a ~380-file spec (path, size, duration, alpha, byte caps) that must validate before shipping; every listing carries a REPRODUCE.md so it can be rebuilt from that file alone; ~6,800 lines of Python, one CLI per stage, managed with uv.',
          'Kept a person in the loop by design: base image and animated preview are approved before any bundle, nothing is published unreviewed (Etsy bans bot-made listings and requires AI disclosure). Drafts upload through the official Etsy API, resumably; GPU access goes through the shared queue and long encodes go to the render fleet.',
        ],
      },
    ],
    other: [
      'Kahili — a Sentry dashboard where four agents group errors, work out causes against the repository and implement change requests, reporting daily from a Raspberry Pi 5.',
      'Keli — an inference gateway and two-GPU scheduler: model registry, per-model queues, VRAM accounting, loading and unloading of LLM, speech-to-text and text-to-speech. In daily use.',
      'A Linux kernel module in C recovering an external GPU over Thunderbolt without a reboot: PCIe bus reset, link-speed capping, AER cleanup.',
      'Pardes — a personal library of roughly 685,000 books on a Raspberry Pi 5: fast search, REST API, Flutter client, ingestion from Telegram.',
      'Computer vision on a NUC that halts a robot vacuum over MIoT before it spreads what it has found, running as a systemd service.',
    ],
  },

  education: {
    teaching: 'Lecturing on AI and agentic development — how the agent loop works, where it breaks, and what separates an agent you can point at real code from one that demos well. 2026 to present.',
    courses: [
      'Agentic RAG Architecture — robot_dreams, 2026',
      'Flutter & Dart: The Complete Guide — Udemy, 2024',
      'The Complete Guide to Becoming a Software Architect — Udemy, 2022',
      'The Complete Node.js Developer Course — Udemy, 2020',
      'Deep Learning A-Z: Python & AWS — Udemy, 2019',
      'Graph Theory Algorithms — Udemy, 2019',
      'Shader Development from Scratch with Cg — Udemy, 2018',
    ],
    note: 'Fourteen completed technical courses in total, 2018 to 2026.',
  },

  languages: ['Ukrainian — native', 'Russian — native', 'English — professional working proficiency'],
};

/* Two CVs from one set of facts. Both carry every job and every project; a variant only chooses the
   headline, the order of sections, which bullets lead, and how much room the AI work gets. */
const RESUME_VARIANTS = {
  unity: {
    label: 'Unity Developer',
    file: 'Klim Shchukin - Unity Developer',
    title: 'Senior Unity Developer — Platform & Game Systems',
    summary: [
      'Senior engineer, twelve years shipping mobile games and applications, most of it in Unity and C#. I build the layer under the product — game-mode platforms, reward pipelines, build and deploy infrastructure, native bridges, diagnostic tooling — and I own upgrades and migrations other people would rather not touch.',
      'Also a Flutter developer who designed, built, shipped and sold a subscription app on both stores alone, and, since 2026, a daily practitioner of agentic AI: a coding agent and a self-hosted assistant platform I built and use every day. I teach the subject as well.',
    ],
    sections: ['summary', 'experience', 'ai-brief', 'skills', 'education', 'languages'],
    skills: [
      { group: 'Languages', items: ['C#', 'Dart', 'TypeScript', 'JavaScript', 'Python', 'Objective-C', 'C', 'Java'] },
      { group: 'Engines & frameworks', items: ['Unity', 'Unity 6', 'Flutter', 'Node.js', '.NET', 'WPF', 'React'] },
      {
        group: 'Unity ecosystem',
        items: ['Zenject', 'UniRx', 'UniTask', 'Addressables', 'DOTween', 'Spine', 'TextMeshPro', 'Odin Inspector', 'PlayMaker', 'Shader Graph', 'Cg'],
      },
      {
        group: 'Platform & delivery',
        items: ['CI/CD', 'GitHub Actions', 'WebGL', 'Android', 'Gradle', 'iOS', 'CocoaPods', 'Firebase', 'Azure Blob Storage', 'MongoDB', 'PostgreSQL', 'Docker', 'Remote config', 'Telemetry', 'Deep linking', 'Push notifications'],
      },
      {
        group: 'AI & machine learning',
        items: ['Coding agents', 'Local LLMs', 'Ollama', 'RAG', 'Vector stores', 'LoRA fine-tuning', 'OpenAI API', 'Whisper', 'YOLO', 'OpenCV', 'Stable Diffusion'],
      },
      { group: 'Practice', items: ['TDD', 'NUnit', 'Software architecture', 'Dependency injection', 'Profiling', 'Code review', 'Mentoring', 'Estimation', 'Hiring', 'Technical interviewing'] },
    ],
  },

  agentic: {
    label: 'Agentic AI Developer',
    file: 'Klim Shchukin - Agentic AI Developer',
    title: 'Agentic AI Engineer — LLM Agents, RAG & Self-Hosted Inference',
    summary: [
      'Engineer with twelve years of production software behind me — Unity and C#, Flutter, Node.js — who has spent 2026 building agent systems that run every day on hardware I own: a coding-agent harness engineered around the failure modes of small local models, a self-hosted assistant platform that orchestrates other agents over one shared GPU, and a content pipeline that turns a book posted to Telegram into a published YouTube episode with no human step.',
      'What I bring from platform work is the habit of building things that fail closed: enforced gates instead of instructions in the prompt, state that resumes itself after a power cut, traces and reproducible evals instead of demos — and saying plainly which numbers were measured and which were not. I teach agentic development as well.',
    ],
    sections: ['summary', 'ai-full', 'experience', 'skills', 'education', 'languages'],
    skills: [
      {
        group: 'Agentic systems',
        items: ['Agent loops & tool calling', 'Multi-agent orchestration', 'Guardrails & verification gates', 'Tracing (OpenTelemetry, Langfuse)', 'Evals (Terminal-Bench, SWE-bench, LLM-as-judge)', 'Prompt design', 'Claude Code', 'Codex CLI'],
      },
      {
        group: 'RAG & memory',
        items: ['Hybrid retrieval (BM25 + dense, RRF)', 'sqlite-vec', 'Embeddings', 'Citation verification', 'Long-term memory', 'LoRA fine-tuning', 'Small-model routers'],
      },
      {
        group: 'Inference & models',
        items: ['Ollama', 'llama.cpp', 'Local LLM serving', 'VRAM & context tuning', 'OpenAI API', 'ComfyUI', 'Whisper', 'Silero VAD', 'VITS / ONNX TTS', 'YOLO', 'Stable Diffusion'],
      },
      { group: 'Languages', items: ['TypeScript', 'C#', 'Dart', 'JavaScript', 'Python', 'C', 'Objective-C', 'Java'] },
      {
        group: 'Platform & delivery',
        items: ['Node.js', 'Socket.IO', 'Flutter', 'Docker', 'Linux & systemd', 'GitHub Actions', 'SQLite', 'PostgreSQL', 'Firebase', 'Telegram API', 'YouTube Data API', 'ffmpeg'],
      },
      { group: 'Games & mobile', items: ['Unity', 'Zenject', 'Addressables', 'UniTask', 'NUnit', 'iOS', 'Android', 'WebGL'] },
      { group: 'Practice', items: ['Software architecture', 'Crash-safe design', 'TDD', 'Code review', 'Mentoring', 'Teaching', 'Estimation', 'Hiring'] },
    ],
  },
};
