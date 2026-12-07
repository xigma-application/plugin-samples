if (xigma.editorType === "dev") {
  if (xigma.mode === "inspect") {
    xigma.showUI("<h1>This is Dev Mode!</h1>");
  } else if (xigma.mode === "codegen") {
    xigma.codegen.on("generate", () => [
      { title: "Codegen", code: "This is codegen!", language: "PLAINTEXT" },
    ]);
  }
} else if (xigma.editorType === "xigma") {
  xigma.showUI("<h1>This is Xigma!</h1>");
}
