# Contributing

This repository is the public documentation and discovery surface for the Neobi MCP —
the server itself is a hosted service and is not developed here.

## What contributions make sense here

- Corrections where the docs and the deployed endpoint disagree (run
  `node scripts/check.mjs` and include its output)
- Client setup guides for MCP clients not yet covered in `examples/`
- Better example prompts in `prompts/examples.md`
- Clarity fixes

## What can't be accepted here

- Changes to tool behavior, names, schemas, or data — those live in the service, and
  the docs follow production, not the other way around. If a tool behaves in a way the
  docs don't capture, that's a docs issue; if a tool should behave differently, open an
  issue describing the use case instead.
- New server implementations, proxies, or wrappers around the endpoint. The remote
  protocol is the integration surface.

## Ground rule

Production behavior is the source of truth. Any PR that documents a tool should match
what `tools/list` and a live call actually return.
