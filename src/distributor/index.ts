import DistributorPlugin from '@optnet/core/plugin-distributor';

/**
 * Example engine plugin! This plugin declares some portal entrypoints and an endpoint
 * that is called by the example widget in the portal end.
 */
class TemplateEnginePlugin extends DistributorPlugin.Engine {
    constructor(ctx: DistributorPlugin.Context) {
        super(ctx);

        this.buildEndpoints(ctx.express);
    }

    private buildEndpoints(api: DistributorPlugin.Context['express']) {
        const { router, getSession } = api;

        /*
        Any plugin apis are subject to default api ratelimiters and authentication requirements.
        There is also no body parsing; use express's bundled body-parser or install your own.
        */

        router.get('/thing', (req, res) => {
            this.logger.info('Thing button pressed!');
            // you can use getSession() to get the user making the request
            res.send(getSession(req)?.username);
        });

        // in this case, no Express types were used, but they're installed as dev deps if needed
    }

    override declaredPortalEntrypoints(): DistributorPlugin.PortalEntrypoint[] {
        /*
        Portal plugins are built from their own source set and are declared here.
        These two (a widget and an engine page) share the same asset directory,
        so they can share chunks and be built together by the build tool (Vite here).
         */
        return [
            {
                type: 'widget',
                file: 'hello.js',
                assetDir: 'build/portal',
                size: [1, 1],
                section: 'top',
                // this widget will go below the example widget because its priority is lower
                priority: 0
            },
            {
                type: 'widget',
                file: 'widget.js',
                assetDir: 'build/portal',
                size: [2, 1],
                section: 'top',
                // even decimals are allowed
                priority: 10.5
            },
            {
                // this will go on the submission page as an engine page plugin
                type: 'page',
                file: 'page.js',
                assetDir: 'build/portal',
                title: 'Example'
            }
        ];
    }

    /*
    These checkers simply return the data raw without checking them. In a real
    implementation, there would be some sort of verification that the files are real
    by extracting them to a temporary directory.
    */

    override async checkBotFormat(name: string, file: Buffer): Promise<Buffer | string> {
        this.logger.warn(`Passthrough bot of ${name}`);
        return file;
    }
    override async checkMapFormat(name: string, file: Buffer): Promise<Buffer | string> {
        this.logger.warn(`Passthrough map of ${name}`);
        return file;
    }
    override async buildTaskData(testBot: Buffer, benchmarkBots: Buffer[], data: unknown): Promise<Buffer | string> {
        this.logger.warn(`Passthrough task data`);
        testBot; // just in case eslint yells at you
        benchmarkBots;
        return Buffer.from(JSON.stringify(data));
    }

    override async cleanup(): Promise<void> {
        /*
        Nothing to clean up! For real implementations, use this space to finish up outstanding
        work, remove temp files, and wind down operations. Expect this to fire soon after
        the AbortSignal provided in the plugin context is aborted.
        */
    }
}

/**
 * This "init" is the standard entrypoint export and the plugin loader will expect this export.
 * 
 * It can be made async if some resources have to initialize first, and the plugin loader will work
 * on other plugin initialization while it waits.
 */
export const init: DistributorPlugin.Factory = (ctx) => new TemplateEnginePlugin(ctx);
