# Security policy

Thank you for helping keep ORMA and its users safe.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report it privately instead: go to this repository's **Security** tab and choose
**Report a vulnerability**. Only the maintainer can see the report.

Please include:

- what you found and where (page, file or endpoint);
- the steps to reproduce it;
- what an attacker could do with it.

We aim to reply within 7 days and will tell you when it is fixed.

## Scope

- The website at https://www.app-orma.com and its Italian pages
- The Firebase rules and functions in this repository
- The GitHub Actions workflows in this repository

The Firebase web API key in `firebase-init.js` is public by design. Access to data
is controlled by the Firestore and Storage security rules, so reports about the key
alone are out of scope. Reports about a rule that lets someone read or change data
they shouldn't are very welcome.

## Please don't

- access, change or delete other people's data;
- run automated scans that put load on the live site;
- publish details before a fix is out.
