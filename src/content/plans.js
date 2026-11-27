// Beaver Sync plans. Prices are USD, excluding VAT / sales tax.
// `yearly` is the total billed per year (per seat for Team).

export const plans = [
    {
        id: "free",
        name: "Free",
        audience: "personal",
        bestFor: "Personal notes on one or many devices",
        price: { monthly: 0, yearly: 0 },
        cta: { label: "Download Beaver", to: "/download", variant: "secondary" },
        highlights: [
            "Full editor, no limits on notes or devices",
            "Free folder sync through your own cloud",
            "Join shared notes you're invited to",
            "Bring your own AI key",
            "Export everything, any time",
        ],
    },
    {
        id: "starter",
        name: "Starter",
        audience: "personal",
        bestFor: "Individuals who want hosted sync",
        price: { monthly: 4, yearly: 38 },
        cta: { label: "Choose Starter", variant: "secondary" },
        highlights: [
            "Everything in Free",
            "Zero-knowledge encrypted sync, 10 GB",
            "Version history for 30 days",
            "Invite others to edit your notes",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        audience: "personal",
        bestFor: "Power users with a lot to keep",
        price: { monthly: 9, yearly: 86 },
        popular: true,
        cta: { label: "Choose Pro", variant: "primary" },
        highlights: [
            "Everything in Starter",
            "50 GB of encrypted storage",
            "Version history for 1 year",
        ],
    },
    {
        id: "team",
        name: "Team",
        audience: "business",
        bestFor: "Teams that need workspaces and permissions",
        price: { monthly: 12, yearly: 115 },
        perSeat: true,
        popular: true,
        cta: { label: "Choose Team", variant: "primary" },
        highlights: [
            "Everything in Pro",
            "Shared workspaces with roles and permissions",
            "100 GB + 25 GB per seat",
            "Invite guests who aren't on your plan",
            "Admin dashboard",
        ],
    },
    {
        id: "enterprise",
        name: "Enterprise",
        audience: "business",
        bestFor: "Organizations that need control and scale",
        price: { monthly: null, yearly: null },
        cta: { label: "Talk to us", variant: "secondary", contact: true },
        highlights: [
            "Everything in Team",
            "SSO / SAML and audit logs",
            "Self-hosting",
            "Custom storage, history and AI limits",
        ],
    },
];

const Y = true;
const N = false;

// Order matches `plans`: Free, Starter, Pro, Team, Enterprise.
export const comparison = [
    {
        section: "Notes",
        rows: [
            { label: "Notes, editor, folders and labels", values: [Y, Y, Y, Y, Y] },
            { label: "Version history", values: [N, "30 days", "1 year", "1 year", "Custom"] },
            { label: "Export and GDPR data deletion", values: [Y, Y, Y, Y, Y] },
        ],
    },
    {
        section: "Sync and storage",
        rows: [
            { label: "Folder sync with your own cloud", values: [Y, Y, Y, Y, Y] },
            { label: "Beaver Sync (zero-knowledge, post-quantum)", values: [N, Y, Y, Y, Y] },
            { label: "Storage", values: [N, "10 GB", "50 GB", "100 GB + 25 GB per seat", "Custom"] },
        ],
    },
    {
        section: "Collaboration",
        rows: [
            { label: "Join shared notes you're invited to", values: [Y, Y, Y, Y, Y], note: "An account is needed to accept an invite." },
            { label: "Invite others to edit your notes", values: [N, Y, Y, Y, Y] },
            { label: "Workspaces and permissions", values: [N, N, N, Y, Y] },
            { label: "Invite guests", values: [N, N, N, Y, Y], note: "Guests can view or comment without a paid seat." },
        ],
    },
    {
        section: "AI",
        rows: [
            { label: "AI assistant", values: ["Bring your own key", Y, Y, Y, "Custom limits"], note: "Planned: on-device AI features are in development." },
        ],
    },
    {
        section: "Admin and security",
        rows: [
            { label: "Admin dashboard", values: [N, N, N, Y, Y] },
            { label: "SSO / SAML", values: [N, N, N, N, Y] },
            { label: "Audit logs", values: [N, N, N, N, Y] },
            { label: "Self-hosting", values: [N, N, N, N, Y] },
        ],
    },
];
