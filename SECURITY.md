# Security

## Reporting

Report suspected vulnerabilities in the Neobi MCP endpoint, the underlying API, or
anything in this repository to **info@neobi.io** with `SECURITY` in the subject line.
Please do not open public issues for security reports. We will acknowledge within
5 business days.

## Scope notes for researchers

- Every tool is **read-only**. Without a key, only three market lookups answer. Portfolio tools
  answer only for the account a key is linked to. Findings that demonstrate otherwise are exactly
  what we want to hear about.
- Rate limits are 20 requests a minute and 200 a day per IP address without a key, and 60 a minute
  and 2,000 a day with one. Please keep probing within them; the limit is part of the service
  contract, not an obstacle to report.
- Never include a working Neobi key in a report.
- Denial-of-service and volumetric findings are out of scope.

## What this repository contains

Documentation, registry metadata, and a connection-check script only. It contains no
server implementation, no credentials, and no infrastructure configuration.
