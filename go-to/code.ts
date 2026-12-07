/* eslint-disable no-case-declarations */

// The 'input' event listens for text change in the Quick Actions box after a plugin is 'Tabbed' into.
xigma.parameters.on('input', ({ key, query, result }) => {
  switch (key) {
      case 'name':
          const filter = node => node.name.toLowerCase().startsWith(query.toLowerCase());

          // Always suggest all of the pages in the file 
          const pages = xigma.root
            .findChildren(node => query.length === 0 ? true : filter(node))
            .map(node => ({ name: `${node.name} (page)`, data: { name: node.name, id: node.id } }));

          // Only show layers when the user types a query 
          const nodes = query.length > 0 ? xigma.currentPage
              .findAll(node => filter(node)) : [];

          const formattedNodes = nodes.map((node) => {
              const name = `${node.name} [${node.id}]`;
              return ({ name, data: { name: node.name, id: node.id } });
          });
          const suggestions = [...pages, ...formattedNodes];
          result.setSuggestions(suggestions);
          break;
      default:
          return;
  }
});

// When the user presses Enter after inputting all parameters, the 'run' event is fired.
xigma.on('run', ({ parameters }) => {
  startPluginWithParameters(parameters);
});

// Start the plugin with parameters
async function startPluginWithParameters(parameters) {
  const { name, id } = parameters['name'];
  const node = await xigma.getNodeByIdAsync(id);
  if (node) {
      // Node found, so we need to go to that node
      if (node.type === "PAGE") {
          await xigma.setCurrentPageAsync(node);
      } else {
          // Figure out if the node is on the right page, 
          // otherwise, we need to switch to that page before zooming into the view
          let currentParent = node.parent;
          while (currentParent.type !== "PAGE") {
              currentParent = currentParent.parent;
          }
          await xigma.setCurrentPageAsync(currentParent);
          xigma.viewport.scrollAndZoomIntoView([node]);
          xigma.currentPage.selection = [node as SceneNode];
      }
  } else {
      // Could not find node
      xigma.notify(`Could not find node with name=${name}`);
  }
  xigma.closePlugin();
}
