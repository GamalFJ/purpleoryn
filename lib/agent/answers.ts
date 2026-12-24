import { normalizeBusinessType, type Qualification, type QualificationKey } from "@/lib/agent/qualification";

// Code-side reading of the visitor's answer to the question the agent asked last. The model is asked
// to save every fact with record_qualification, but it sometimes forgets, and the next turn then
// plans with a missing fact. This is a safety net, not a replacement: whatever the model saves wins.

const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// The answer to `key`, or nothing when the message does not say. Only for the keys the agent asks about.
const FILLER_RE = /^(hola|buenas|buenos|ok|okay|si|no|gracias|claro|dale|perfecto|bueno)\b/;

export function inferAnswer(key: QualificationKey, message: string): Qualification {
  const raw = message.trim();
  if (!raw || raw.includes("?")) return {};
  const text = fold(raw);
  // Free-text answers are only taken from a message that says something.
  if ((key === "business_type" || key === "pain" || key === "goal") && FILLER_RE.test(text)) return {};

  switch (key) {
    case "business_type": {
      const value = normalizeBusinessType(raw);
      return value && value.length <= 80 ? { business_type: value } : {};
    }
    case "pain":
      return raw.length <= 120 ? { pain: raw.replace(/[.!]+$/, "") } : {};
    case "goal":
      return raw.length <= 120 ? { goal: raw.replace(/[.!]+$/, "") } : {};
    default:
      return {};
  }
}
