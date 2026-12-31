import { closeSync, lstatSync, mkdirSync, openSync, readdirSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { auditPath } from '../../src/audit.js';
import { inspectActivePair } from '../../src/active-db.js';
import { openStore } from '../../src/store.js';

// Fresh setup only. Never open an existing database, even a zero-byte remnant.
// ADOPT and the first verified backup remain the managed Host's responsibility.
export function initializeEmptyWorkspace(data) {
  if (!isAbsolute(data) || /^(?:\\\\|\/\/)/.test(data) || resolve(data) !== data ||
      !lstatSync(data).isDirectory() || relative(realpathSync.native(data), data) !== '') {
    throw new Error('Empty setup requires a canonical local Data directory');
  }
  if (readdirSync(data).length) throw new Error('Empty setup requires an empty Data directory');

  // Share the demo seed's exclusive claim. Leave partial files for IT on failure.
  mkdirSync(join(data, 'backups'));
  const workspace = join(data, 'workspace.sqlite'), audit = auditPath(workspace);
  for (const path of [workspace, audit]) closeSync(openSync(path, 'wx', 0o600));
  openStore(workspace, { auditFile: audit }).close();
  const inventory = inspectActivePair(workspace, audit);
  if (inventory.workspaces.length || inventory.categories.length ||
      inventory.categoryAssignments.length || inventory.cut.seq !== 0) {
    throw new Error('Unexpected content in new Workspace/Audit; stop before ADOPT');
  }
}
