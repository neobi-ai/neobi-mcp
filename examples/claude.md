# Claude

## Claude (web and Desktop)

Custom connectors require a paid Claude plan.

1. **Settings → Connectors → Add custom connector**
2. URL: `https://neobi-apim-cc.azure-api.net/mcp-open`
3. Save. No credentials — the open tier takes none.

On a free plan, bridge the remote server through a local process in
`claude_desktop_config.json` (Claude Desktop):

```json
{
  "mcpServers": {
    "neobi": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://neobi-apim-cc.azure-api.net/mcp-open"]
    }
  }
}
```

## Claude Code

```bash
claude mcp add --transport http neobi https://neobi-apim-cc.azure-api.net/mcp-open
```

Or in `.mcp.json` at the project root:

```json
{
  "mcpServers": {
    "neobi": {
      "type": "http",
      "url": "https://neobi-apim-cc.azure-api.net/mcp-open"
    }
  }
}
```

## Verify

Ask: *"How many cannabis stores are there in Alberta?"* — the agent should call
`get_market_size` and quote the count with its `asOf` date.
