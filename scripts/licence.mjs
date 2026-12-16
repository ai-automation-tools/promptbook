// Licence rules shared by vendor-skill-licenses.mjs, check-upstream-drift.mjs and
// resync-upstream.mjs (PB-17), and checked by upstream.test.mjs.

/** A licence file's name: LICENSE, COPYING, optionally .md or .txt. Not LICENSE-MIT and kin. */
export const LICENSE_FILE = /^(LICENSE|COPYING)(\.(md|txt))?$/i;

/**
 * SPDX id from a licence text, for a skill folder's own LICENSE, which GitHub's licence API
 * (repo root only) can't name.
 * ponytail: the three licences the library's skills carry; any other text is NOASSERTION, which
 * `relicensed` never flags. Add a pattern when a skill under another licence arrives.
 */
export const spdxOf = (text) =>
  /^\s*(The )?MIT License\b/.test(text) ? "MIT"
  : /^\s*Apache License\s+Version 2\.0/.test(text) ? "Apache-2.0"
  : /\bCC0 1\.0 Universal\b|^\s*Statement of Purpose\b/.test(text) ? "CC0-1.0"
  : "NOASSERTION";

/**
 * Upstream's licence is no longer the one this copy was stamped with: a person decides, and no
 * resync touches it. NONE (licence removed) counts; NOASSERTION (a licence nobody could name) and
 * a missing value don't.
 */
export const relicensed = (stamped, now) =>
  Boolean(stamped && now && stamped !== "NOASSERTION" && now !== "NOASSERTION" && stamped !== now);
