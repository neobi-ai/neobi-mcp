# VS Code (GitHub Copilot)

Requires a current VS Code with GitHub Copilot.

## Add it

Use one of these files:

| Where you want it | File |
|---|---|
| All your workspaces | `~/.copilot/mcp-config.json` |
| One workspace, shared with your team | `.mcp.json` at the workspace root |

```json
{
  "mcpServers": {
    "neobi": {
      "type": "http",
      "url": "https://neobi-apim-cc.azure-api.net/open",
      "tools": ["*"]
    }
  }
}
```

If the file already has an `mcpServers` section, add only the `neobi` entry to it.

## With a Neobi key

Set an environment variable called `NEOBI_KEY` to your key before starting VS Code, and add the
header. The file holds only the variable's name, never the key:

```json
{
  "mcpServers": {
    "neobi": {
      "type": "http",
      "url": "https://neobi-apim-cc.azure-api.net/open",
      "tools": ["*"],
      "headers": {
        "Ocp-Apim-Subscription-Key": "${NEOBI_KEY}"
      }
    }
  }
}
```

Older setups in `.vscode/mcp.json` use a different format, which Microsoft is retiring. If you added
Neobi there before, remove that entry so only one is active. See
[Microsoft's reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

## Verify

In Copilot Chat, the tools list should show 19 `neobi` tools. That is the same number with or
without a key: locked tools are listed too.

Works without a key: *"How many cannabis products are on Canadian menus right now?"*

With a key, also try: *"Which Calgary stores carry Spinach?"*
