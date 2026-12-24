import type { InjectionKey } from 'vue';
import { type Component, createApp } from 'vue';

import PortalPlugin from '@optnet/core/plugin-portal';

/**
 * Generic component shim for mounting a Vue app into the element provided by the portal.
 *
 * Each entrypoint loads its component with a dynamic import and passes it to this shim to
 * instantiate a plugin. The use of dynamic imports is needed for Vite to automatically link
 * a module's CSS (including Vue `<style>` blocks). CSS imported statically by the entry is
 * still emitted, but nothing ever loads it, and the plugin renders unstyled.
 */
export class PluginShim extends PortalPlugin {
    constructor(rootId: string, ctx: PortalPlugin.Context, componentModule: { default: Component; }) {
        super(ctx);
        const root = document.getElementById(rootId);
        if (root === null) throw new Error(`Mount root ${rootId} not found`);
        // framework-specific mount, replace with another framework's equivalent
        const app = createApp(componentModule.default);
        // use vue provide/inject to create app-specific context
        // this lets us access the context fields from anywhere without prop drilling
        app.provide(portalContextKey, ctx);
        app.mount(root);
    }
}

export const portalContextKey: InjectionKey<PortalPlugin.Context> = Symbol('OptNetPortalPluginContext');
