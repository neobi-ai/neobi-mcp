# VS Code (GitHub Copilot)

Requires VS Code with MCP support enabled (Copilot agent mode).

## CLI

```bash
code --add-mcp "{\"name\":\"neobi\",\"type\":\"http\",\"url\":\"https://neobi-apim-cc.azure-api.net/mcp-open\"}"
```

## Manual

Workspace: `.vscode/mcp.json` — or add to your user profile's MCP configuration:

```json
{
  "servers": {
    "neobi": {
      "type": "http",
      "url": "https://neobi-apim-cc.azure-api.net/mcp-open"
    }
  }
}
```

No credentials required.

## Verify

In Copilot Chat (agent mode), the tools list should show nine `neobi` tools. Ask:
*"How many cannabis products are on Canadian menus right now?"*
