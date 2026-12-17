/**
 * Safely serializes a JSON-LD object for embedding inside a
 * `<script type="application/ld+json">` tag via `dangerouslySetInnerHTML`.
 *
 * `JSON.stringify` alone is not safe to drop straight into an HTML
 * `<script>` body: a literal "</script>" sequence inside a string value
 * (e.g. a company name, title, or excerpt that happens to contain it)
 * would prematurely close the script element and let the remaining
 * "JSON" be parsed as HTML/JS — a real injection vector, not merely a
 * theoretical one, if any of that data ever comes from an external or
 * less-trusted source down the line. This escapes the characters that
 * matter for that boundary (`<`, `>`, `&`) as Unicode escapes valid
 * inside a JSON string, plus the U+2028/U+2029 line/paragraph separators
 * (technically legal in a JSON string but not inside a plain JS string
 * literal, which matters if this value is ever inlined as script rather
 * than as JSON). This never changes the parsed JSON value — only its
 * safe textual representation.
 */
export function safeJsonLdString(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
