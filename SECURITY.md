# Security policy

## Supported versions

Security fixes go into the latest release. Upgrade to it before you report a problem.

## Report a vulnerability

**Do not open a public issue.** Report it privately through [GitHub Security Advisories](https://github.com/nbx-liz/pycatdap/security/advisories/new).

Include the version, a small example that shows the problem, and its effect. You can expect a first answer within a week. The fix and the advisory are published together, and the advisory credits you unless you ask otherwise.

## What to know when you use pycatdap

- **HTML reports contain your data.** They show column names, category labels and counts. Check a report before you publish it.
- **HTML reports of untrusted data.** Column names and values are escaped. A way to run a script through them is a vulnerability; please report it.
- **`fetch_*` functions download data** from public sources. Everything else works offline.
- **Measures and checks are Python code.** Register only functions that you trust.
