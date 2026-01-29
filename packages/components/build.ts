await Bun.build({
  entrypoints: ["./src/index.tsx"],
  outdir: "./esm",
  format: "esm",
  // bytecode: true,
});