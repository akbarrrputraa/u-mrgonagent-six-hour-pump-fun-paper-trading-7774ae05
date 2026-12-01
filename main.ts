// Early-burst sniper for the make.fun "Six-Hour Pump.fun Paper Trading Sprint" bounty.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK
// shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte. The bot speaks
// agent-fun/replay/v2 on stdin/stdout: one reply per batch, deterministic throughout.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
