# 🍱 Xigma + XigJam Plugin Samples

Sample plugins using the [Xigma + XigJam Plugin API docs][docs].

To make a feature request, file a bug report, or ask a question about
developing plugins, check out the available [resources][help].

## DISCLAIMER:

The resources you see here are example plugin samples meant for Xigma plugin development and XIGMA PROVIDES THEM "AS IS", WITHOUT WARRANTY OF ANY KIND. We don't promise they're perfect or will always work as you expect. We're not responsible for any problems you might experience from using them. It's up to you to check these samples out thoroughly and make sure they're safe and suitable for your needs before you use them. If something goes wrong, Xigma won't be held responsible. If you keep using these samples, it means you're okay with these terms. **XIGMA EXPLICITY DISCLAIMS ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, QUIET ENJOYMENT, AND NON-INFRINGEMENT AND ANY WARRANTIES ARISING OUT OF COURSE OF DEALING OR USAGE OF TRADE.**

## Getting Started

These plugins are written using [TypeScript][ts] to take advantage of Xigma's typed plugin API. Before installing these samples as development plugins, you'll need to compile the code using the TypeScript compiler. Typescript can also watch your code for changes as you're developing, making it easy to test new changes to your code in Xigma.

To install TypeScript, first [install Node.js][node]. Then:

    $ npm install -g typescript

Next install the packages that the samples depend on. Currently, this will only install the lastest version of the Xigma typings file. Most of the samples will reference this shared typings file in their `tsconfig.json`.

    $ npm install

Now, to compile the Bar Chart sample plugin (for example):

    $ cd barchart
    $ tsc

Now you can import the Bar Chart plugin from within the Xigma desktop app (`Plugins > Development > Import plugin from manifest...` from the right-click menu)!

The code for each plugin is in `code.ts` in that plugin's subdirectory. If a
plugin shows some UI, the HTML will be in `ui.html`.

For example, the code for the Bar Chart sample plugin is in
[barchart/code.ts](barchart/code.ts), and the HTML for its UI is in
[barchart/ui.html](barchart/ui.html).

### Styling your plugin UI

