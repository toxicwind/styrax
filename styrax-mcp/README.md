# styrax-mcp

Clean-room **MIT-licensed** MCP stdio control plane for **Styrax** (and compatible `wezterm` CLI mux primitives).

Zero external dependencies; runs directly under Bun.

## Run

```bash
bun run src/index.ts
```

Override the terminal binary path with `STYRAX_BIN=/path/to/styrax`.

## Test

```bash
bun test
```

## Tools

- `styrax_status`: resolved CLI binary and live mux pane listing
- `styrax_list_panes`: list active panes (`cli list --format json`)
- `styrax_spawn`: spawn tab or window with optional cwd/argv
- `styrax_split_pane`: split pane right/left/top/bottom
- `styrax_send_text`: send text input with `--no-paste`
- `styrax_get_text`: read visible or scrollback pane text
- `styrax_kill_pane`: close a pane by ID

## License

MIT - see [LICENSE](LICENSE).
