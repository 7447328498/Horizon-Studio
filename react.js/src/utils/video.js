/**
 * Parse a video URL into an embeddable YouTube/Vimeo descriptor or a direct media src.
 */
export function parseVideoUrl(raw) {
  const url = (raw || "").trim();
  if (!url) return { kind: "none" };
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }

    if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      let id = parsed.searchParams.get("v");
      if (!id) {
        const parts = parsed.pathname.split("/").filter(Boolean);
        const embedIdx = parts.indexOf("embed");
        if (embedIdx >= 0 && parts[embedIdx + 1]) {
          id = parts[embedIdx + 1];
        } else if ((parts[0] === "shorts" || parts[0] === "live") && parts[1]) {
          id = parts[1];
        }
      }
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }

    if (host.includes("vimeo.com") && !host.startsWith("player.")) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1];
      if (last && /^\d+$/.test(last)) {
        return { kind: "vimeo", embedUrl: `https://player.vimeo.com/video/${last}` };
      }
    }
  } catch {
    /* fall through to direct src */
  }
  return { kind: "src", src: url };
}
