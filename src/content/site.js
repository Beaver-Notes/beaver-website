// Single source of truth for anything that changes between releases.
// Edit here, every page follows.

/** Flip to true the day Beaver Sync opens to everyone. */
export const SYNC_LIVE = false;

export const links = {
    github: "https://github.com/Beaver-Notes/Beaver-Notes",
    docs: "https://docs.beavernotes.com",
    blog: "https://blog.beavernotes.com",
    reddit: "https://www.reddit.com/r/BeaverNotes/",
    mastodon: "https://mastodon.social/@Beavernotes",
    bluesky: "https://bsky.app/profile/beavernotes.com",
    x: "https://x.com/BeaverNotes",
    sponsor: "https://github.com/sponsors/Beaver-Notes",
    testflight: "https://testflight.apple.com/join/cspENsZ7",
    playStore: "https://play.google.com/store/apps/details?id=com.beavernotes.app",
    announcement:
        "https://blog.beavernotes.com/2026/08/09/What's-new-at-beaver.html",
    syncSignup: "/sync#plans",
    contactSales: "mailto:danielerolli@proton.me?subject=Beaver%20Sync%20Enterprise",
};

/** Label + destination for the primary Sync call to action, everywhere. */
export const syncCta = SYNC_LIVE
    ? { label: "Get Beaver Sync", to: "/sync#plans" }
    : { label: "Join the Sync beta", to: "/sync#plans" };

/** Status of each feature. Shown as small tags on Home, Sync and use-case pages. */
export const status = {
    sync: SYNC_LIVE ? "available" : "beta",
    databases: "soon",
    ai: "soon",
    plugins: "soon",
    graph: "soon",
};

export const statusLabel = {
    available: "Available",
    beta: "In beta",
    soon: "Coming soon",
};

export const stats = {
    stars: "1.3K",
    license: "MIT",
    since: "2023",
};

export const version = {
    number: "5.0.0",
    date: "November 27, 2026",
};
