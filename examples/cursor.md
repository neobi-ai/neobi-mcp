# Cursor

## One-click

[**Add Neobi MCP to Cursor**](cursor://anysphere.cursor-deeplink/mcp/install?name=neobi&config=eyJ1cmwiOiJodHRwczovL25lb2JpLWFwaW0tY2MuYXp1cmUtYXBpLm5ldC9tY3Atb3Blbi1wcm9kIn0=)

(The link uses Cursor's `cursor://anysphere.cursor-deeplink/mcp/install` scheme with a
base64-encoded config — Cursor will show a confirmation prompt before installing.)

## Manual

Add to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (per project):

```json
{
  "mcpServers": {
    "neobi": {
      "url": "https://neobi-apim-cc.azure-api.net/mcp-open-prod"
    }
  }
}
```

No environment variables, no headers, no credentials.

## Verify

Open the MCP panel in Cursor settings — `neobi` should list nine tools. Then ask the
agent: *"Which Alberta stores carry Spinach?"*
