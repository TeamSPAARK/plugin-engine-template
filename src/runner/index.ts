import RunnerPlugin from '@optnet/core/plugin-runner';
import type { BatchWork } from '@optnet/types/shared/objects/games';

/**
 * Example engine plugin!
 */
class TemplateEnginePlugin extends RunnerPlugin.Engine {
    constructor(ctx: RunnerPlugin.Context) {
        super(ctx);
    }

    override isCompatibleWithServer(id: string, version: string): boolean {
        return id === 'plugin-engine-template' && version === '0.0.0';
    }

    override declaredConfiguration(): RunnerPlugin.EngineConfig {
        /*
        These configuration hints are used by the runner to negotiate batch sizes and watchdog
        timeouts. The multiplier is on top of the runner's configured concurrency, which defaults
        to a value based on the number of CPUs the device has.
        */
        return {
            concurrencyMultiplier: 1,
            matchTimeout: 1000
        };
    }

    override runBatch(batch: BatchWork, options: RunnerPlugin.BatchOptions): Promise<RunnerPlugin.MatchResult>[] {
        batch; // eslint moment
        options;
        throw new Error('Method not implemented.');
    }

    override async cleanup(): Promise<void> {
    }
}

/**
 * This "init" is the standard entrypoint export and the plugin loader will expect this export.
 * 
 * It can be made async if some resources have to initialize first, and the plugin loader will work
 * on other plugin initialization while it waits.
 */
export const init: RunnerPlugin.Factory = (ctx) => new TemplateEnginePlugin(ctx);
