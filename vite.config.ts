import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

/*
Build configuration for the portal entrypoints in portalsrc/.

Most of these options are not style choices. They follow from how the distributor
serves plugin assets, and changing them can break loading in ways that only show up
at runtime in the portal.

For development, use `vite build --watch` (npm run dev-portal), not the Vite dev
server. The dev server keeps files in memory on its own port, so the distributor
can't serve them as part of the portal.
*/
export default defineConfig({
    /*
    The distributor serves the asset directory under /plugins/<hash>/, where the
    hash changes with every plugin version.
    --- IMPORTANT ---
    ALL references between chunks and assets MUST be RELATIVE, NEVER absolute.
    For the same reason, don't reference files in Vite's public/ folder by absolute
    path ("/logo.png"); import them from source so Vite emits relative URLs.
    */
    base: './',
    /*
    Framework plugin. Replace with another framework's Vite plugin, or remove for
    plain TypeScript. Nothing else in this file depends on the framework.
    */
    plugins: [vue()],
    build: {
        /*
        Must match `assetDir` in declaredPortalEntrypoints(). Everything in this
        directory is served to the portal without authentication, so it must never
        contain server code or secrets. Files and directories starting with a dot
        are not served at all.
        */
        outDir: 'build/portal',
        /*
        This is an app-mode build (rolldownOptions.input), not a library build
        (build.lib). App mode emits CSS per chunk and links it automatically when a
        chunk is dynamically imported. Library mode merges all CSS into a single file
        that nothing loads, leaving the plugin to link it by hand.
        */
        rolldownOptions: {
            /*
            One key per entrypoint. The key becomes the output file name, which is
            the `file` declared in declaredPortalEntrypoints().
            */
            input: {
                hello: 'portalsrc/entrypoints/hello.ts',
                page: 'portalsrc/entrypoints/page.ts',
                widget: 'portalsrc/entrypoints/widget.ts'
            },
            /*
            Required. App mode assumes entries are loaded by an HTML page and strips
            their exports, which empties the entry completely. The portal imports the
            entry and calls its `init` export, so the exports must be kept.
            */
            preserveEntrySignatures: 'exports-only',
            output: {
                /*
                Entry names must stay fixed because they are declared to the
                distributor. Other chunks and CSS keep their content hashes, which is
                fine since the entry references them by relative URL.
                */
                entryFileNames: '[name].js'
            }
        }
    }
});
