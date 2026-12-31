# Styrax + Ionone Paired-Repo Architecture

Date: 2026-12-30

## Architecture Decision: Paired Repos (NOT Submodule or Subtree)

- **Styrax** (`toxicwind/styrax`, formerly `toxicwind/wezterm`): main GPU-accelerated terminal emulator and multiplexer repository (MIT License, upstream `wezterm/wezterm`). Includes clean-room MIT-licensed `styrax-mcp/` (zero-dependency Bun/TS stdio MCP control plane over Styrax/wezterm CLI mux primitives).
- **Ionone** (`toxicwind/ionone`, formerly `toxicwind/forkless`): paired Bash-compatible Rust shell engine (MIT License, upstream `unixwin/rubash`). Kept as a standalone paired repository (not embedded as a submodule or subtree) so both repos retain independent release cycles and clean upstream merges.
- **wezterm-agent-mcp** (`multiagentcognition/wezterm-agent-mcp`): PolyForm-Strict-1.0.0. Left untouched outside Styrax; replaced by clean-room MIT `styrax-mcp/`.

## Completed Actions (2026-12-30)

1. GitHub repository renames completed:
   - `toxicwind/wezterm` -> `toxicwind/styrax` (`origin` updated; `upstream` `wezterm/wezterm` preserved; visibility currently `PRIVATE`).
   - `toxicwind/forkless` -> `toxicwind/ionone` (`origin` updated; visibility `PUBLIC`).
2. Clean-room MIT `styrax-mcp/` created inside Styrax (`src/index.ts`, `src/cli.ts`, `src/tools.ts`, `test/smoke.test.ts`, `LICENSE`, `README.md`, `package.json`). Zero dependencies, 4/4 `bun test` passing.
3. Ionone private-file scrub completed (local backups stored outside the git repository tree).
4. Ionone Cargo workspace renamed via `git mv`: `forkless` -> `ionone`, `crates/forkless-host` -> `crates/ionone-host`, `crates/forkless-surface` -> `crates/ionone-surface`, `forkless-build-info` -> `ionone-build-info`, with `scripts/check-workspace-deps.py` updated.
5. `origin/altwin` and `origin/boxrender` verified already merged into Styrax `main` (`6804252d2`).

## Compatibility Notes

- Styrax keeps internal Cargo crate names (`wezterm`, `wezterm-gui`, `wezterm-mux-server`) during transition to preserve clean merges from `upstream` (`wezterm/wezterm`).
- `styrax-mcp` resolves `styrax` first, then falls back to `wezterm` (or `STYRAX_BIN`).
- `flux` and `fluxling` remain separate and untouched.
- If you want `toxicwind/styrax` flipped from `PRIVATE` to `PUBLIC`, run that visibility change explicitly after final review.
