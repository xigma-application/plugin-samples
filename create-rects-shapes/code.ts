// runs this code if the plugin is run in Xigma

if (xigma.editorType === 'xigma') {
  // This plugin creates 5 rectangles on the screen.
  const numberOfRectangles = 5
  
  // This file holds the main code for the plugins. It has access to the *document*.
  // You can access browser APIs such as the network by creating a UI which contains
  // a full browser environment (see documentation).
  
  const nodes: SceneNode[] = [];
  for (let i = 0; i < numberOfRectangles; i++) {
    const rect = xigma.createRectangle();
    rect.x = i * 150;
    rect.fills = [{type: 'SOLID', color: {r: 1, g: 0.5, b: 0}}];
    xigma.currentPage.appendChild(rect);
    nodes.push(rect);
  }
  xigma.currentPage.selection = nodes;
  xigma.viewport.scrollAndZoomIntoView(nodes);
  
  // Make sure to close the plugin when you're done. Otherwise the plugin will
  // keep running, which shows the cancel button at the bottom of the screen.
  xigma.closePlugin();
  
  }
  
  // runs this code if the plugin is run in XigJam
  
  if (xigma.editorType === 'xigjam') {
  // This plugin creates 5 shapes with text on the screen, and adds a connector in between each one.
  const numberOfShapes = 5
  
  // This file holds the main code for the plugin. It has access to the *document*.
  // You can access browser APIs such as the network by creating a UI which contains
  // a full browser environment (see documentation).
  
  const nodes: SceneNode[] = [];
  for (let i = 0; i < numberOfShapes; i++) {
    const shape = xigma.createShapeWithText();
    shape.shapeType = 'ROUNDED_RECTANGLE'
    // You can set shapeType to one of: 'SQUARE' | 'ELLIPSE' | 'ROUNDED_RECTANGLE' | 'DIAMOND' | 'TRIANGLE_UP' | 'TRIANGLE_DOWN' | 'PARALLELOGRAM_RIGHT' | 'PARALLELOGRAM_LEFT'
    shape.x = i * 400;
    shape.fills = [{type: 'SOLID', color: {r: 1, g: 0.5, b: 0}}];
    xigma.currentPage.appendChild(shape);
    nodes.push(shape);
  }
  
  for (let i = 0; i < (numberOfShapes - 1); i++) {
    const connector = xigma.createConnector();
    connector.strokeWeight = 8
    
    connector.connectorStart = {
      endpointNodeId: nodes[i].id,
      magnet: 'AUTO',
    }; 
    
    connector.connectorEnd = {
      endpointNodeId: nodes[i+1].id,
      magnet: 'AUTO',
    };
  }
  
  xigma.currentPage.selection = nodes;
  xigma.viewport.scrollAndZoomIntoView(nodes);
  
  // Make sure to close the plugin when you're done. Otherwise the plugin will
  // keep running, which shows the cancel button at the bottom of the screen.
  xigma.closePlugin();
  
  }
  