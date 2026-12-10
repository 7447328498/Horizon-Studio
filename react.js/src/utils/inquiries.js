/**
 * Shared helpers for formatting, sorting, and filtering inquiries across Admin views.
 */

export function getInquiryTimestamp(inquiry) {
  const raw = inquiry?.createdAt || inquiry?.date;
  if (raw) {
    const ms = Date.parse(raw);
    if (!Number.isNaN(ms)) return ms;
  }
  return typeof inquiry?.id === "number" ? inquiry.id : 0;
}

export function sortInquiriesNewestFirst(inquiries = []) {
  return [...inquiries].sort((a, b) => getInquiryTimestamp(b) - getInquiryTimestamp(a));
}

export function formatInquiryDate(inquiry) {
  const raw = inquiry?.createdAt || inquiry?.date;
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return String(raw);

  return parsed.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatWhatsAppUrl(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
}

/**
 * Extracts structured `[Type: ...]` and `[Budget: ...]` tags added by the public
 * contact form and returns clean display fields `{ projectType, budget, body }`.
 */
export function parseInquiryMessage(rawMessage) {
  let remaining = String(rawMessage || "").trim();
  let projectType = "";
  let budget = "";

  const typeMatch = remaining.match(/\[Type:\s*([^\]]+)\]/i);
  if (typeMatch) {
    projectType = typeMatch[1].trim();
    remaining = remaining.replace(typeMatch[0], "");
  }

  const budgetMatch = remaining.match(/\[Budget:\s*([^\]]+)\]/i);
  if (budgetMatch) {
    budget = budgetMatch[1].trim();
    remaining = remaining.replace(budgetMatch[0], "");
  }

  const body = remaining.replace(/[ \t]{2,}/g, " ").trim();
  return { projectType, budget, body };
}

