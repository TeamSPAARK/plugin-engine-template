import RunnerPlugin from '@optnet/core/plugin-runner';
import type { BatchWork } from '@optnet/types/shared/objects/games';

/**
 * Example engine plugin!
 */
class TemplateEnginePlugin extends RunnerPlugin.Engine {
    constructor(ctx: RunnerPlugin.Context) {
        super(ctx);
    }

    isCompatible(id: string, version: string): boolean {
        return id === 'plugin-engine-template' && version === '0.0.0';
    }

    declaredConfiguration(): RunnerPlugin.EngineConfig {
        throw new Error('Method not implemented.');
    }

    runBatch(batch: BatchWork, options: RunnerPlugin.BatchOptions): Promise<RunnerPlugin.MatchResult>[] {
        throw new Error('Method not implemented.');
    }

    async cleanup(): Promise<void> {
    }
}

/**
 * This "init" is the standard entrypoint export and the plugin loader will expect this export.
 * 
 * It can be made async if some resources have to initialize first, and the plugin loader will work
 * on other plugin initialization while it waits.
 */
export const init: RunnerPlugin.Factory = (ctx) => new TemplateEnginePlugin(ctx);
