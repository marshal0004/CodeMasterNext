import path from "node:path";

export function codemasternextPathOverride() {
  return (
    process.env.CODEX_EXECUTABLE ??
    path.join(process.cwd(), "..", "..", "codemasternext-rs", "target", "debug", "codemasternext")
  );
}
