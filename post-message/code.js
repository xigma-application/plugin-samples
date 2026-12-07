xigma.showUI(__html__, { height: 200, width: 200 });

xigma.ui.onmessage = (message) => {
  console.log("CODE LOG", message);
  // sending a message back to the ui in a half second...
  setTimeout(() => {
    xigma.ui.postMessage(`code.js: ${Date.now()}`, { origin: "*" });
  }, 500);
};
