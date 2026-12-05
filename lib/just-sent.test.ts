import { describe, expect, it } from "vitest";
import { markJustSent, takeJustSent } from "@/lib/just-sent";

function memory() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    size: () => m.size
  };
}

describe("just-sent marker", () => {
  it("plays once for the matching reference", () => {
    const s = memory();
    markJustSent("MDZ-2417", s);
    expect(takeJustSent("MDZ-2417", s)).toBe(true);
    expect(takeJustSent("MDZ-2417", s)).toBe(false);
  });

  it("ignores other references and keeps the marker for the right one", () => {
    const s = memory();
    markJustSent("MDZ-2417", s);
    expect(takeJustSent("MDZ-1000", s)).toBe(false);
    expect(s.size()).toBe(1);
  });

  it("swallows storage errors", () => {
    const broken = {
      getItem: () => { throw new Error("denied"); },
      setItem: () => { throw new Error("denied"); },
      removeItem: () => { throw new Error("denied"); }
    };
    expect(() => markJustSent("MDZ-2417", broken)).not.toThrow();
    expect(takeJustSent("MDZ-2417", broken)).toBe(false);
    expect(takeJustSent("MDZ-2417", null)).toBe(false);
  });
});
