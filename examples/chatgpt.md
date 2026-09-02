# ChatGPT

ChatGPT supports remote MCP servers through **developer-mode connectors**
(available on paid plans; exact availability varies by plan and workspace policy).

1. **Settings → Apps & Connectors** (or **Connectors**) → enable **Developer mode**
   under Advanced settings.
2. **Create** a new connector:
   - Name: `Neobi`
   - MCP server URL: `https://neobi-apim-cc.azure-api.net/mcp-open-prod`
   - Authentication: **None**
3. Save, then enable the connector in a conversation (Composer → tools / connectors).

Notes:

- ChatGPT only talks to **remote** MCP servers — which is exactly what this is; there
  is nothing to run locally.
- The open tier needs no OAuth, so "no authentication" is the correct setting.
- Connector UI locations shift between ChatGPT releases; the constants are the URL and
  the no-auth setting.

## Verify

Ask: *"Using the Neobi connector, what are the 5 most widely distributed pre-roll
brands in Alberta?"*
