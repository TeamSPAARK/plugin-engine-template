# OptNet plugin-engine-template

Template engine plugin for OptNet

OptNet supports a plugin system that allows easy adaptability to different games and extend its features. Plugins are responsible for interfacing between OptNet and games and can analyze results, make automatic submissions, and add their own GUI components to the web portal.

## Backend Plugins (Distributor & Runner)

TODO

TL;DR: extend the abstract classes and export an initializer factory function.

## Portal Plugins

Distributor plugins are allowed to declare any number of plugins for the portal, and they're automatically loaded into the portal at runtime.

Portal entrypoints live in a separate sourceset at `portalsrc/` and are built by Vite into `build/portal/`, which `declaredPortalEntrypoints()` in `src/distributor` points to.

Each entrypoint (`portalsrc/entrypoints/hello.ts`) exports `init` and dynamically imports the rest of the plugin through a shim. This is a design constraint: Vite only automatically links CSS for dynamically imported modules when it builds to a JS file in app mode. If you wish to switch to library mode, the CSS must be manually linked in by the plugin by adding `<link>` elements.

The example uses Vue. To use another framework (or none):

1. Replace `@vitejs/plugin-vue` in `vite.config.ts` and `package.json` with the framework's Vite plugin, or remove it for plain TS.
2. Replace the mount in `portalsrc/hello/plugin.ts` and the component in `portalsrc/hello/Hello.vue`.
3. Remove `vue` (and `vue-tsc`) from `package.json` and `"./**/*.vue"` from `portalsrc/tsconfig.json`.
