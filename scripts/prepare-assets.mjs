/**
 * One entry point for every generated asset, so `pnpm build` on a fresh clone
 * produces the same output as a local dev run. Nothing here touches the network.
 */
import { spawnSync } from 'node:child_process';

const steps = ['sync-fonts.mjs', 'make-og-mark.mjs', 'make-og-default.mjs'];

for (const step of steps) {
  const result = spawnSync(process.execPath, [new URL(step, import.meta.url).pathname], {
    stdio: 'inherit',
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
