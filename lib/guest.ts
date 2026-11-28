// Guest prefixes and personalised links, shared by the invitation routes and /admin

// "key" is what travels in the link (?p=mr)
export const PREFIXES = [
  { key: "mr", label: "Mr." },
  { key: "mrs", label: "Mrs." },
  { key: "miss", label: "Miss" },
  { key: "couple", label: "Mr. & Mrs." },
  { key: "family", label: "Family" },
  { key: "dear", label: "Dear" },
] as const;

export type PrefixKey = (typeof PREFIXES)[number]["key"];

/** Trim, collapse spaces, and drop a typed "Dear" so the greeting never doubles it. */
export const cleanName = (name: string) => name.replace(/\s+/g, " ").trim().replace(/^(dear\b[\s,]*)+/i, "");

/** The name as shown to the guest. "Dear" is a greeting style, so it adds nothing here. */
export function displayName(name: string, prefix?: string): string {
  if (!name) return "";
  if (prefix === "family") return `${name} and Family`;
  if (!prefix || prefix === "dear") return name;
  const match = PREFIXES.find((p) => p.key === prefix);
  return match ? `${match.label} ${name}` : name;
}

/** {baseURL}/{guestName}, plus ?p= when the name needs a prefix. */
export function guestLink(baseUrl: string, name: string, prefix: PrefixKey): string {
  // These can't be used as a path ("/admin" is taken), so they go in the query instead
  if (["admin", ".", ".."].includes(name)) {
    return `${baseUrl}/?to=${encodeURIComponent(displayName(name, prefix))}`;
  }
  return `${baseUrl}/${encodeURIComponent(name)}${prefix === "dear" ? "" : `?p=${prefix}`}`;
}
