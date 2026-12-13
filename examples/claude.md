# Claude

## Claude (web and Desktop)

Free plans allow one custom connector. Paid plans allow more.

1. Open **Customize → Connectors**.
2. Select **+ Add**, then **Add custom connector**.
3. Paste `https://neobi-apim-cc.azure-api.net/open` and select **Continue**.
4. Name it `Neobi`, set the sign-in method to **No sign-in**, and select **Add**.
5. In a chat, use **+ → Connectors** to switch Neobi on.

On Team and Enterprise plans an Owner adds it under **Organization settings → Connectors**. Each
member then selects **Connect**.

### With a Neobi key

At step 4 choose **API key** as the sign-in method, paste your key, and under **Send as** choose
**Custom header** with the name `Ocp-Apim-Subscription-Key`.

Claude only accepts approved header names. If it refuses this one, use Claude Code, Cursor or
VS Code for the tools that need a key. Do not put the key in the URL instead.

## Claude Code

```bash
claude mcp add --transport http neobi https://neobi-apim-cc.azure-api.net/open
```

Add `--scope user` to make it available in every project.

### With a Neobi key

If you already added Neobi without a key, remove that entry first. Otherwise Claude Code keeps using
it and your key is ignored. Run this in the same project folder where you added it:

```bash
claude mcp remove neobi
```

Set an environment variable called `NEOBI_KEY` to your key, then put this in `.mcp.json` at the
project root. The file holds only the variable's name, so it is safe to share:

```json
{
  "mcpServers": {
    "neobi": {
      "type": "http",
      "url": "https://neobi-apim-cc.azure-api.net/open",
      "headers": {
        "Ocp-Apim-Subscription-Key": "${NEOBI_KEY}"
      }
    }
  }
}
```

Start Claude Code in that folder from a terminal that has `NEOBI_KEY` set, and approve the `neobi`
server when asked. `claude mcp list` should show it with
no missing-variable warning. "Connected" alone does not prove the key works: a wrong key is treated as
no key, so confirm with the question that needs one, below.

## Verify

Works without a key: *"How many cannabis stores are there in Alberta, and what date is that count
from?"* The assistant should call `get_market_size` and quote the count with its as-of date.

With a key, also try: *"Which Calgary stores carry Spinach?"*
