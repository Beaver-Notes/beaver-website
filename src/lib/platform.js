// Best-effort platform detection for the primary download button.
// Returns "macOS" | "Windows" | "Linux" | "iOS" | "Android" | null.
export function detectPlatform() {
    if (typeof navigator === "undefined") return null;
    const ua = navigator.userAgent || "";
    if (/android/i.test(ua)) return "Android";
    if (/iPad|iPhone|iPod/.test(ua)) return "iOS";
    if (/windows|win32|win64/i.test(ua)) return "Windows";
    if (/macintosh|mac os x/i.test(ua)) return "macOS";
    if (/linux/i.test(ua)) return "Linux";
    return null;
}

export function isMobilePlatform(p) {
    return p === "iOS" || p === "Android";
}
