import type PortalPlugin from '@optnet/core/plugin-portal';

import { PluginShim } from '../shim.js';

/**
 * Portal entrypoint for the hello example. The portal imports this module and calls
 * `init` with the id of the element to mount into and the plugin context.
 *
 * Keep entrypoints thin: the only job of this file is to dynamically import the
 * actual plugin. This is a hard requirement of the build, not a code style choice.
 * Vite only links a module's CSS (including Vue `<style>` blocks) when that module is
 * reached through a dynamic `import()`. CSS imported statically by the entry is still
 * emitted, but nothing ever loads it, and the plugin renders unstyled.
 *
 * Any new entrypoints must also be listed in Vite's config at Rolldown's "input" options.
 *
 * Awaiting the import also waits for that CSS to finish loading, so the plugin never
 * mounts before its styles are applied. `init` may return a promise for this reason.
 *
 * IMPORTANT constraints placed on plugin design:
 * - Plugins render into the regular page DOM, not a shadow root. Plugin CSS applies to
 *   the whole portal, so always scope styles (Vue `<style scoped>`, CSS modules, or a
 *   unique class prefix). In return, plugins inherit the portal's default styling for
 *   buttons, inputs, scrollbars, and so on.
 * - The Content Security Policy blocks inline `<style>` tags and `eval`. Precompiled
 *   templates (Vue SFCs, JSX) work; runtime template compilation (Vue templates as
 *   strings or in-DOM templates) and libraries that inject `<style>` tags do not.
 * - Each plugin bundles its own copy of its framework. Objects from the context are
 *   plain values, not reactive state, so wrap them (e.g. in a `ref`) if needed.
 */
export const init: PortalPlugin.Factory = async (rootId, ctx) => {
    return new PluginShim(rootId, ctx, await import('../components/Hello.vue') as any);
};
