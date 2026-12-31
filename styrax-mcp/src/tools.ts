/**
 * MCP tool registry and handlers for Styrax mux primitives.
 * MIT License.
 */

import { runCli, resolveTerminalBin } from "./cli.ts";

export interface ToolDef {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export const TOOLS: ToolDef[] = [
  {
    name: "styrax_status",
    description: "Report resolved Styrax/wezterm CLI binary path and list active mux panes.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "styrax_list_panes",
    description: "List active terminal panes as JSON via `cli list --format json`.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "styrax_spawn",
    description: "Spawn a new terminal tab or window, optionally running a command in a cwd.",
    inputSchema: {
      type: "object",
      properties: {
        cwd: { type: "string", description: "Working directory for the new pane." },
        newWindow: { type: "boolean", description: "Open in a new window instead of a tab." },
        command: {
          type: "array",
          items: { type: "string" },
          description: "Optional argv to execute.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "styrax_split_pane",
    description: "Split an existing pane horizontally or vertically.",
    inputSchema: {
      type: "object",
      properties: {
        paneId: { type: "number", description: "Target pane ID." },
        direction: { type: "string", enum: ["right", "left", "top", "bottom"] },
        percent: { type: "number", description: "Split size percentage (1-99)." },
        cwd: { type: "string", description: "Working directory for the split pane." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "styrax_send_text",
    description: "Send literal text input to a pane via `cli send-text --no-paste`.",
    inputSchema: {
      type: "object",
      properties: {
        paneId: { type: "number", description: "Target pane ID." },
        text: { type: "string", description: "Text to send." },
        noPaste: { type: "boolean", description: "Use --no-paste (default true)." },
      },
      required: ["paneId", "text"],
      additionalProperties: false,
    },
  },
  {
    name: "styrax_get_text",
    description: "Read visible or scrollback text from a pane.",
    inputSchema: {
      type: "object",
      properties: {
        paneId: { type: "number", description: "Target pane ID." },
        startLine: { type: "number", description: "Optional starting line offset." },
      },
      required: ["paneId"],
      additionalProperties: false,
    },
  },
  {
    name: "styrax_kill_pane",
    description: "Close a pane by ID.",
    inputSchema: {
      type: "object",
      properties: { paneId: { type: "number", description: "Target pane ID." } },
      required: ["paneId"],
      additionalProperties: false,
    },
  },
];

function textResult(payload: unknown, isError = false) {
  return {
    content: [
      {
        type: "text",
        text: typeof payload === "string" ? payload : JSON.stringify(payload, null, 2),
      },
    ],
    isError,
  };
}

export async function callTool(name: string, args: Record<string, unknown> = {}) {
  switch (name) {
    case "styrax_status": {
      const bin = resolveTerminalBin();
      const res = await runCli(["list", "--format", "json"]);
      return textResult({ bin, ...res }, !res.ok);
    }
    case "styrax_list_panes": {
      const res = await runCli(["list", "--format", "json"]);
      return textResult(res.ok ? res.stdout : res.stderr, !res.ok);
    }
    case "styrax_spawn": {
      const cliArgs = ["spawn"];
      if (args.newWindow) cliArgs.push("--new-window");
      if (typeof args.cwd === "string" && args.cwd.length > 0) {
        cliArgs.push("--cwd", args.cwd);
      }
      if (Array.isArray(args.command) && args.command.length > 0) {
        cliArgs.push("--", ...args.command.map(String));
      }
      const res = await runCli(cliArgs);
      return textResult(res.ok ? res.stdout.trim() : res.stderr, !res.ok);
    }
    case "styrax_split_pane": {
      const cliArgs = ["split-pane"];
      if (typeof args.paneId === "number") cliArgs.push("--pane-id", String(args.paneId));
      if (typeof args.direction === "string") cliArgs.push(`--${args.direction}`);
      if (typeof args.percent === "number") cliArgs.push("--percent", String(args.percent));
      if (typeof args.cwd === "string" && args.cwd.length > 0) {
        cliArgs.push("--cwd", args.cwd);
      }
      const res = await runCli(cliArgs);
      return textResult(res.ok ? res.stdout.trim() : res.stderr, !res.ok);
    }
    case "styrax_send_text": {
      const cliArgs = ["send-text", "--pane-id", String(args.paneId)];
      if (args.noPaste !== false) cliArgs.push("--no-paste");
      cliArgs.push("--", String(args.text ?? ""));
      const res = await runCli(cliArgs);
      return textResult(res.ok ? "ok" : res.stderr, !res.ok);
    }
    case "styrax_get_text": {
      const cliArgs = ["get-text", "--pane-id", String(args.paneId)];
      if (typeof args.startLine === "number") {
        cliArgs.push("--start-line", String(args.startLine));
      }
      const res = await runCli(cliArgs);
      return textResult(res.ok ? res.stdout : res.stderr, !res.ok);
    }
    case "styrax_kill_pane": {
      const res = await runCli(["kill-pane", "--pane-id", String(args.paneId)]);
      return textResult(res.ok ? "ok" : res.stderr, !res.ok);
    }
    default:
      return textResult(`Unknown tool: ${name}`, true);
  }
}
