// Copy and data for /industry and /education.
// Rules for anything added here:
//  - No compliance claims, no invented customers, quotes, stats or prices.
//  - AI, Databases, Plugins and Graph view are not shipped: tag them `soon`.
//  - Beaver Sync features carry `syncTag`, which follows SYNC_LIVE in site.js.
// `icon` is a key into the icon map in UseCasePage.vue.

import { status, links } from "./site.js";

const syncTag = { status: status.sync, label: "Beaver Sync" };
const soon = { status: "soon" };

/* ───────────────────────────── Industry ───────────────────────────── */

export const industry = {
    documentTitle: "Beaver Notes for work, teams and industries",
    title: "Notes for work that has to stay private.",
    lead: "See how Beaver fits engineering, legal, research and product work. Everything is encrypted on your device, and sync and teamwork are there when you want them.",
    finalTitle: "Start with the app. Add the team later.",
    finalLead:
        "Beaver is free, needs no account, and works offline. Move to Beaver Sync when your notes need to follow you or your team.",
    segments: [
        {
            id: "software",
            nav: "Software teams",
            title: "Runbooks, specs and diagrams in one encrypted place.",
            story: "Write specs in Markdown, paste code with syntax highlighting, and sketch systems with Mermaid diagrams. Link notes to each other so the runbook points to the architecture page. Your notes live on your machine, so internal docs are not sitting on a stranger's server.",
            features: [
                {
                    icon: "code",
                    title: "Code blocks with highlighting",
                    text: "Paste commands and snippets that stay readable.",
                },
                {
                    icon: "flow",
                    title: "Mermaid diagrams",
                    text: "Draw flows and sequences from text, right in the note.",
                },
                {
                    icon: "link",
                    title: "Linked notes",
                    text: "Connect runbooks, specs and decisions with links.",
                },
                {
                    icon: "plug",
                    title: "Integrations, like GitHub issues in a workspace",
                    text: "Sandboxed plugins and integrations are planned.",
                    tag: soon,
                },
            ],
            cta: { label: "Read the docs", href: links.docs },
            mock: {
                title: "Runbook: restart the queue worker",
                blocks: [
                    { type: "h", text: "When jobs stop draining" },
                    {
                        type: "p",
                        text: "Check the worker first. Restart it only if the log shows the same error twice.",
                    },
                    {
                        type: "code",
                        lang: "bash",
                        text: "journalctl -u queue-worker -n 50\nsystemctl restart queue-worker",
                    },
                    {
                        type: "mermaid",
                        content:
                            "graph LR\n  A[API] --> B[Queue]\n  B --> C[Worker]\n  C --> D[(Database)]",
                    },
                    {
                        type: "task",
                        items: [
                            { text: "Confirm the queue depth is falling", done: true },
                            { text: "Post the cause in the incident note", done: false },
                        ],
                    },
                    {
                        type: "links",
                        items: ["Architecture overview", "Incident template"],
                    },
                ],
            },
        },
        {
            id: "legal",
            nav: "Legal & consulting",
            title: "Client notes that stay between you and the client.",
            story: "Matter notes, call summaries and drafts are encrypted on your device with a passphrase only you know. When you move to hosted sync, Beaver Sync is zero-knowledge, so the server stores data it cannot read. Version history shows what changed, and export gives you a PDF when you need to hand something over.",
            features: [
                {
                    icon: "lock",
                    title: "Encrypted on your device",
                    text: "AES-256-GCM and XChaCha20-Poly1305, with an Argon2id passphrase.",
                },
                {
                    icon: "history",
                    title: "Version history",
                    text: "30 days on Starter, one year on Pro and above.",
                    tag: syncTag,
                },
                {
                    icon: "user",
                    title: "Guest access",
                    text: "Let a client view or comment without a full seat.",
                    tag: syncTag,
                },
                {
                    icon: "download",
                    title: "Export to PDF, Markdown or HTML",
                    text: "Your notes leave in formats anyone can open.",
                },
            ],
            cta: { label: "See Beaver Sync plans", to: "/sync#plans" },
            mock: {
                title: "Matter notes: supplier agreement review",
                blocks: [
                    { type: "h", text: "Call summary" },
                    {
                        type: "p",
                        text: "Client wants the liability cap raised. Termination notice stays at 60 days.",
                    },
                    {
                        type: "task",
                        items: [
                            { text: "Send revised clause 9 draft", done: true },
                            { text: "Ask about the renewal date", done: false },
                        ],
                    },
                    {
                        type: "file",
                        name: "Supplier agreement v3.pdf",
                        kind: "PDF document",
                        size: "1.1 MB",
                    },
                    { type: "tags", items: ["confidential", "contracts"] },
                ],
                aside: {
                    title: "Version history",
                    tag: syncTag,
                    items: [
                        { label: "Added call summary", meta: "Today" },
                        { label: "Edited clause 9", meta: "Yesterday" },
                        { label: "Created note", meta: "Last week" },
                    ],
                },
            },
        },
        {
            id: "healthcare-research",
            nav: "Healthcare & research",
            title: "Observations, recordings and sketches, kept on your device.",
            story: "Keep field notes, interview recordings and reference material together. Audio notes live next to your typed notes, and labels and folders keep studies apart. Nothing leaves your device unless you turn on sync. Your organization's own rules still decide what you should store.",
            features: [
                {
                    icon: "mic",
                    title: "Audio notes",
                    text: "Record an interview and keep it inside the note.",
                },
                {
                    icon: "sparkle",
                    title: "On-device transcription",
                    text: "Turn recordings into text without sending them anywhere.",
                    tag: soon,
                },
                {
                    icon: "pen",
                    title: "Draw mode",
                    text: "Sketch a diagram or annotate by hand.",
                },
                {
                    icon: "key",
                    title: "Passphrase and recovery code",
                    text: "A 256-bit recovery code is made for you at setup.",
                },
            ],
            cta: { label: "Download Beaver", to: "/download" },
            mock: {
                title: "Interview 07: sleep diary study",
                blocks: [
                    { type: "audio", label: "interview-07.m4a" },
                    { type: "h", text: "Observations" },
                    { type: "draw", sketch: "cell", height: 190 },
                    {
                        type: "task",
                        items: [
                            { text: "Participant describes waking at night", done: true },
                            { text: "Mentions the diary app is hard to open", done: true },
                            { text: "Ask about evenings at the follow-up", done: false },
                        ],
                    },
                    { type: "tags", items: ["study-a", "needs follow-up"] },
                ],
                aside: {
                    title: "Transcript",
                    tag: soon,
                    items: [{ label: "Coming with on-device transcription" }],
                },
            },
        },
        {
            id: "startups",
            nav: "Startups & product",
            title: "One workspace from first pitch to launch week.",
            story: "Keep the roadmap, meeting notes and launch checklist in the same place. Bring your existing pages over from Notion, then share a workspace with your team once you need to work together. Start free on one laptop and grow into shared workspaces.",
            features: [
                {
                    icon: "team",
                    title: "Shared workspaces and permissions",
                    text: "Give each team its own space and decide who can edit.",
                    tag: syncTag,
                },
                {
                    icon: "bolt",
                    title: "Real-time editing",
                    text: "Work in the same note at the same time.",
                    tag: syncTag,
                },
                {
                    icon: "db",
                    title: "Databases",
                    text: "Notion-style tables with formulas you can describe in plain language.",
                    tag: soon,
                },
                {
                    icon: "import",
                    title: "Import from Notion",
                    text: "Also Obsidian, Evernote, Apple Notes, Bear and Markdown folders.",
                },
            ],
            cta: { label: "See Beaver Sync plans", to: "/sync#plans" },
            mock: {
                title: "Launch checklist",
                blocks: [
                    { type: "h", text: "Before we ship" },
                    {
                        type: "task",
                        items: [
                            { text: "Final pass on the pricing page", done: true },
                            { text: "Write the announcement post", done: false },
                            { text: "Test the installer on Windows", done: false },
                        ],
                    },
                    {
                        type: "table",
                        caption: "Launch plan",
                        head: ["Item", "Owner", "Status"],
                        rows: [
                            ["Onboarding flow", "Sam", "In progress"],
                            ["Billing page", "Ana", "Planned"],
                        ],
                    },
                ],
            },
        },
    ],
};

