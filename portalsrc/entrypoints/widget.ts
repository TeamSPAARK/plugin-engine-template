import type PortalPlugin from '@optnet/core/plugin-portal';

import { PluginShim } from '../shim.js';

// See hello.ts for tips on getting started!
export const init: PortalPlugin.Factory = async (rootId, ctx) => {
    return new PluginShim(rootId, ctx, await import('../components/ExampleWidget.vue') as any);
};
