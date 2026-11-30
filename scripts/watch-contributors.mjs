import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Keep Astro's generated author lookup in sync with profiles edited in the manager.
export default function watchContributors() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const directory = fileURLToPath(new URL('../src/content/community-contributors/', import.meta.url));
  let timer;
  let running = false;
  let pending = false;
  const generate = () => {
    if (running) { pending = true; return; }
    running = true;
    execFile(process.execPath, ['scripts/generate-authors-from-community-contributors.mjs'], { cwd: root }, (error) => {
      running = false;
      if (error) console.error('[contributors] Could not regenerate author lookup:', error.message);
      if (pending) { pending = false; generate(); }
    });
  };
  return {
    name: 'mauiverse-watch-contributors',
    hooks: {
      'astro:server:setup': ({ server }) => {
        const onChange = (path) => {
          if (path.startsWith(directory) && /\.ya?ml$/.test(path)) {
            clearTimeout(timer);
            timer = setTimeout(generate, 200);
          }
        };
        server.watcher.add(directory);
        server.watcher.on('add', onChange).on('change', onChange).on('unlink', onChange);
        server.httpServer?.once('close', () => {
          clearTimeout(timer);
          server.watcher.off('add', onChange).off('change', onChange).off('unlink', onChange);
        });
      }
    }
  };
}