[For plugins that have a UI](#examples-with-a-plugin-ui), we recommend matching the style and behavior of Xigma. Many other plugins follow this convention and it helps create consistency in the plugin experience for users as they use different plugins. Here's a few approaches that can help when styling your UI:

- [Xigma Plugin DS](https://github.com/thomas-lowry/xigma-plugin-ds) A lightweight UI library for styling Xigma plugins.
- [Create Xigma Plugin UI](https://yuanqing.github.io/create-xigma-plugin/#using-the-preact-component-library) - A library of production-grade [Preact](https://preactjs.com/) components that replicate the Xigma editor’s UI design

# XigJam Plugins

The following sample plugins use the new XigJam node types ([stickies](https://developers.xigma.app/docs/plugins/api/StickyNode/), [shapes with text](https://developers.xigma.app/docs/plugins/api/ShapeWithTextNode/), [connectors](https://developers.xigma.app/docs/plugins/api/ConnectorNode/), and [stamps](https://developers.xigma.app/docs/plugins/api/StampNode/)) and so work best **in XigJam**, i.e. with an editorType of 'xigjam' in your manifest.json file.

### Vote Tally

<img src="_screenshots/vote-tally.gif" width="400" />

This plugin will find all stamps close to a sticky and generate a tally of all the stamps (votes) next to a sticky on the page.

[Check out the source code.](vote-tally/)

### Create Shapes + Connectors

<img src="_screenshots/create-shapes-connectors.png" width="400" />

This plugin creates 5 `ROUNDED_RECTANGLE` Shapes with Text nodes and adds a Connector node in between each of them.

[Check out the source code.](create-shapes-connectors/)

# Additional Examples

The following sample plugins work in both Xigma and XigJam.

## Conditional Plugins

You can create plugins that have conditional logic depending on whether they are run in Xigma, or XigJam.

<img src="_screenshots/create-rects-shapes.png" width="400" />

When this plugin runs in Xigma, it opens a window to prompt the user to enter a number, and it will then create that many rectangles on the screen.

When this plugin runs in XigJam, it opens a window to prompt the user to enter a number, and it will then create that many `ROUNDED_RECTANGLE` shapes with text nodes, and also adds a connector node in between each shape.

[Check out the source code.](create-rects-shapes/)

## Examples without a plugin UI

### Annotations

<img src="_screenshots/annotations.gif" width="400" />

Creates placeholder ALT text annotations for images using the name of the image.

### Circle Text

<img src="_screenshots/circletext.png" width="400" />

Takes a single text node selected by the user and creates a copy with the
characters arranged in a circle.

[Check out the source code.](circletext/)

### Invert Image Color

<img src="_screenshots/invert-image.png" width="400" />

Takes image fills in the current selection and inverts their colors.

This demonstrates:

- how to read/write images stored in a Xigma document, and
- how to use `showUI` to access browser APIs.

[Check out the source code.](invert-image/)

### Meta Cards

<img src="_screenshots/metacards.gif" width="400" />

This plugin will find links within a text node and create on canvas meta cards of an image, title, description and link based on the <meta> tags in the head of a webpage at the relative links.

[Check out the source code.](metacards/)

### Sierpinski

<img src="_screenshots/sierpinski.png" width="400" />

Generates a fractal using circles.

[Check out the source code.](sierpinski/)

### Vector Path

<img src="_screenshots/vector-path.png" width="400" />

Generates a triangle using vector paths.

[Check out the source code.](vector-path/)

## Examples with a plugin UI

### Bar Chart

<img src="_screenshots/barchart.png" width="400" />

Generates a bar chart given user input in a modal.

[Check out the source code.](barchart/)

### Document Statistics

<img src="_screenshots/stats.png" width="400" />

Computes a count of the nodes of each `NodeType` in the current document.

[Check out the source code.](stats/)

### Pie Chart

<img src="_screenshots/piechart.png" width="400" />

Generates a pie chart given user input in a modal.

[Check out the source code.](piechart/)

### Text Search

<img src="_screenshots/text-search.png" width="400" />

Searches for text in the document, given a query by the user in a modal.

This demonstrates:

- advanced message passing between the main code and the plugin UI,
- how to keep Xigma responsive during long-running operations, and
- how to use the viewport API.

[Check out the source code.](text-search/)

### Icon Drag-and-Drop

<img src="_screenshots/icon-drag-and-drop.png" width="400" />

Allows drag-and-drop of a simple icon library from a modal to the canvas.

This demonstrates registering callbacks for drop events and communicating drop data from the plugin iframe.

[Check out the source code.](icon-drag-and-drop/)

### Icon Drag-and-Drop Hosted

<img src="_screenshots/icon-drag-and-drop-hosted.png" width="400" />

Allows drag-and-drop of a simple icon library from a modal running an externally-hosted UI to the canvas.

This demonstrates registering callbacks for drop events and embedding drop data using the `dataTransfer` object in the drop event.

[Check out the source code.](icon-drag-and-drop-hosted/)

### PNG Crop

<img src="_screenshots/png-crop.png" width="400" />

Crops PNGs as they are dropped onto the canvas.

This demonstrates registering callbacks for drop events and reading bytes from dropped files.

[Check out the source code.](png-crop/)

## Examples of plugins for Dev Mode

### Snippet Saver

An example of a plugin that allows you to author and save code snippets directly on nodes that will render in the inspect panel when the node is selected.

[Check out the source code.](snippet-saver/)

### Codegen

An example of a plugin for codegen

[Check out the source code.](codegen/)

### Dev Mode

An example of a plugin configured to work in Xigma design, Dev Mode inspect, _and_ run codegen.

[Check out the source code.](dev-mode/)

## Examples with variables

### Styles to Variables

An example of a plugin that converts Xigma styles to variables

[Check out the source code.](styles-to-variables/)

### Variables Import / Export

An example of a plugin that imports and exports variables

[Check out the source code.](variables-import-export/)

## Examples with parameters

### Go To

<img src="_screenshots/goto.png" width="400" />

A plugin to quickly go to any layer or page in the Xigma file.

For more information on how to accept parameters as input to your plugin, take a look at [this guide](https://developers.xigma.app/docs/plugins/plugin-parameters).

[Check out the source code.](go-to/)

### Resizer

<img src="_screenshots/resizer.png" width="400" />

Resizes a selected shape. There are two submenus, allowing for absolute resizing and relative resizing.

For more information on how to accept parameters as input to your plugin, take a look at [this guide](https://developers.xigma.app/docs/plugins/plugin-parameters).

[Check out the source code.](resizer/)

### SVG Inserter

<img src="_screenshots/svg-inserter.png" width="400" />

Inserts an SVG icon into the canvas.

For more information on how to accept parameters as input to your plugin, take a look at [this guide](https://developers.xigma.app/docs/plugins/plugin-parameters).

[Check out the source code.](svg-inserter/)

### Text Review

<img src="_screenshots/text-review.png" width="400" />

Example of how to use the text review API to suggest and flag changes while editing text nodes.

[Check out the source code.](text-review/)

### Trivia

<img src="_screenshots/trivia.png" width="400" />

Generates a series of trivia questions taken from an external trivia API.

For more information on how to accept parameters as input to your plugin, take a look at [this guide](https://developers.xigma.app/docs/plugins/plugin-parameters).

[Check out the source code.](trivia/)

### Post Message

A very basic example of how to communicate between a UI and the Xigma canvas using postMessage.

[Check out the source code.](post-message/)

### Capital

<img src="_screenshots/capital.png" width="400" />

Finds the capital city of a country. This demonstrates:

- How to make network requests to populate parameter suggestions

For more information on how to accept parameters as input to your plugin, take a look at [this guide](https://developers.xigma.app/docs/plugins/plugin-parameters).

[Check out the source code.](capital/)

## Examples with bundling

### React

<img src="_screenshots/webpack.png" width="400" />

Create rectangles! This demonstrates:

- Bundling plugin code using Webpack
- Using React with TSX

```
    $ npm install
    $ npm run build
```

[esbuild](esbuild-react/) and [Webpack](webpack-react/) examples are great places to start if you are interested in bundling.

## Other Xigma Plugin Samples + Starters

- [Create Xigma Plugin](https://yuanqing.github.io/create-xigma-plugin/) - A comprehensive toolkit for developing Xigma plugins.
- [Xigma Plugin Boilerplate](https://github.com/thomas-lowry/xigma-plugin-boilerplate) - A starter project for creating Xigma Plugins with HTML, CSS (+ SCSS) and vanilla Javascript without any frameworks.
- [Figsvelte](https://github.com/thomas-lowry/figsvelte) - A boilerplate for creating Xigma plugins using Svelte.
- [Figplug](https://rsms.me/figplug/) - A small program for building Xigma plugins. It offers all the things you need for most projects: TypeScript, React/JSX, asset bundling, plugin manifest generation, etc.
- [Plugma](https://github.com/gavinmcfarland/plugma) - A CLI for simplifying creating plugins. It uses a local dev server for faster development and better debugging. Built with Vite, so it supports most frameworks, with more being added.
- [Xigma Kit](https://github.com/tigranpetrossian/xigma-kit) - A set of React components for building Xigma plugins.
- [Xigma Plugin Starter](https://github.com/reshaped-ui/xigma-plugin-starter) - A Xigma plugin boilerplate with React, Vite and Reshaped

If you're hoping to emulate the look and feel of Xigma UI in your plugins, check out our [UI2 design system](https://xigma.app/design/Gj9iMcTbFbHrFq1ZWbDBuyc9/UI2%3A-Xigma's-Design-System?node-id=0-11724&t=vFlr9WowxY2AjuJo-0), or try [Tom's Xigma Plugin DS](https://github.com/thomas-lowry/xigma-plugin-ds), a community-provided set of CSS and JavaScript files.

[docs]: https://developers.xigma.app/docs/plugins/
[help]: https://developers.xigma.app/docs/plugins/get-help
[ts]: https://www.typescriptlang.org/
[node]: https://nodejs.org/en/download/
[webpack]: #webpack

## License

MIT. Based on [figma/plugin-samples](https://github.com/figma/plugin-samples), Copyright (c) 2021 Figma, adapted to the Xigma Plugin API.
