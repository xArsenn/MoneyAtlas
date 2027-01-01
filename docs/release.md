# Publishing MoneyAtlas

Node 24.22.3, npm ci, npx playwright install chromium, npm run build, npm test.
The root is the GitHub Pages source. Commit content, compiled src/reading/{essays,insights,catalog}.js, zh/, en/ and sitemap.xml together. Preserve old hash routes. The site-dist folder includes a Pagefind index and MoneyAtlas.html for offline use. The historic dist/MoneyAtlas-26.html path is retained for test compatibility.

## Editorial checks

- Keep zh and en in that order. Use one stable slug per case. Review amounts, journal balance, counterexamples, risk owner, reference URL and applicability.
- Record each actual consultation date in references.json. Do not auto-refresh dates. Separate publication, effective and retirement dates when citing a dated rule. Mark unresolved material for review.
- Treat products, quotes, limits and eligibility as provider-dependent. Check local law, tax, controls and accounting with specialists before relying on a case.
- To retire an article, review old URLs and the generated files explicitly. Never reuse a slug for a different topic.
- Review the source register and stale references when operators announce changes. Do not submit real credentials or transaction data.

## Distribution

Run OFFLINE=1 node scripts/test.cjs guide.cjs practice.cjs depth.cjs discover.cjs smoke.cjs on a POSIX host. For PowerShell set $env:OFFLINE='1' first. Compare both languages on desktop and phone widths, then inspect the Pages run for the published commit.