/* ───────────────────────────── Education ──────────────────────────── */

export const education = {
    documentTitle: "Beaver Notes for students, teachers, researchers and IT",
    title: "Notes for every part of school.",
    lead: "From a first lecture to an IT review, Beaver is free to use, needs no account, and works offline. Your notes stay on your device unless you choose to sync.",
    finalTitle: "Try it on your own notes first.",
    finalLead:
        "Download Beaver, import what you already have, and see if it fits. Add Beaver Sync only if you need it.",
    segments: [
        {
            id: "students",
            nav: "Students",
            title: "Lecture notes that keep up with the lecture.",
            story: "Type fast, write formulas with LaTeX-style math, or switch to draw mode for a diagram the lecturer sketched. Record the lecture as an audio note and keep it beside your own. Beaver is free, needs no account, and works without a connection.",
            features: [
                {
                    icon: "func",
                    title: "Math with KaTeX",
                    text: "Write equations that look like the textbook.",
                },
                {
                    icon: "pen",
                    title: "Draw mode",
                    text: "Handwrite or sketch right inside a note.",
                },
                {
                    icon: "mic",
                    title: "Audio notes",
                    text: "Record a lecture and keep it with your notes.",
                },
                {
                    icon: "cloudoff",
                    title: "Free, no account, works offline",
                    text: "Use it on the train or in a room with no signal.",
                },
            ],
            cta: { label: "Download Beaver", to: "/download" },
            mock: {
                title: "Calculus: the chain rule",
                blocks: [
                    { type: "h", text: "Chain rule" },
                    { type: "math", latex: String.raw`\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)` },
                    { type: "draw", sketch: "graph", height: 190 },
                    {
                        type: "p",
                        text: "Work from the outside in. Differentiate the outer function, then multiply.",
                    },
                    { type: "tags", items: ["calculus", "exam week"] },
                ],
            },
        },
        {
            id: "teachers",
            nav: "Teachers & schools",
            title: "A shared space for a class, without handing it to anyone.",
            story: "Plan lessons, keep handouts and share a workspace with co-teachers. Students can use Beaver on their own, free, with no account. Export a handout to PDF when you need paper. Beaver Sync adds shared workspaces and guest access.",
            features: [
                {
                    icon: "team",
                    title: "Shared workspaces",
                    text: "One space for the department, with permissions.",
                    tag: syncTag,
                },
                {
                    icon: "user",
                    title: "Guest access",
                    text: "Let someone view or comment without a full seat.",
                    tag: syncTag,
                },
                {
                    icon: "download",
                    title: "Export to PDF",
                    text: "Turn a lesson note into a printable handout.",
                },
                {
                    icon: "folder",
                    title: "Folders and labels",
                    text: "Sort by class, unit or term.",
                },
            ],
            cta: { label: "See Beaver Sync plans", to: "/sync#plans" },
            mock: {
                title: "Year 9 biology: cell structure",
                blocks: [
                    { type: "h", text: "Lesson plan" },
                    { type: "draw", sketch: "cell", height: 190 },
                    {
                        type: "task",
                        items: [
                            { text: "Starter: label the diagram", done: true },
                            { text: "Main task: compare plant and animal cells", done: false },
                            { text: "Plenary: three-question check", done: false },
                        ],
                    },
                    { type: "file", name: "Cell structure handout.pdf", kind: "PDF document", size: "820 KB" },
                    { type: "tags", items: ["year-9", "biology"] },
                ],
                aside: {
                    title: "Workspace members",
                    tag: syncTag,
                    items: [
                        { label: "Science department", meta: "Can edit" },
                        { label: "Teaching assistant", meta: "Can comment" },
                    ],
                },
            },
        },
        {
            id: "universities",
            nav: "Universities & research",
            title: "Long documents, linked ideas, files you own.",
            story: "Build a thesis or literature review as linked notes instead of one giant file. Bring your existing notes over, keep equations and diagrams in the text, and export to Markdown when you need to move on. Point folder sync at a drive you already trust.",
            features: [
                {
                    icon: "link",
                    title: "Linked notes",
                    text: "Connect sources, claims and chapters.",
                },
                {
                    icon: "import",
                    title: "Import what you have",
                    text: "Notion, Obsidian, Evernote, Apple Notes, Bear and Markdown folders.",
                },
                {
                    icon: "folder",
                    title: "Folder sync, free",
                    text: "Sync through iCloud, Dropbox, OneDrive or a NAS you control.",
                },
                {
                    icon: "graph",
                    title: "Graph view",
                    text: "See how your notes connect.",
                    tag: soon,
                },
            ],
            cta: { label: "Read the docs", href: links.docs },
            mock: {
                title: "Thesis: chapter 3 methods",
                blocks: [
                    { type: "h", text: "Sampling approach" },
                    {
                        type: "p",
                        text: "Describe how participants were selected, and why. Cite the pilot study.",
                    },
                    { type: "math", latex: String.raw`n = \frac{z^2 \cdot p(1-p)}{e^2}` },
                    { type: "file", name: "Pilot study.pdf", kind: "PDF document", size: "2.4 MB" },
                    {
                        type: "links",
                        items: ["Pilot study notes", "Reading list", "Ethics form"],
                    },
                ],
            },
        },
        {
            id: "it-admins",
            nav: "IT admins & procurement",
            title: "Software you can inspect before you deploy it.",
            story: "Beaver is MIT licensed and the full source is public, including the encryption. Local use needs no account and no server. If you need central control, the Enterprise plan adds SSO, audit logs and self-hosting. Read the code, then decide.",
            features: [
                {
                    icon: "github",
                    title: "Open source, MIT",
                    text: "Review the app and the encryption on GitHub.",
                },
                {
                    icon: "shield",
                    title: "Documented encryption",
                    text: "AES-256-GCM, XChaCha20-Poly1305, Argon2id and ML-KEM.",
                },
                {
                    icon: "folder",
                    title: "Sync to your own storage",
                    text: "Folder sync works with a NAS or a drive you manage.",
                },
                {
                    icon: "server",
                    title: "SSO, audit logs and self-hosting",
                    text: "Available on the Enterprise plan.",
                    tag: syncTag,
                },
            ],
            cta: { label: "Read the source on GitHub", href: links.github },
            mock: {
                title: "Evaluation notes",
                blocks: [
                    { type: "h", text: "What to check" },
                    {
                        type: "task",
                        items: [
                            { text: "License: MIT", done: true },
                            { text: "Works without an account", done: true },
                            { text: "Data stored as encrypted files on the device", done: true },
                            { text: "Sync folder can sit on our own storage", done: false },
                        ],
                    },
                    {
                        type: "code",
                        lang: "bash",
                        text: "git clone https://github.com/Beaver-Notes/Beaver-Notes.git\ncd Beaver-Notes",
                    },
                    { type: "tags", items: ["review", "open source"] },
                ],
                aside: {
                    title: "Enterprise",
                    tag: syncTag,
                    items: [
                        { label: "SSO / SAML" },
                        { label: "Audit logs" },
                        { label: "Self-hosted" },
                    ],
                },
            },
        },
    ],
};
