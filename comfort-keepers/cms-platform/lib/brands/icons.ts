const ICON_ALIASES: Record<string, string> = {
    HomeHeart: "HandHeart",
};

/**
 * Resolves a visual icon name based on service title and CMS-provided icon.
 * Ensures consistent rendering even if CMS data is missing or mismatched.
 */
export function resolveServiceIcon(title: string, cmsIcon: string | null): string {
    // If the CMS specifically provided a valid icon, trust it.
    if (cmsIcon && cmsIcon.trim() !== "") {
        return ICON_ALIASES[cmsIcon] || cmsIcon;
    }

    const t = title.toLowerCase();

    // Keyword-based fallback mapping (Brand Resilience)
    if (t.includes("home") || t.includes("in-home")) return "Home";
    if (t.includes("respite") || t.includes("coffee") || t.includes("break")) return "Coffee";
    if (t.includes("adult") || t.includes("day")) return "Sun";
    if (t.includes("overnight") || t.includes("moon") || t.includes("night") || t.includes("weekend")) return "Moon";
    if (t.includes("personal") || t.includes("companion")) return "Users";
    if (t.includes("dementia") || t.includes("alzheimer") || t.includes("memory")) return "Brain";
    if (t.includes("medical") || t.includes("nurse") || t.includes("doctor") || t.includes("health")) return "Stethoscope";
    if (t.includes("check") || t.includes("safety") || t.includes("shield")) return "ShieldCheck";
    if (t.includes("activity") || t.includes("care") || t.includes("exercise")) return "Activity";
    if (t.includes("heart") || t.includes("love") || t.includes("compassion")) return "Heart";
    if (t.includes("clock") || t.includes("time") || t.includes("24/7")) return "Clock";
    if (t.includes("map") || t.includes("local") || t.includes("near")) return "MapPin";

    // Global fallback
    return "Activity";
}
