# Language and search review

## What changes a page

- `src/config/languages.json` controls menu, stored preferences, eligible search prefixes and archived URLs separately. English uses the root URL. Both Chinese prefixes map to the existing script codes.
- `src/config/indexing.json` assigns each tool and URL language a status. A new or missing pair defaults to C. Keep the English page available as the default for a cluster. Ensure a translated page works in its own language before promoting it.
- `src/content/markets` holds the ten priority guides per market. Each contains the title, description, H1, scenario, three steps, result check and a visible FAQ. The server passes the relevant guide to the client. Keep control labels in the UI dictionaries.
- `lib/server-i18n.ts` supplies the search set to the page metadata and schema. The menu remains usable for non-indexable tools.

| Status | Meaning | Search treatment |
| --- | --- | --- |
| S | Priority tool with a market-specific guide | Eligible, self-canonical, reciprocal language links |
| A | Standard page retained for search | Eligible, same technical treatment as S |
| B | Existing page flagged for editorial review | Remains eligible pending review |
| C | Unapproved pair or archived language | Direct URL works with noindex, follow and its own canonical. No alternates or sitemap entry |

## Release checks

The local report covers every content page in the prerender manifest, excluding the error page and RSS feed. Use `grade` and `pageTotals` for the full inventory. Existing `tier` and `totals` refer only to tools. The `gradeSource` distinguishes explicit tool policy from editorial labels for other pages. On non-tool pages the report assigns C to noindex, B to eligible pages with review findings and A to the remaining eligible pages. These labels have no effect on routing, indexing directives or sitemap membership.

Run `npm run build`, then `node --experimental-strip-types scripts/test-locale-policy.mjs` on Node 22. Run the other test scripts with the same flag. To recheck a finished export, use `node scripts/audit-locales.mjs`.

The build audits rendered HTML before writing either public XML file. It checks the main sitemap and Google subset, tool statuses, robots, canonicals, return links, document languages, headings and unresolved variables. Priority guides have additional content and structured-data checks. The local report in `.next/localization-audit.json` lists the affected paths and sample matches. Do not publish the report.

An exact shared segment of five or more Latin words in main content is a review signal. The check can flag code, names and technical terms. It may miss short strings and states that only appear after selecting a file. Inspect the task in a browser, including an export, before editorial sign-off. An English match blocks the priority tools and video-to-GIF. Other matches stay on the review list.

Before removing an existing search entry, compare page-level clicks, impressions, visits and completed exports. Check its incoming links and replacement options. For a deliberate removal, record the exact path under `approvedRemovals` in the policy, keyed by each affected XML filename. Rebuild, inspect the sitemap diff, remove the temporary exception after updating the baseline, and rebuild again. Keep robots.txt open for pages using noindex. Change last-modified dates only for edited content. Revert the policy, content and XML together for rollback.
