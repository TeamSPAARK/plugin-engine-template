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
</template>

<style scoped>
.exampleWidget {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 5%;
    background-color: #333;
}
</style>