export async function shareQuizContent(payload: {
  title: string;
  text: string;
  url: string;
}): Promise<"shared" | "copied" | "cancelled"> {
  try {
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share(payload);
      return "shared";
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(`${payload.text}\n${payload.url}`);
      return "copied";
    }
  } catch {
    return "cancelled";
  }
  return "cancelled";
}

export function buildQuizShareUrl(params?: Record<string, string | number | undefined>): string {
  const base =
    typeof window !== "undefined"
      ? `${window.location.origin}/law-quiz`
      : "https://hybridlp.com/law-quiz";
  if (!params) return base;
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "" && v !== "all") {
      search.set(k, String(v));
    }
  }
  const qs = search.toString();
  return qs ? `${base}?${qs}` : base;
}
