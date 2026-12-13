# Cursor

## One click

[**Add Neobi to Cursor**](https://cursor.com/install-mcp?name=neobi&config=eyJ1cmwiOiJodHRwczovL25lb2JpLWFwaW0tY2MuYXp1cmUtYXBpLm5ldC9vcGVuIn0=)

The link opens cursor.com, which hands over to Cursor. Cursor asks you to confirm. This connects without a key.

## Manual

Add to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "neobi": {
      "url": "https://neobi-apim-cc.azure-api.net/open"
    }
  }
}
```

## With a Neobi key

Set `NEOBI_KEY` in your environment before starting Cursor, and add the header. The file holds only
the variable's name, never the key:

```json
{
  "mcpServers": {
    "neobi": {
      "url": "https://neobi-apim-cc.azure-api.net/open",
      "headers": {
        "Ocp-Apim-Subscription-Key": "${env:NEOBI_KEY}"
      }
    }
  }
}
```

## Verify

In Cursor's MCP settings, `neobi` should list 19 tools. That is the same number with or without a
key: locked tools are listed too.

Works without a key: *"How many cannabis stores are there in Alberta, and what date is that count
from?"*

With a key, also try: *"Which Calgary stores carry Spinach?"*
