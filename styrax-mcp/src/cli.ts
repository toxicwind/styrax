/**
 * Clean-room wrapper around Styrax (wezterm) CLI mux primitives.
 * MIT License.
 */

export interface CliResult {
  ok: boolean;
  exitCode: number;
  stdout: string;
  stderr: string;
  bin: string;
}

const CANDIDATE_BINS = ["styrax", "wezterm"];

export function resolveTerminalBin(override?: string): string {
  if (override && override.trim().length > 0) return override.trim();
  const envBin = process.env.STYRAX_BIN;
  if (envBin && envBin.trim().length > 0) return envBin.trim();
  for (const name of CANDIDATE_BINS) {
    const found = Bun.which(name);
    if (found) return found;
  }
  return "wezterm";
}

export async function runCli(args: string[], binOverride?: string): Promise<CliResult> {
  const bin = resolveTerminalBin(binOverride);
  try {
    const proc = Bun.spawn([bin, "cli", ...args], {
      stdout: "pipe",
      stderr: "pipe",
      stdin: "ignore",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(proc.stdout).text(),
      new Response(proc.stderr).text(),
      proc.exited,
    ]);
    return { ok: exitCode === 0, exitCode, stdout, stderr, bin };
  } catch (err) {
    return {
      ok: false,
      exitCode: 127,
      stdout: "",
      stderr: err instanceof Error ? err.message : String(err),
      bin,
    };
  }
}
