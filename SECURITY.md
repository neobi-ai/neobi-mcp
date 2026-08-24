# Security

## Reporting

Report suspected vulnerabilities in the Neobi MCP endpoint, the underlying API, or
anything in this repository to **info@neobi.io** with `SECURITY` in the subject line.
Please do not open public issues for security reports. We will acknowledge within
5 business days.

## Scope notes for researchers

- The open endpoint is **read-only by construction** — it serves anonymous market
  observation and holds no customer data path. Findings that demonstrate otherwise are
  exactly what we want to hear about.
- Rate limiting is enforced per client (60 req/min). Please keep probing within it;
  the limit is part of the service contract, not an obstacle to report.
- Denial-of-service and volumetric findings are out of scope.

## What this repository contains

Documentation, registry metadata, and a connection-check script only. It contains no
server implementation, no credentials, and no infrastructure configuration.
