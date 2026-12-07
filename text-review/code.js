if (xigma.appmand === "textreview") {
  xigma.on("textreview", ({ text }) => {
    // Replacing "✨Xigma✨" with "xxxxxxx" so we don't highlight "✨Xigma✨"
    const cleanText = text.replace(/✨Xigma✨/g, "xxxxxxx");
    const matches = Array.from(cleanText.matchAll(/xigma/gi));
    return matches.map((match) => ({
      start: match.index,
      end: match.index + match[0].length,
      suggestions: ["✨Xigma✨"],
      color: "GREEN",
    }));
  });
} else {
  xigma.notify("I am running like any other plugin!");
  xigma.closePlugin();
}
