<script setup lang="ts">
import { inject, ref } from 'vue';

import type { APIResponse } from '@optnet/core/net';

import { portalContextKey } from '../shim';

/**
 * The entrypoint shim at shim.ts does an app-level provide of the portal context
 * at creation, allowing us to access apiFetch from anywhere in this plugin instance.
 * It also keeps contexts scoped to only the plugin instance they were given to.
 */
const apiFetch = inject(portalContextKey)!.apiFetch;

const res = ref<APIResponse<string> | null>(null);
async function doThing() {
    // this fetch will go to /api/plugin/plugin-engine-template/thing
    // where the distributor plugin will accept it and respond with your username
    res.value = await apiFetch({
        method: 'GET',
        path: 'thing',
        responseType: 'text'
    });
}
</script>

<template>
    <div class="exampleWidget">
        Example widget!
        <input type="button" style="width: 120px" value="CLICK!" @click="doThing">
        <!-- OptNet global css is available too! -->
        <span v-if="res !== null" style="color: var(--theme-green);">
            {{ res.code }} {{ res.body }}
        </span>
    </div>
    <div class="exampleWidget">
        <!-- The declared widget tile size is 2x1, and the shim provides a subgrid -->
        <!-- multiple widget tiles in one widget are allowed! -->
        Second widget???
        <a href="https://discord.com/vanityurl/dotcom/steakpants/flour/flower/index11.html" target="_blank">Woah!</a>
    </div>
</template>

<style scoped>
.exampleWidget {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background-color: #333;
}
</style>