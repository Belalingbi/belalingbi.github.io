# Security Policy & Hardening Architecture

## Supported Versions

| Target | Status |
| :--- | :--- |
| `main` (`https://belalingbi.github.io/`) | Actively maintained & hardened |

## Implemented Security Controls

1. **Strict Content Security Policy (CSP):**
   - Enforced via `<meta http-equiv="Content-Security-Policy">` with `default-src 'none'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`, and `upgrade-insecure-requests`.
2. **XSS Prevention:**
   - Zero `innerHTML`, `outerHTML`, `document.write`, or `eval` usage.
   - All DOM nodes are constructed via `document.createElement` and populated strictly via `textContent`.
   - Zero inline `<script>` blocks or inline event handlers (`onclick`, `onerror`, etc.).
3. **Clickjacking & Tabnabbing Defense:**
   - Client-side frame-busting guard (`window.top !== window.self`).
   - All external `target="_blank"` links enforce `rel="noopener noreferrer"`.
4. **URL & Protocol Validation:**
   - Dynamic links and image sources are validated against `https:` or same-origin before assignment.
5. **Zero Supply-Chain Risk:**
   - Pure static HTML5 / CSS3 / Vanilla ES6+ JavaScript with zero runtime `node_modules` dependencies.
6. **Anti-Harvesting:**
   - Email addresses are assembled dynamically in memory at runtime rather than exposed as raw `mailto:` strings in static HTML.

## Reporting a Vulnerability

If you discover a security issue, please report it via:
- `belalingbi@gmail.com`
- `cyberanonymat@gmail.com`
- `belalingbi@europe.com`
