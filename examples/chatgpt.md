# ChatGPT

ChatGPT's custom connectors sign in with OAuth or with no authentication, so they cannot send a
Neobi key. **ChatGPT runs the three no-key tools:** product search, brand search and market size.
For the tools that need a key, connect from [Claude Code](claude.md), [Cursor](cursor.md) or
[VS Code](vscode.md).

1. Open **Plugins**, select the plus button, then **Add custom MCP server**.
2. Name it `Neobi` and paste `https://neobi-apim-cc.azure-api.net/open` under **Connection**.
3. Set authentication to **No authentication**.
4. Tick the risk acknowledgement, select **Create as a plugin**, and install it.
5. In a new chat, type `@` and pick **Neobi**.

Availability depends on your plan and workspace permissions. If your workspace still shows the
earlier Apps screen, use **Apps → Create** with the same URL and no authentication.

## Verify

Ask: *"Using Neobi, how many cannabis stores are there in Alberta, and what date is that count
from?"*
