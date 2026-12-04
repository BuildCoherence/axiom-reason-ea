// Shared source-of-truth for the legal-page links every workbench status bar
// (file, graph, theorem, profile) renders. Each surface needs a copyright
// notice + reachable Privacy / Terms links per the standard "no per-page
// notice required by Berne, but reachable links prevent the innocent-
// infringer defense" convention — and they MUST point at the same URLs.
//
// LEGAL_LINKS is the key-addressable form for named lookups; LEGAL_LINKS_LIST
// is an ordered array for `.map()`-shape consumers (the status bars). The
// entries are absolute coherencelabs.net URLs because the legal pages live
// there and aren't duplicated on axiomreason.com.

export interface LegalLink {
  label: string;
  href: string;
}

// Key-addressable: a caller asks for `LEGAL_LINKS.terms` /
// `LEGAL_LINKS.privacy` by name — no `.find(..., ...)!` non-null
// assertion needed; a label rename can no longer silently turn the
// reference into `undefined`.
export const LEGAL_LINKS = {
  terms: {
    label: "Terms of Service",
    href: "https://coherencelabs.net/terms-of-service",
  },
  privacy: {
    label: "Privacy Policy",
    href: "https://coherencelabs.net/privacy-policy",
  },
} as const satisfies Record<string, LegalLink>;

// Ordered list for `.map()`-shape callers (the workbench status bars):
// Privacy then Terms.
export const LEGAL_LINKS_LIST: readonly LegalLink[] = [
  LEGAL_LINKS.privacy,
  LEGAL_LINKS.terms,
];
