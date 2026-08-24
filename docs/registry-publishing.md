# Publishing to the official MCP Registry

Maintainer guide for publishing and updating the `io.neobi/mcp` entry in the
[official MCP Registry](https://registry.modelcontextprotocol.io). The metadata lives
in [`server.json`](../server.json) at the repo root.

## Identity

- **Namespace:** `io.neobi` — the reverse-DNS form of `neobi.io`, proven by domain
  verification. Prefer this over `io.github.neobi-ai`: the namespace should belong to
  the company domain, not to a hosting account.
- **Name:** `io.neobi/mcp`
- **Version:** must track the deployed server's reported version (currently
  `0.1.0-preview` from the `initialize` response). Bump it here whenever the deployed
  version changes; the registry treats versions as immutable once published.

## One-time setup: domain verification (DNS)

1. Generate an Ed25519 keypair and derive the TXT record:

   ```bash
   openssl genpkey -algorithm Ed25519 -out neobi-mcp-registry.key.pem
   PUBLIC_KEY="$(openssl pkey -in neobi-mcp-registry.key.pem -pubout -outform DER | tail -c 32 | base64)"
   echo "neobi.io. IN TXT \"v=MCPv1; k=ed25519; p=${PUBLIC_KEY}\""
   ```

2. Add that TXT record to the **apex** of `neobi.io` at the DNS provider and wait for
   propagation.

3. Store `neobi-mcp-registry.key.pem` in the team secret store (e.g. Azure Key Vault).
   **Never commit it.** Whoever holds it can publish under `io.neobi/*`.

   > Alternative: the registry also supports signing directly with an Azure Key Vault
   > key (`mcp-publisher login dns azure-key-vault --domain neobi.io --vault <vault>
   > --key <key>`), which avoids a key file entirely. There is also an HTTP variant
   > that serves the proof from `https://neobi.io/.well-known/mcp-registry-auth`
   > instead of DNS.

## Publishing a version

```bash
# Install the publisher CLI (see github.com/modelcontextprotocol/registry for current install)
brew install mcp-publisher   # or download a release binary

# Authenticate against the io.neobi namespace
PRIVATE_KEY="$(openssl pkey -in neobi-mcp-registry.key.pem -noout -text | grep -A3 'priv:' | tail -n +2 | tr -d ' :\n')"
mcp-publisher login dns --domain neobi.io --private-key "${PRIVATE_KEY}"

# From the repo root (where server.json lives)
mcp-publisher publish
```

## Updating

1. Confirm what production actually serves — the wire is the contract:

   ```bash
   node scripts/check.mjs
   ```

2. If the deployed server version changed, update `version` in `server.json`.
3. Update tool documentation in this repo if the tool list changed.
4. `mcp-publisher publish` again.

## Rules of the road

- `server.json` describes the **remote** server only. Do not add `packages` — there is
  no npm/pip installation; the endpoint is the product.
- Keep `remotes[0].url` identical to the endpoint published on
  [neobi.io/mcp](https://neobi.io/mcp). One canonical URL everywhere.
- Only `_meta` under `io.modelcontextprotocol.registry/publisher-provided` survives
  publishing; other `_meta` keys are dropped silently.
- Schema reference: `https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json`.
  Check the [registry docs](https://github.com/modelcontextprotocol/registry) for newer
  schema dates before publishing — the registry is still in preview and evolves.
