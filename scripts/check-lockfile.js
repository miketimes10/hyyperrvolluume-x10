#!/usr/bin/env node

import { execSync } from 'child_process';

try {
  // Run pnpm install --frozen-lockfile to check if all dependencies are properly resolved
  execSync('pnpm install --frozen-lockfile', { stdio: 'pipe' });
  console.log('✅ Lockfile is in sync with package.json');
  process.exit(0);
} catch (error) {
  console.error('❌ Lockfile is out of sync with package.json');
  console.error('Please run "pnpm install" to update the lockfile');
  process.exit(1);
} 