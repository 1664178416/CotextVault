import { describe, expect, it } from "vitest";
import { detectProviderFromUrl } from "@contextvault/shared";

describe("provider URL detection", () => {
  it("recognizes supported providers on HTTP(S) pages", () => {
    expect(detectProviderFromUrl("https://chatgpt.com/c/example")).toBe("chatgpt");
    expect(detectProviderFromUrl("http://gemini.google.com/app/example")).toBe("gemini");
  });

  it("does not treat non-web protocols as supported provider pages", () => {
    expect(detectProviderFromUrl("chrome://chatgpt.com/c/example")).toBe("unknown");
    expect(detectProviderFromUrl("javascript://gemini.google.com/app/example")).toBe("unknown");
  });
});
