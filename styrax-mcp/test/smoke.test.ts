import { describe, expect, test } from "bun:test";
import { handleRequest } from "../src/index.ts";
import { resolveTerminalBin } from "../src/cli.ts";
import { TOOLS } from "../src/tools.ts";

describe("styrax-mcp", () => {
  test("initializes with MIT serverInfo and tools capability", async () => {
    const res = await handleRequest({ jsonrpc: "2.0", id: 1, method: "initialize" });
    expect(res?.result).toMatchObject({
      serverInfo: { name: "styrax-mcp", version: "0.1.0" },
      capabilities: { tools: {} },
    });
  });

  test("lists all mux primitive tools", async () => {
    const res = await handleRequest({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    const list = (res?.result as { tools: typeof TOOLS }).tools;
    expect(list.length).toBe(TOOLS.length);
    expect(list.map((t) => t.name)).toContain("styrax_list_panes");
    expect(list.map((t) => t.name)).toContain("styrax_send_text");
  });

  test("returns -32601 on unknown method", async () => {
    const res = await handleRequest({ jsonrpc: "2.0", id: 3, method: "nope/unknown" });
    expect((res?.error as { code: number }).code).toBe(-32601);
  });

  test("respects binary override", () => {
    expect(resolveTerminalBin("/usr/bin/custom-styrax")).toBe("/usr/bin/custom-styrax");
  });
});
