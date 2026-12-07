xigma.showUI(__html__, { themeColors: true, height: 300 });

xigma.ui.onmessage = (msg) => {
  if (msg.type === "create-rectangles") {
    const nodes = [];

    for (let i = 0; i < msg.count; i++) {
      const rect = xigma.createRectangle();
      rect.x = i * 150;
      rect.fills = [{ type: "SOLID", color: { r: 1, g: 0.5, b: 0 } }];
      xigma.currentPage.appendChild(rect);
      nodes.push(rect);
    }

    xigma.currentPage.selection = nodes;
    xigma.viewport.scrollAndZoomIntoView(nodes);
  }

  xigma.closePlugin();
};
