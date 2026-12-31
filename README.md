# Styrax

**Styrax** is a GPU-accelerated cross-platform terminal emulator and multiplexer forked from [wezterm/wezterm](https://github.com/wezterm/wezterm) (MIT License, Copyright 2018-Present Wez Furlong).

Styrax is paired with **Ionone** (`toxicwind/ionone`, formerly `forkless`), a standalone Bash-compatible Rust shell engine forked from [unixwin/rubash](https://github.com/unixwin/rubash) (MIT License).

## Components

- **Terminal & Multiplexer**: Rust workspace forked from `wezterm/wezterm` (internal crate names `wezterm*` preserved for upstream mergeability). Tracks `upstream/main`; `altwin` and `boxrender` are already merged into `main`.
- **Local Protocol Extensions**: DEC 2031 appearance-change notifications, OSC 777 toast notification tests, Kitty `U=1` unicode placeholders, and Weave entity-level merge driver.
- **MCP Control Plane (`styrax-mcp/`)**: Clean-room MIT-licensed, zero-dependency Bun/TS stdio MCP server wrapping Styrax/wezterm CLI mux primitives.

## Documentation

- Project manifest and fork extensions: [PEN.md](PEN.md)
- Paired-repo architecture and audit log: [docs/ABSORPTION-PLAN.md](docs/ABSORPTION-PLAN.md)
- Clean-room MCP server: [styrax-mcp/README.md](styrax-mcp/README.md)
- License: [LICENSE.md](LICENSE.md)
